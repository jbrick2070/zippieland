"""Render an 8-panel white-clay 4-view comparison sheet for Meshy 7.5 vs T3 Preview."""

import json
import os
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright

REPO_ROOT = Path(__file__).resolve().parents[2]
QA_DIR = REPO_ROOT / "commissions" / "museum-in-the-gap" / "qa"
PORT = 4181
BASE_URL = f"http://127.0.0.1:{PORT}"

PRESET = sys.argv[1] if len(sys.argv) > 1 else "crown"
if PRESET == "hand_eye":
    MODELS = [
        ("HAND", "HAND ORACLE · T3 Preview (10 cr, quad)", "/commissions/museum-in-the-gap/masters/hand_oracle_t3_clay.glb"),
        ("EYE", "ORBITAL EYE · T3 Preview (10 cr, quad)", "/commissions/museum-in-the-gap/masters/orbital_eye_t3_clay.glb"),
    ]
    SHEET_NAME = "hand_eye_clay_sheet.png"
    METRICS_NAME = "hand_eye_clay_metrics.json"
elif PRESET == "hub_v1":
    QA_DIR = REPO_ROOT / "commissions" / "festival-hub" / "qa"
    MODELS = [
        ("CURATOR", "CURATOR · Meshy 7.5 (20 cr, T-pose)", "/commissions/festival-hub/masters/curator_clay.glb"),
        ("ASTROLABE", "ASTROLABE v2 · Meshy 7.5 2K (25 cr, tri)", "/commissions/festival-hub/masters/astrolabe_clay.glb"),
    ]
    SHEET_NAME = "hub_v1_clay_sheet.png"
    METRICS_NAME = "hub_v1_clay_metrics.json"
elif PRESET == "gap_arch":
    QA_DIR = REPO_ROOT / "commissions" / "museum-in-the-gap" / "qa"
    MODELS = [
        ("ARCH", "SANCTUARY ARCH · T3 Preview (10 cr, quad)", "/commissions/museum-in-the-gap/masters/gap_arch_clay.glb"),
        ("OCULUS", "CELESTIAL OCULUS v2 · Meshy 7.5 2K (25 cr, tri)", "/commissions/museum-in-the-gap/masters/gap_oculus_clay.glb"),
        ("PLINTH", "ALTAR PLINTH · T3 Preview (10 cr, quad)", "/commissions/museum-in-the-gap/masters/gap_plinth_clay.glb"),
    ]
    SHEET_NAME = "gap_arch_clay_sheet.png"
    METRICS_NAME = "gap_arch_clay_metrics.json"
elif PRESET == "wing2":
    QA_DIR = REPO_ROOT / "commissions" / "museum-in-the-gap" / "qa"
    MODELS = [
        ("LEVIATHAN", "THE LEVIATHAN · T3 Preview (10 cr, quad)", "/commissions/museum-in-the-gap/masters/wing2_leviathan_clay.glb"),
        ("FIRSTBODY", "THE FIRST BODY · T3 Preview (10 cr, quad)", "/commissions/museum-in-the-gap/masters/wing2_first_body_clay.glb"),
        ("SUNDAY", "THE SUNDAY MACHINE · T3 Preview (10 cr, quad)", "/commissions/museum-in-the-gap/masters/wing2_sunday_machine_clay.glb"),
        ("HEARTBEAT", "THE HEARTBEAT · T3 Preview (10 cr, quad)", "/commissions/museum-in-the-gap/masters/wing2_heartbeat_clay.glb"),
    ]
    SHEET_NAME = "wing2_clay_sheet.png"
    METRICS_NAME = "wing2_clay_metrics.json"
else:
    MODELS = [
        ("A", "A · Meshy 7.5 (20 cr, tri)", "/commissions/museum-in-the-gap/masters/crown_A_meshy75_clay.glb"),
        ("B", "B · T3 Preview (10 cr, quad)", "/commissions/museum-in-the-gap/masters/crown_B_t3preview_clay.glb"),
    ]
    SHEET_NAME = "crown_geo_ab_sheet.png"
    METRICS_NAME = "crown_geo_ab_metrics.json"
VIEWS = [
    ("front_0", 0, 0),
    ("right_90", 90, 0),
    ("back_180", 180, 0),
    ("three_quarter", 35, 18),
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
    raise RuntimeError(f"Vite dev server did not respond at {url} within {timeout}s")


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


def wait_frames(page, count: int = 4) -> None:
    page.evaluate(
        f"""() => new Promise(resolve => {{
            let n = {count};
            function step() {{
                if (--n <= 0) resolve();
                else requestAnimationFrame(step);
            }}
            requestAnimationFrame(step);
        }})"""
    )


def get_font(size: int):
    for name in ("segoeuib.ttf", "arialbd.ttf", "DejaVuSans-Bold.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except Exception:
            continue
    return ImageFont.load_default()


def main() -> int:
    QA_DIR.mkdir(parents=True, exist_ok=True)
    server_cmd = ["npm.cmd", "--prefix", str(REPO_ROOT / "player"), "run", "dev", "--", "--port", str(PORT), "--strictPort"]
    if os.name != "nt":
        server_cmd[0] = "npm"

    proc = subprocess.Popen(
        server_cmd,
        cwd=str(REPO_ROOT),
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
    )

    metrics = {}
    tile_w, tile_h = 512, 512
    header_h = 44
    sheet = Image.new("RGB", (tile_w * 4, (tile_h + header_h) * len(MODELS)), (216, 220, 226))
    draw = ImageDraw.Draw(sheet)
    font = get_font(18)

    try:
        wait_for_server(f"{BASE_URL}/studio-ref.html")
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
            page.goto(f"{BASE_URL}/studio-ref.html", wait_until="networkidle", timeout=30000)
            page.wait_for_function("() => Boolean(window.__STUDIO__ && window.__STUDIO__.loadGlbUrl)", timeout=20000)

            for row_idx, (key, label, url) in enumerate(MODELS):
                info = page.evaluate("([u, c]) => window.__STUDIO__.loadGlbUrl(u, c)", [url, True])
                file_path = REPO_ROOT / url.lstrip("/").replace("/", os.sep)
                info["fileSizeBytes"] = file_path.stat().st_size if file_path.exists() else 0
                metrics[key] = {"label": label, "url": url, **info}

                y0 = row_idx * (tile_h + header_h)
                for col_idx, (vname, yaw, elev) in enumerate(VIEWS):
                    page.evaluate("([y, e]) => window.__STUDIO__.setAngle(y, e)", [yaw, elev])
                    wait_frames(page, 4)
                    tmp = QA_DIR / f"_tmp_{key}_{vname}.png"
                    page.screenshot(path=str(tmp))
                    im = Image.open(tmp).convert("RGB").resize((tile_w, tile_h), Image.LANCZOS)
                    tmp.unlink(missing_ok=True)

                    x0 = col_idx * tile_w
                    draw.rectangle([x0, y0, x0 + tile_w, y0 + header_h], fill=(22, 26, 38))
                    title = f"{label} | {vname}" if col_idx == 0 else f"{vname} | {info['verts']}v / {info['tris']}t"
                    draw.text((x0 + 12, y0 + 12), title, fill=(238, 244, 255), font=font)
                    sheet.paste(im, (x0, y0 + header_h))
                    draw.rectangle([x0, y0, x0 + tile_w - 1, y0 + header_h + tile_h - 1], outline=(80, 92, 118), width=2)

            browser.close()
    finally:
        kill_proc_tree(proc)

    sheet_path = QA_DIR / SHEET_NAME
    sheet.save(sheet_path)
    metrics_path = QA_DIR / METRICS_NAME
    metrics_path.write_text(json.dumps(metrics, indent=2) + "\n", encoding="utf-8")
    print(f"Saved {sheet_path} and {metrics_path}")
    print(json.dumps(metrics, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
