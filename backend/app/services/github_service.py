from urllib.parse import urlparse
import httpx

def fetch_code(url: str) -> str:
    parsed = urlparse(url)
    parts = parsed.path.strip("/").split("/")
    if parsed.netloc != "github.com" or len(parts) < 5 or parts[2] != "blob":
        raise ValueError("Invalid GitHub URL")
    
    owner, repo, _, *rest = parts
    raw_url = f"https://raw.githubusercontent.com/{owner}/{repo}/{'/'.join(rest)}"
    try:
        response = httpx.get(raw_url, timeout=10)
        response.raise_for_status()
    except httpx.HTTPError:
        raise ValueError("could not fetch file")
    return response.text

    