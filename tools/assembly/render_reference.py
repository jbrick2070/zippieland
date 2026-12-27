"""
Stage 1 Deterministic Studio Reference Renderer for Zippieland's Meshy 7.5 Assembly Line.

Launches Vite dev server on port 4181, renders isolated 1990s archival relics on a
neutral #D8DCE2 studio backdrop at 1024x1024 (front_0, right_90, back_180, three_quarter,
top_45), stitches a labeled 2x2 contact_sheet.png via PIL, computes SHA-256 hashes,
and writes metrics.json under commissions/museum-in-the-gap/references/<name>/.

Spends 0 Meshy credits.
"""

import hashlib
import json
import os
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

REPO_ROOT = Path(__file__).resolve().parents[2]
REF_ROOT = REPO_ROOT / "commissions" / "museum-in-the-gap" / "references"
PORT = 4181
URL = f"http://127.0.0.1:{PORT}/studio-ref.html"

ASSETS = [
    ("methead", "room", {"plgContains": "METHEAD"}),
    ("hand", "hand", {}),
    ("temple_orb", "temple", {"vrmlDef": "OrbAll"}),
]

ANGLES = [
    ("front_0.png", 0, 0, "Front (0°)"),
    ("right_90.png", 90, 0, "Right (90°)"),
    ("back_180.png", 180, 0, "Back (180°)"),
    ("three_quarter.png", 35, 15, "3/4 (35°, 15°)"),
    ("top_45.png", 0, 45, "Top (45°)"),
]


def wait_for_server(url: str, timeout: float = 25.0) -> None:
    deadline = time.time() + timeout
    while time.time() < deadline:
        try:
            with urllib.request.urlopen(url, timeout=1.5) as resp:
                if resp.status == 200:
                    return
        except Exception:
            pass
        time.sleep(0.25)
    raise RuntimeError(f"Vite studio server did not respond at {url} within {timeout}s")


def kill_proc_tree(proc: subprocess.Popen) -> None:
    if proc.poll() is not None:
        return
    if os.name == "nt":
        subprocess.run(
            ["taskkill", "/F", "/T", "/PID", str(proc.pid)],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            check=False,
        )
    else:
        proc.terminate()
    try:
        proc.wait(timeout=5)
    except subprocess.TimeoutExpired:
        proc.kill()


def sha256_file(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def build_contact_sheet(out_dir: Path, title: str) -> Path:
    tile = 512
    sheet = Image.new("RGB", (tile * 2, tile * 2), (216, 220, 226))
    draw = ImageDraw.Draw(sheet)
    picks = [
        ("front_0.png", "FRONT 0°", 0, 0),
        ("right_90.png", "RIGHT 90°", tile, 0),
        ("back_180.png", "BACK 180°", 0, tile),
        ("three_quarter.png", "3/4 (35°, 15°)", tile, tile),
    ]
    for fname, label, ox, oy in picks:
        im = Image.open(out_dir / fname).convert("RGB").resize((tile, tile), Image.LANCZOS)
        sheet.paste(im, (ox, oy))
        draw.rectangle([ox + 8, oy + 8, ox + 170, oy + 34], fill=(20, 24, 34))
        draw.text((ox + 16, oy + 14), label, fill=(255, 255, 255))
    draw.rectangle([tile - 120, tile - 16, tile + 120, tile + 16], fill=(12, 16, 28))
    draw.text((tile - 102, tile - 6), f"{title.upper()} (SET A)", fill=(44, 240, 255))
    out_path = out_dir / "contact_sheet.png"
    sheet.save(out_path)
    return out_path


def main() -> int:
    server_cmd = [
        "npm.cmd" if os.name == "nt" else "npm",
        "--prefix",
        str(REPO_ROOT / "player"),
        "run",
        "dev",
        "--",
        "--port",
        str(PORT),
        "--strictPort",
    ]
    proc = subprocess.Popen(
        server_cmd,
        cwd=str(REPO_ROOT),
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
    )
    try:
        wait_for_server(URL)
        print(f"Studio reference server ready at {URL}")

        with sync_playwright() as p:
            browser = p.chromium.launch(
                channel="chrome",
                headless=True,
                args=[
                    "--enable-webgl",
                    "--ignore-gpu-blocklist",
                    "--use-gl=angle",
                    "--use-angle=swiftshader",
                    "--enable-unsafe-swiftshader",
                ],
            )
            page = browser.new_page(viewport={"width": 1024, "height": 1024}, device_scale_factor=1)
            page.goto(URL, wait_until="networkidle", timeout=30000)
            page.wait_for_function("() => Boolean(window.__STUDIO__)", timeout=20000)

            for slug, exhibit_id, filt in ASSETS:
                out_dir = REF_ROOT / slug
                out_dir.mkdir(parents=True, exist_ok=True)
                stats = page.evaluate(
                    "([ex, f]) => window.__STUDIO__.loadAsset(ex, f)",
                    [exhibit_id, filt],
                )
                hashes = {}
                for fname, yaw, elev, _ in ANGLES:
                    page.evaluate("([y, e]) => window.__STUDIO__.setAngle(y, e)", [yaw, elev])
                    page.wait_for_timeout(120)
                    out_file = out_dir / fname
                    page.screenshot(path=str(out_file))
                    hashes[fname] = sha256_file(out_file)
                sheet_path = build_contact_sheet(out_dir, slug)
                hashes[sheet_path.name] = sha256_file(sheet_path)
                metrics = {
                    "slug": slug,
                    "sourceExhibitId": exhibit_id,
                    "filter": filt,
                    "resolution": [1024, 1024],
                    "backgroundHex": "#D8DCE2",
                    "stats": stats,
                    "sha256": hashes,
                }
                (out_dir / "metrics.json").write_text(json.dumps(metrics, indent=2) + "\n", encoding="utf-8")
                print(f"Rendered {slug}: {stats['verts']}v / {stats['tris']}t -> {out_dir}")

            browser.close()
    finally:
        kill_proc_tree(proc)
    return 0


if __name__ == "__main__":
    sys.exit(main())
