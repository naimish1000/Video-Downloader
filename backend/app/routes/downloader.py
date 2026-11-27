from urllib.error import HTTPError, URLError
from urllib.request import Request as UpstreamRequest, urlopen

from fastapi import APIRouter, Header, HTTPException
from pydantic import BaseModel
from starlette.responses import StreamingResponse

from app.services.processor import RestrictedVideoError, extract_video
from app.services.validator import detect_platform

router = APIRouter(prefix="/api", tags=["downloader"])


class VideoRequest(BaseModel):
    url: str


def _extract_video(url: str) -> dict:
    try:
        return extract_video(url)
    except RestrictedVideoError as exc:
        raise HTTPException(status_code=403, detail=str(exc)) from exc
    except RuntimeError as exc:
        message = str(exc)
        if "yt-dlp is not installed" in message:
            raise HTTPException(
                status_code=503,
                detail="Video processing dependency is not installed on the server",
            ) from exc
        raise HTTPException(
            status_code=422,
            detail=f"Could not process this video: {message}",
        ) from exc


@router.post("/detect")
def detect_video(request: VideoRequest):
    url = request.url.strip()
    platform = detect_platform(url)
    if not platform:
        raise HTTPException(
            status_code=400,
            detail="Unsupported or invalid video URL",
        )

    return {
        "success": True,
        "platform": platform,
        "url": url,
        "message": f"{platform.capitalize()} URL detected successfully",
    }


@router.post("/download")
def prepare_download(request: VideoRequest):
    url = request.url.strip()
    platform = detect_platform(url)
    if not platform:
        raise HTTPException(
            status_code=400,
            detail="Unsupported or invalid video URL",
        )

    video = _extract_video(url)

    return {
        "success": True,
        "platform": platform,
        **{
            key: value
            for key, value in video.items()
            if key not in ("download_url", "http_headers")
        },
    }


@router.get("/stream")
def stream_video(
    url: str,
    download: bool = False,
    range_header: str | None = Header(default=None, alias="Range"),
):
    url = url.strip()
    if not detect_platform(url):
        raise HTTPException(
            status_code=400,
            detail="Unsupported or invalid video URL",
        )

    video = _extract_video(url)
    headers = dict(video.get("http_headers") or {})
    if range_header:
        headers["Range"] = range_header

    try:
        upstream = urlopen(
            UpstreamRequest(video["download_url"], headers=headers),
            timeout=30,
        )
    except HTTPError as exc:
        exc.close()
        raise HTTPException(
            status_code=502,
            detail="The video host could not provide the video stream",
        ) from exc
    except (URLError, TimeoutError, ValueError) as exc:
        raise HTTPException(
            status_code=502,
            detail="Could not connect to the video host",
        ) from exc

    response_headers = {}
    for header in ("Content-Length", "Content-Range", "Accept-Ranges"):
        value = upstream.headers.get(header)
        if value:
            response_headers[header] = value
    if download:
        extension = video.get("ext") or "mp4"
        if not isinstance(extension, str) or not extension.isalnum():
            extension = "mp4"
        response_headers["Content-Disposition"] = (
            f'attachment; filename="video.{extension}"'
        )

    def stream_chunks():
        try:
            while True:
                chunk = upstream.read(64 * 1024)
                if not chunk:
                    break
                yield chunk
        finally:
            upstream.close()

    return StreamingResponse(
        stream_chunks(),
        status_code=upstream.status,
        media_type=upstream.headers.get("Content-Type", "application/octet-stream"),
        headers=response_headers,
    )