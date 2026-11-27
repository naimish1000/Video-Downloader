from typing import Any


class RestrictedVideoError(RuntimeError):
    pass


RESTRICTED_ERROR_MARKERS = (
    "private video",
    "video is private",
    "private account",
    "only available to",
    "only visible to",
    "sign in to view",
    "sign in to watch",
    "log in to view",
    "login required",
    "requires authentication",
    "authentication required",
    "not publicly available",
    "not available to the public",
)


def extract_video(url: str) -> dict[str, Any]:
    try:
        import yt_dlp
    except ImportError as exc:
        raise RuntimeError("yt-dlp is not installed") from exc

    options = {
        "quiet": True,
        "no_warnings": True,
        "noplaylist": True,
        "ignoreconfig": True,
        "socket_timeout": 20,
    }

    try:
        with yt_dlp.YoutubeDL(options) as downloader:
            info = downloader.extract_info(url, download=False)
    except Exception as exc:
        message = str(exc)
        if any(marker in message.lower() for marker in RESTRICTED_ERROR_MARKERS):
            raise RestrictedVideoError(
                "Private or access-restricted videos are not supported. Use a public video link."
            ) from exc
        raise RuntimeError(str(exc)) from exc

    if not info:
        raise RuntimeError("No downloadable video information was returned")

    availability = (info.get("availability") or "").lower()
    if info.get("is_private") or availability in {
        "private",
        "needs_auth",
        "subscriber_only",
        "premium_only",
    }:
        raise RestrictedVideoError(
            "Private or access-restricted videos are not supported. Use a public video link."
        )

    entries = info.get("entries")
    if entries:
        info = next((entry for entry in entries if entry), None)
        if not info:
            raise RuntimeError("No downloadable video was found")

    formats = info.get("formats") or []
    candidates = [
        item
        for item in formats
        if item.get("url")
        and item.get("vcodec") not in (None, "none")
        and item.get("acodec") not in (None, "none")
    ]
    candidates.sort(
        key=lambda item: (
            item.get("height") or 0,
            item.get("tbr") or 0,
        ),
        reverse=True,
    )

    selected = candidates[0] if candidates else info
    download_url = selected.get("url") or info.get("url")
    if not download_url:
        raise RuntimeError("The video host did not provide a download URL")

    return {
        "title": info.get("title") or "Video",
        "thumbnail": info.get("thumbnail"),
        "duration": info.get("duration"),
        "download_url": download_url,
        "http_headers": selected.get("http_headers") or info.get("http_headers") or {},
        "ext": selected.get("ext") or info.get("ext") or "mp4",
        "width": selected.get("width"),
        "height": selected.get("height"),
    }