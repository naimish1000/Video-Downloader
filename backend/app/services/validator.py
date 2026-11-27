from urllib.parse import urlparse


SUPPORTED_PLATFORMS = {
    "youtube": ("youtube.com", "youtu.be"),
    "instagram": ("instagram.com",),
    "facebook": ("facebook.com", "fb.watch", "fb.com"),
    "twitter": ("twitter.com", "x.com"),
}


def detect_platform(url: str) -> str | None:
    try:
        parsed = urlparse(url.strip())
        hostname = (parsed.hostname or "").lower()
        if parsed.scheme not in ("http", "https") or not hostname:
            return None

        for platform, domains in SUPPORTED_PLATFORMS.items():
            for domain in domains:
                if hostname == domain or hostname.endswith("." + domain):
                    return platform
    except (AttributeError, ValueError):
        return None

    return None