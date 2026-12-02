#!/usr/bin/env python3
"""Fetch the latest uploads from a YouTube channel's public RSS feed and
write them to app/src/data/videos.json.

Runs server-side (in CI), so YouTube's lack of CORS support doesn't matter —
that only blocks requests made from a browser. No API key required.
"""
import json
import pathlib
import sys
import urllib.request
import xml.etree.ElementTree as ET

CHANNEL_ID = "UClzezZ4hwKfxmaTeCbE_vGw"
FEED_URL = f"https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL_ID}"
OUT_PATH = pathlib.Path(__file__).resolve().parent.parent / "app" / "src" / "data" / "videos.json"
MAX_VIDEOS = 12

NS = {
    "atom": "http://www.w3.org/2005/Atom",
    "yt": "http://www.youtube.com/xml/schemas/2015",
}


def fetch_feed(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        return resp.read()


def parse_videos(xml_bytes):
    root = ET.fromstring(xml_bytes)
    videos = []
    for entry in root.findall("atom:entry", NS):
        video_id = entry.findtext("yt:videoId", namespaces=NS)
        title = entry.findtext("atom:title", namespaces=NS)
        published = entry.findtext("atom:published", namespaces=NS)
        if not (video_id and title and published):
            continue
        videos.append({
            "id": video_id,
            "title": title.strip(),
            "date": published[:10],
        })
    return videos[:MAX_VIDEOS]


def main():
    try:
        xml_bytes = fetch_feed(FEED_URL)
    except Exception as exc:  # network hiccups shouldn't break the build
        print(f"Failed to fetch YouTube feed: {exc}", file=sys.stderr)
        sys.exit(0)

    videos = parse_videos(xml_bytes)
    if not videos:
        print("No videos parsed from feed; leaving existing file untouched.", file=sys.stderr)
        sys.exit(0)

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUT_PATH.write_text(json.dumps(videos, indent=2) + "\n")
    print(f"Wrote {len(videos)} videos to {OUT_PATH}")


if __name__ == "__main__":
    main()
