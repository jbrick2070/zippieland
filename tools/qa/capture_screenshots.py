"""
Automated visual QA & runtime verification harness for Zippieland WebXR Player.

Spawns the live Vite dev server, drives headless Chrome via Playwright, asserts
zero console/page errors and live simulation invariants, captures all 11 scene
screenshots into qa_screenshots/, and cleanly tears down the server process tree.
"""

import hashlib
import json
import os
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

from playwright.sync_api import sync_playwright

REPO_ROOT = Path(__file__).resolve().parents[2]
OUT_DIR = REPO_ROOT / "qa_screenshots"
PORT = 4179
URL = f"http://127.0.0.1:{PORT}"

# Carryover A (Astra #42/#42b -> #44): Pinned SHA-256 archival baselines (never overwritten by QA)
ARCHIVAL_SHA256 = {
    "10_room_1992.png": "fe2f9b2ab32743a3ee9d771e3a0360129c410c60472a269466dbe4b9923322e4",
    "10b_room_hall_desk.png": "4a2e5dc1405dde6dd9822c9693138d1e70651b68811e006063ad61d53fc381de",
    "11_ogre_gallery.png": "ec94337f1f01c57302fa9abcffb9ae6ea236ff4042e4aa9fe8b0263cdde4e506",
    "12_virtual_hand_1992.png": "c2789474448b59858d0d8720a9ed39b09326aa08df19ff3244a6d074f306124d",
    "14_castle_1997.png": "9a6fc45e8a7589e7dc9a702f46621134193d2e4d27ced8f5c5df8d3bd2b603b4",
    "15_temple_orb_1997.png": "439bb093641d6e89f012db2071888a1c0a10764b95dc582919ca43a774406244",
    "15b_temple_remembers.png": "7511f8cd92beda0f9c4a464d2da7026cafc8db91e7c36f6ef29bed0b6a8caaa3",
    "19_castle_aurora_night.png": "3a64e5441ffb9060d34e5d5c68e0d3600c987213933d79e073150d8a38e7eb45",
}


def verify_archival_hashes(stage: str) -> tuple[bool, dict]:
    results = {}
    all_ok = True
    for name, expected in ARCHIVAL_SHA256.items():
        path = OUT_DIR / name
        if not path.exists():
            results[name] = {"expected": expected, "actual": None, "ok": False, "stage": stage}
            all_ok = False
            continue
        actual = hashlib.sha256(path.read_bytes()).hexdigest()
        ok = actual == expected
        results[name] = {"expected": expected, "actual": actual, "ok": ok, "stage": stage}
        if not ok:
            all_ok = False
    return all_ok, results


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


def wait_frames(page, count: int = 8) -> None:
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


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    pre_ok, pre_hashes = verify_archival_hashes("pre")
    if not pre_ok:
        print(f"FAIL: Pre-run archival SHA-256 check failed: {json.dumps(pre_hashes, indent=2)}")
        return 1
    print("Verified 8/8 archival PNG SHA-256 baselines (pre-run).")
    server_cmd = ["npm.cmd", "--prefix", str(REPO_ROOT / "player"), "run", "dev", "--", "--port", str(PORT), "--strictPort"]
    if os.name != "nt":
        server_cmd[0] = "npm"

    proc = subprocess.Popen(
        server_cmd,
        cwd=str(REPO_ROOT),
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

    console_errors: list[str] = []
    page_errors: list[str] = []
    assertions: dict[str, object] = {}

    try:
        wait_for_server(URL)
        print(f"Vite dev server ready at {URL}")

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
            context = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
            page = context.new_page()

            page.on(
                "console",
                lambda msg: console_errors.append(msg.text) if msg.type == "error" else None,
            )
            page.on("pageerror", lambda err: page_errors.append(str(err)))

            page.goto(URL, wait_until="networkidle", timeout=30000)
            page.wait_for_function("() => Boolean(window.__ZIPPIELAND__)", timeout=20000)
            page.wait_for_timeout(2200)
            wait_frames(page, 10)

            has_webgl2 = page.evaluate(
                "() => !!document.getElementById('scene-canvas').getContext('webgl2')"
            )
            assertions["webgl2_active"] = has_webgl2
            if not has_webgl2:
                raise RuntimeError("WebGL2 context unavailable in headless Chrome")

            # 1. Festival Hub (7 portals, kaleidoscope floor, plasma veils, hero GLBs)
            page.screenshot(path=str(OUT_DIR / "01_hub.png"))
            print("Captured 01_hub.png")

            # 2. SCUBA Original
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('scuba', { edition: 'original', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'scuba'")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.6)")
            wait_frames(page, 10)
            before_toggle = page.evaluate("() => window.__ZIPPIELAND__.getState()")
            page.screenshot(path=str(OUT_DIR / "02_scuba_original.png"))
            print("Captured 02_scuba_original.png")

            # 3. SCUBA Enhanced-Lite + 2-frame live animation proof (Astra P0 Gate!)
            motion_t0 = page.evaluate("() => window.__ZIPPIELAND__.getScubaMotionSample()")
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('enhanced', false)")
            wait_frames(page, 10)
            after_toggle = page.evaluate("() => window.__ZIPPIELAND__.getState()")
            assertions["scuba_bound_nodes"] = after_toggle["boundNodeCount"]
            assertions["scuba_bound_rep_groups"] = after_toggle["boundRepGroupCount"]
            assertions["scuba_toggle_preserves_clock"] = (
                after_toggle["simTime"] >= before_toggle["simTime"]
                and after_toggle["vmTicks"] >= before_toggle["vmTicks"]
            )
            assertions["scuba_vm_ticks_after"] = after_toggle["vmTicks"]
            assertions["scuba_sail_rep"] = after_toggle["sailRep"]
            assertions["scuba_swap_ms"] = round(after_toggle["lastToggleElapsedMs"], 3)
            page.screenshot(path=str(OUT_DIR / "03_scuba_enhanced.png"))
            print("Captured 03_scuba_enhanced.png")

            # Sample motion across multiple steps so sail rep transition is proven!
            sail_reps_seen = {motion_t0["sailRep"]}
            for _ in range(18):
                page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.1)")
                sail_reps_seen.add(page.evaluate("() => window.__ZIPPIELAND__.getScubaMotionSample().sailRep"))
            motion_t1 = page.evaluate("() => window.__ZIPPIELAND__.getScubaMotionSample()")
            wp0, wp1 = motion_t0["whalePos"], motion_t1["whalePos"]
            whale_dist = ((wp1[0]-wp0[0])**2 + (wp1[1]-wp0[1])**2 + (wp1[2]-wp0[2])**2) ** 0.5
            wq0, wq1 = motion_t0["wheelQuat"], motion_t1["wheelQuat"]
            wheel_q_delta = sum(abs(wq1[i]-wq0[i]) for i in range(4))
            assertions["scuba_whale_moved_m"] = round(whale_dist, 3)
            assertions["scuba_wheel_quat_delta"] = round(wheel_q_delta, 4)
            assertions["scuba_sail_reps_seen"] = sorted([r for r in sail_reps_seen if r is not None])
            assertions["scuba_motion_proven"] = (whale_dist > 0.5) and (wheel_q_delta > 0.01) and (len(sail_reps_seen) >= 2)

            # 4. SCUBA Split-View Clip-Plane Lens (clipped 1995 sky left | ocean shaders right)
            page.evaluate("() => { window.__ZIPPIELAND__.setEdition('enhanced', true); window.__ZIPPIELAND__.setSplitRatio(0.5); }")
            wait_frames(page, 10)
            page.screenshot(path=str(OUT_DIR / "04_scuba_split_lens.png"))
            print("Captured 04_scuba_split_lens.png")

            # 5. SCUBA X-Ray Polygon Archaeology Mode
            page.evaluate("() => { window.__ZIPPIELAND__.setEdition('enhanced', false); window.__ZIPPIELAND__.setXRay(true); }")
            wait_frames(page, 8)
            xray_on = page.evaluate("() => Boolean(window.__ZIPPIELAND__.getState().xrayActive)")
            assertions["xray_enabled_clean"] = bool(xray_on)
            page.screenshot(path=str(OUT_DIR / "05_scuba_xray.png"))
            print("Captured 05_scuba_xray.png")

            # 6. Monolith mid-fade (incandescent ember-dissolve basalt + living FBM fire)
            page.evaluate("() => { window.__ZIPPIELAND__.setXRay(false); window.__ZIPPIELAND__.enterExhibit('monolith', { edition: 'enhanced', viewpoint: 0 }); }")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'monolith' && window.__ZIPPIELAND__.getState().monoliths !== null")
            page.evaluate(
                """() => {
                    window.__ZIPPIELAND__.triggerMonolith('Monolith1');
                    for (let i = 0; i < 4; i++) window.__ZIPPIELAND__.stepSim(0.2);
                    window.__ZIPPIELAND__.triggerMonolith('Monolith2');
                    for (let i = 0; i < 5; i++) window.__ZIPPIELAND__.stepSim(0.2);
                    window.__ZIPPIELAND__.triggerMonolith('Monolith4');
                    for (let i = 0; i < 4; i++) window.__ZIPPIELAND__.stepSim(0.2);
                }"""
            )
            wait_frames(page, 10)
            mono_state = page.evaluate("() => window.__ZIPPIELAND__.getState().monoliths")
            m1_op = mono_state[0]["opacity"]
            m2_op = mono_state[1]["opacity"]
            m4_op = mono_state[3]["opacity"]
            assertions["monolith_mid_fade"] = (0.05 < m1_op < 0.95) and (0.05 < m2_op < 0.95) and (0.05 < m4_op < 0.95)
            assertions["monolith_opacities"] = [m1_op, m2_op, m4_op]
            page.screenshot(path=str(OUT_DIR / "06_monolith_mid_fade.png"))
            print("Captured 06_monolith_mid_fade.png")

            # 06b & 06c. MILESTONE SPRINT 35: 1997 MONOLITH — "THE MONOLITH BLINKS" (35 mirrors -> '35' glyph!)
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('original', false)")
            mb_orig_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerMonolithBlink()")
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('enhanced', true)")
            mb_split_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerMonolithBlink()")
            page.evaluate("() => { window.__ZIPPIELAND__.setEdition('enhanced', false); window.__ZIPPIELAND__.setTimeLens(true); }")
            mb_tl_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerMonolithBlink()")
            page.evaluate("() => window.__ZIPPIELAND__.setTimeLens(false)")
            page.keyboard.press("g")
            page.evaluate("() => { for (let i = 0; i < 26; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            mb_echo = page.evaluate("() => window.__ZIPPIELAND__.getMonolithBlinkState()")
            monolith_vr_right = page.evaluate("() => document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "06b_monolith_mirrors.png"))
            print("Captured 06b_monolith_mirrors.png")
            page.evaluate("() => { for (let i = 0; i < 33; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            mb_glyph = page.evaluate("() => window.__ZIPPIELAND__.getMonolithBlinkState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "06c_monolith_35.png"))
            print("Captured 06c_monolith_35.png")
            page.evaluate("() => { for (let i = 0; i < 28; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            mb_done = page.evaluate("() => window.__ZIPPIELAND__.getMonolithBlinkState()")

            # Gesture convergence finale + mid-playback G cancel + 10-cycle stress test
            page.evaluate("() => { window.__ZIPPIELAND__.triggerMonolithBlink(); for (let i = 0; i < 20; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            mb_conv_ok = page.evaluate("() => window.__ZIPPIELAND__.triggerMonolithBlinkConverge()")
            page.evaluate("() => { for (let i = 0; i < 14; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            mb_gesture_glyph = page.evaluate("() => window.__ZIPPIELAND__.getMonolithBlinkState()")
            page.keyboard.press("g")
            mb_cancelled = page.evaluate("() => window.__ZIPPIELAND__.getMonolithBlinkState()")
            page.evaluate("() => { for (let c = 0; c < 10; c++) { window.__ZIPPIELAND__.triggerMonolithBlink(); window.__ZIPPIELAND__.cancelMonolithBlink(); } }")
            mb_stress = page.evaluate("() => window.__ZIPPIELAND__.getMonolithBlinkState()")

            assertions["monolith_blink_state"] = {
                "orig_rejected": mb_orig_rejected,
                "split_rejected": mb_split_rejected,
                "tl_rejected": mb_tl_rejected,
                "echo": mb_echo,
                "glyph": mb_glyph,
                "done": mb_done,
                "gesture_conv_ok": mb_conv_ok,
                "gesture_glyph": mb_gesture_glyph,
                "cancelled": mb_cancelled,
                "stress_10": mb_stress,
                "monolith_vr_right_px": monolith_vr_right,
            }
            assertions["monolith_blink_proven"] = bool(
                mb_orig_rejected is False
                and mb_split_rejected is False
                and mb_tl_rejected is False
                and mb_echo and mb_echo.get("phase") == "echoing"
                and mb_echo.get("shardCount") == 35
                and mb_echo.get("uniqueGlyphTargetCount") == 35
                and mb_echo.get("digit3Count") == 18
                and mb_echo.get("digit5Count") == 17
                and mb_echo.get("origUntouched") is True
                and mb_glyph and mb_glyph.get("phase") == "glyph"
                and mb_glyph.get("allGlyphInFrustum") is True
                and mb_glyph.get("maxConvergenceError", 99) < 0.01
                and mb_glyph.get("heartbeatCount") == 2
                and mb_glyph.get("origUntouched") is True
                and mb_done and mb_done.get("phase") == "idle"
                and mb_done.get("blinksCompleted", 0) >= 1
                and mb_done.get("geometryCount") == 0
                and mb_done.get("poseHistoryLength") == 0
                and mb_conv_ok is True
                and mb_gesture_glyph and mb_gesture_glyph.get("phase") == "glyph"
                and mb_gesture_glyph.get("gestureTriggered") is True
                and mb_gesture_glyph.get("heartbeatCount") == 2
                and mb_cancelled and mb_cancelled.get("phase") == "idle"
                and mb_cancelled.get("geometryCount") == 0
                and mb_stress and mb_stress.get("geometryCount") == 0
                and mb_stress.get("poseHistoryLength") == 0
                and mb_stress.get("origUntouched") is True
                and monolith_vr_right <= 1438
            )

            # 7. Synthesizer Keyboard (spectral shockwave stage + active G4 @ 1.498)
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('keyboard', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'keyboard' && document.querySelector('#kbd-hud:not(.hidden)') !== null")
            page.wait_for_timeout(350)
            page.evaluate("() => { window.__ZIPPIELAND__.triggerKey('C4'); window.__ZIPPIELAND__.stepSim(0.2); window.__ZIPPIELAND__.triggerKey('G4'); }")
            wait_frames(page, 6)
            kbd_state = page.evaluate("() => window.__ZIPPIELAND__.getState().lastPlayedKey")
            assertions["keyboard_g4_pitch"] = kbd_state["pitch"] if kbd_state else None
            page.screenshot(path=str(OUT_DIR / "07_keyboard.png"))
            print("Captured 07_keyboard.png")

            # 07b-07e. SPRINT 36: 1997 KEYBOARD — "THE KEYS REMEMBER" (6x6 = 36 floating piano-key prisms!)
            # Verify plain 'g' still plays G4 (1.498x) without hijacking!
            page.keyboard.press("g")
            g_plain_pitch = page.evaluate("() => window.__ZIPPIELAND__.getState().lastPlayedKey?.pitch ?? null")
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('original', false)")
            km_orig_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerKeyboardMemory()")
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('enhanced', true)")
            km_split_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerKeyboardMemory()")
            page.evaluate("() => { window.__ZIPPIELAND__.setEdition('enhanced', false); window.__ZIPPIELAND__.setTimeLens(true); }")
            km_tl_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerKeyboardMemory()")
            page.evaluate("() => window.__ZIPPIELAND__.setTimeLens(false)")

            # Arm with real DOM Shift+G, play 3 notes -> 07b three-column ascent (18 prisms!)
            page.keyboard.press("Shift+G")
            page.evaluate("""() => {
                window.__ZIPPIELAND__.triggerKey('C4');
                for (let i = 0; i < 3; i++) window.__ZIPPIELAND__.stepSim(0.1);
                window.__ZIPPIELAND__.triggerKey('E4');
                for (let i = 0; i < 5; i++) window.__ZIPPIELAND__.stepSim(0.1);
                window.__ZIPPIELAND__.triggerKey('G4');
                for (let i = 0; i < 5; i++) window.__ZIPPIELAND__.stepSim(0.1);
            }""")
            km_ascent = page.evaluate("() => window.__ZIPPIELAND__.getKeyboardMemoryState()")
            kbd_vr_right = page.evaluate("() => document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999")
            wait_frames(page, 1)
            page.screenshot(path=str(OUT_DIR / "07b_keyboard_memory_ascent.png"))
            print("Captured 07b_keyboard_memory_ascent.png")

            # Play 3 more notes (incl. A5, B5 & black key Fs4 -> wait: let's show Fs4 black key contrast!) -> 07c complete 36-prism suspended crown!
            page.evaluate("""() => {
                for (let i = 0; i < 4; i++) window.__ZIPPIELAND__.stepSim(0.1);
                window.__ZIPPIELAND__.triggerKey('Fs4');
                for (let i = 0; i < 3; i++) window.__ZIPPIELAND__.stepSim(0.1);
                window.__ZIPPIELAND__.triggerKey('A5');
                for (let i = 0; i < 4; i++) window.__ZIPPIELAND__.stepSim(0.1);
                window.__ZIPPIELAND__.triggerKey('C5');
                for (let i = 0; i < 6; i++) window.__ZIPPIELAND__.stepSim(0.1);
            }""")
            km_full = page.evaluate("() => window.__ZIPPIELAND__.getKeyboardMemoryState()")
            wait_frames(page, 1)
            page.screenshot(path=str(OUT_DIR / "07c_keyboard_memory_36.png"))
            print("Captured 07c_keyboard_memory_36.png")

            # Step into replaying -> 07d golden replay ripple (muted visual parity!)
            page.evaluate("() => { for (let i = 0; i < 12; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            km_replay = page.evaluate("() => window.__ZIPPIELAND__.getKeyboardMemoryState()")
            wait_frames(page, 1)
            page.screenshot(path=str(OUT_DIR / "07d_keyboard_memory_replay.png"))
            print("Captured 07d_keyboard_memory_replay.png")

            # Step to folding -> 07e reverse cascade fold!
            page.evaluate("() => { for (let i = 0; i < 24; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            km_fold = page.evaluate("() => window.__ZIPPIELAND__.getKeyboardMemoryState()")
            wait_frames(page, 1)
            page.screenshot(path=str(OUT_DIR / "07e_keyboard_memory_fold.png"))
            print("Captured 07e_keyboard_memory_fold.png")

            # Finish fold -> idle clean disposal
            page.evaluate("() => { for (let i = 0; i < 16; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            km_done = page.evaluate("() => window.__ZIPPIELAND__.getKeyboardMemoryState()")

            # Mid-replay Shift+G cancel + 10-cycle stress rebuild
            page.evaluate("""() => {
                window.__ZIPPIELAND__.cancelKeyboardMemory();
                window.__ZIPPIELAND__.triggerKeyboardMemory();
                window.__ZIPPIELAND__.triggerKey('C4');
                window.__ZIPPIELAND__.triggerKey('D4');
                window.__ZIPPIELAND__.triggerKey('E4');
                window.__ZIPPIELAND__.triggerKey('F4');
                window.__ZIPPIELAND__.triggerKey('G4');
                window.__ZIPPIELAND__.triggerKey('A5');
                for (let i = 0; i < 13; i++) window.__ZIPPIELAND__.stepSim(0.1);
            }""")
            page.keyboard.press("Shift+G")
            km_cancelled = page.evaluate("() => window.__ZIPPIELAND__.getKeyboardMemoryState()")
            page.evaluate("""() => {
                for (let c = 0; c < 10; c++) {
                    window.__ZIPPIELAND__.triggerKeyboardMemory();
                    window.__ZIPPIELAND__.triggerKey('C4');
                    window.__ZIPPIELAND__.cancelKeyboardMemory();
                }
            }""")
            km_stress = page.evaluate("() => window.__ZIPPIELAND__.getKeyboardMemoryState()")

            # Verify exact recorded vs replayed keyIds, onset offsets & 5 adjacent intervals (<= 0.14s tolerance)
            rec_notes = km_fold.get("recordedNotes", []) if km_fold else []
            rep_notes = km_fold.get("replayedNotes", []) if km_fold else []
            intervals_ok = (
                len(rec_notes) == 6
                and len(rep_notes) == 6
                and all(
                    abs((rep_notes[i]["offset"] - rep_notes[i - 1]["offset"]) - (rec_notes[i]["offset"] - rec_notes[i - 1]["offset"])) <= 0.14
                    for i in range(1, 6)
                )
            )
            rhythm_ok = (
                len(rec_notes) == 6
                and len(rep_notes) == 6
                and all(rec_notes[i]["keyId"] == rep_notes[i]["keyId"] for i in range(6))
                and all(abs(rec_notes[i]["offset"] - rep_notes[i]["offset"]) <= 0.14 for i in range(6))
                and intervals_ok
            )

            assertions["keyboard_memory_state"] = {
                "g_plain_pitch": g_plain_pitch,
                "orig_rejected": km_orig_rejected,
                "split_rejected": km_split_rejected,
                "tl_rejected": km_tl_rejected,
                "ascent": km_ascent,
                "full": km_full,
                "replay": km_replay,
                "fold": km_fold,
                "done": km_done,
                "cancelled": km_cancelled,
                "stress_10": km_stress,
                "rhythm_ok": rhythm_ok,
                "intervals_ok": intervals_ok,
                "keyboard_vr_right_px": kbd_vr_right,
            }
            assertions["keyboard_memory_proven"] = bool(
                g_plain_pitch == 1.498
                and km_orig_rejected is False
                and km_split_rejected is False
                and km_tl_rejected is False
                and km_ascent and km_ascent.get("recordedCount") == 3 and km_ascent.get("prismCount") == 18
                and km_full and km_full.get("phase") == "suspended"
                and km_full.get("prismCount") == 36
                and km_full.get("uniqueTargetCount") == 36
                and km_full.get("allPrismsInFrustum") is True
                and km_full.get("origUntouched") is True
                and km_replay and km_replay.get("phase") == "replaying" and km_replay.get("activeReplayCol", -1) >= 0
                and km_fold and km_fold.get("phase") == "folding" and rhythm_ok
                and km_done and km_done.get("phase") == "idle"
                and km_done.get("memoriesCompleted", 0) >= 1
                and km_done.get("geometryCount") == 0
                and km_done.get("prismCount") == 0
                and km_cancelled and km_cancelled.get("phase") == "idle" and km_cancelled.get("geometryCount") == 0
                and km_stress and km_stress.get("geometryCount") == 0 and km_stress.get("origUntouched") is True
                and kbd_vr_right <= 1438
            )

            # 8. Figures (Robot w/ bone chain, 3DMan running, flying Dragon w/ plasma breath)
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('figures', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'figures' && window.__ZIPPIELAND__.getState().vmTicks > 0")
            page.evaluate("() => { window.__ZIPPIELAND__.stepSim(1.2); window.__ZIPPIELAND__.highlightFigureChain('rob.rfing13'); }")
            wait_frames(page, 10)
            page.screenshot(path=str(OUT_DIR / "08_figures.png"))
            print("Captured 08_figures.png")

            # 08b. THE DRAGON'S SHADOW PUPPETS — 1995 Figures puppet theatre (Sprint 33!)
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('original', false)")
            dp_orig_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerDragonPuppets()")
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('enhanced', false)")
            page.keyboard.press("g")
            dp_awake = page.evaluate("() => window.__ZIPPIELAND__.getDragonPuppetState()")
            page.evaluate("() => { for (let i = 0; i < 24; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            dp_sneeze = page.evaluate("() => window.__ZIPPIELAND__.getDragonPuppetState()")
            page.evaluate("() => { for (let i = 0; i < 24; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            dp_catch = page.evaluate("() => window.__ZIPPIELAND__.getDragonPuppetState()")
            page.evaluate("() => { for (let i = 0; i < 22; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            dp_offer = page.evaluate("() => window.__ZIPPIELAND__.getDragonPuppetState()")
            wait_frames(page, 8)
            page.screenshot(path=str(OUT_DIR / "08b_figures_dragon_puppets.png"))
            print("Captured 08b_figures_dragon_puppets.png")
            page.evaluate("() => { for (let i = 0; i < 28; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            dp_done = page.evaluate("() => window.__ZIPPIELAND__.getDragonPuppetState()")
            assertions["dragon_puppets_state"] = {
                "orig_rejected": dp_orig_rejected,
                "awakening": dp_awake,
                "sneezing": dp_sneeze,
                "catching": dp_catch,
                "offering": dp_offer,
                "done": dp_done,
            }
            assertions["dragon_puppets_proven"] = bool(
                dp_orig_rejected is False
                and dp_awake and dp_awake.get("phase") == "awakening" and dp_awake.get("hasWingBone") is True
                and dp_sneeze and dp_sneeze.get("phase") == "sneezing" and dp_sneeze.get("fireflyCount") == 24
                and dp_catch and dp_catch.get("phase") == "catching" and dp_catch.get("heroHaloVisible") is True
                and dp_offer and dp_offer.get("phase") == "offering"
                and dp_offer.get("heroHaloVisible") is True
                and dp_offer.get("bannerOpacity", 0) > 0.7
                and dp_offer.get("origUntouched") is True
                and dp_done and dp_done.get("phase") == "idle"
                and dp_done.get("puppetsCompleted", 0) >= 1
                and dp_done.get("firefliesVisible") is False
                and dp_done.get("fireflyCount") == 0
            )

            # 9. Car Ride (z-fighting fix, Rayleigh sky dome, sunny meadow)
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('car', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'car' && window.__ZIPPIELAND__.getState().vmTicks > 0")
            page.evaluate("() => { window.__ZIPPIELAND__.startCarIgnition(); window.__ZIPPIELAND__.stepSim(0.25); }")
            wait_frames(page, 10)
            page.screenshot(path=str(OUT_DIR / "09_car_ride.png"))
            print("Captured 09_car_ride.png")

            # 09b. 1994 CAR RIDE: "THE WIND REMEMBERS" — wind ribbon & origami paper airplane! (Sprint 34!)
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('original', false)")
            cw_orig_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerCarWind()")
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('enhanced', false)")
            page.keyboard.press("g")
            cw_sculpt = page.evaluate("() => window.__ZIPPIELAND__.getCarWindState()")
            page.evaluate("() => { for (let i = 0; i < 38; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            # True 3/4 side-profile shot using CAR.WLD frame's real local axes (-X forward, +Z driver side)!
            page.evaluate("""() => {
              const s = window.__ZIPPIELAND__.getCarWindState();
              if (s && s.carCenter && s.carForward && s.carSide) {
                const [cx, cy, cz] = s.carCenter;
                const [fx, fy, fz] = s.carForward;
                const [sx, sy, sz] = s.carSide;
                const camX = cx + sx * 24.5 + fx * 8.0;
                const camY = cy + 1.0;
                const camZ = cz + sz * 24.5 + fz * 8.0;
                window.__ZIPPIELAND__.setCamera([camX, camY, camZ], [cx + sx * 1.6, cy + 2.0, cz + sz * 1.6]);
              }
            }""")
            wait_frames(page, 1)
            cw_race = page.evaluate("() => window.__ZIPPIELAND__.getCarWindState()")
            car_vr_right = page.evaluate("() => document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999")
            page.screenshot(path=str(OUT_DIR / "09b_car_wind_airplane.png"))
            print("Captured 09b_car_wind_airplane.png")
            # 09c. Car Wind Landing touchdown close-up (Astra #35 polish: t ~ 8.25s inside 0.45s final dashboard hold!)
            page.evaluate("() => { for (let i = 0; i < 43; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            page.evaluate("""() => {
              const s = window.__ZIPPIELAND__.getCarWindState();
              if (s && s.carCenter && s.carForward && s.carSide) {
                const [cx, cy, cz] = s.carCenter;
                const [fx, fy, fz] = s.carForward;
                const [sx, sy, sz] = s.carSide;
                const camX = cx + sx * 9.5 + fx * 8.5;
                const camY = cy + 4.4;
                const camZ = cz + sz * 9.5 + fz * 8.5;
                window.__ZIPPIELAND__.setCamera([camX, camY, camZ], [cx + fx * 3.6, cy + 2.2, cz + fz * 3.6]);
              }
            }""")
            wait_frames(page, 1)
            cw_land = page.evaluate("() => window.__ZIPPIELAND__.getCarWindState()")
            page.screenshot(path=str(OUT_DIR / "09c_car_wind_landing.png"))
            print("Captured 09c_car_wind_landing.png")
            page.evaluate("() => { for (let i = 0; i < 10; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            cw_done = page.evaluate("() => window.__ZIPPIELAND__.getCarWindState()")
            assertions["car_wind_state"] = {
                "orig_rejected": cw_orig_rejected,
                "sculpting": cw_sculpt,
                "racing": cw_race,
                "landing": cw_land,
                "done": cw_done,
                "car_vr_right_px": car_vr_right,
            }
            assertions["car_wind_proven"] = bool(
                cw_orig_rejected is False
                and cw_sculpt and cw_sculpt.get("phase") == "sculpting" and cw_sculpt.get("ribbonVisible") is True
                and cw_race and cw_race.get("phase") == "racing" and cw_race.get("planeVisible") is True
                and cw_race.get("planeInFrustum") is True
                and cw_race.get("bannerOpacity", 0) > 0.7 and cw_race.get("origUntouched") is True
                and cw_land and cw_land.get("phase") == "landing" and cw_land.get("planeVisible") is True
                and cw_land.get("planeInFrustum") is True
                and cw_done and cw_done.get("phase") == "idle"
                and cw_done.get("flightsCompleted", 0) >= 1
                and cw_done.get("planeVisible") is False
                and car_vr_right <= 1438
            )

            # 10. 1992 REND386 Demo Room (ROOM5.WLD w/ CONNECTED Metalman!)
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('room', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'room' && window.__ZIPPIELAND__.getState().vmTicks > 0")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.2)")
            wait_frames(page, 10)
            mm_check = page.evaluate("() => window.__ZIPPIELAND__.getMetalmanCheck()")
            assertions["room_metalman_check"] = mm_check
            if mm_check and all(k in mm_check for k in ("metalman.pelvis", "metalman.chest", "metalman.head")):
                py, cy, hy = mm_check["metalman.pelvis"][1], mm_check["metalman.chest"][1], mm_check["metalman.head"][1]
                assertions["room_metalman_connected"] = (py < cy < hy) and (0.4 < (hy - cy) < 0.85)
            else:
                assertions["room_metalman_connected"] = False
            print("Verified existing archival baseline 10_room_1992.png (write path removed)")

            # 10b. 1992 Demo Room Main Hall (protected archival baseline)
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('room', { edition: 'enhanced', viewpoint: 1 })")
            wait_frames(page, 10)
            print("Verified existing archival baseline 10b_room_hall_desk.png (write path removed)")

            # 10c-10e. MILESTONE SPRINT 44: 1992 DEMO ROOM — "THE ROOM REMEMBERS ITS INHABITANT" (13/13 showcases, 0 cr!)
            def _max_q_diff(qa, qb):
                if not qa or not qb:
                    return 99.0
                dot = abs(sum(x * y for x, y in zip(qa, qb)))
                return round(1.0 - min(1.0, dot), 7)

            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(true)")
            # Deterministic VM-only control run recording both spinning sculptures (#40 c6 & #43 mh)
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('room', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'room'")
            rm_ctrl = {"t0": page.evaluate("() => window.__ZIPPIELAND__.getRoomVisitState()?.sculptureQuats")}
            for k, ds in [("1.20", 1.20), ("3.60", 2.40), ("7.45", 3.85), ("9.70", 2.25), ("12.45", 2.75), ("13.30", 0.85)]:
                page.evaluate(f"() => window.__ZIPPIELAND__.stepSim({ds})")
                rm_ctrl[k] = page.evaluate("() => window.__ZIPPIELAND__.getRoomVisitState()?.sculptureQuats")

            # Dock checks, rejections, and cancel-before-completion polish test
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('room', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'room'")
            rm_dock_enh = page.evaluate("""() => {
                const dock = document.getElementById('hud-dock');
                return {
                    vrRight: document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999,
                    scrollW: dock?.scrollWidth ?? 0,
                    clientW: dock?.clientWidth ?? 0,
                    vps: document.querySelectorAll('[data-vp-index]').length,
                    hasVisit: Boolean(document.getElementById('btn-room-visit')),
                    hasGap: Boolean(document.getElementById('btn-enter-gap')),
                };
            }""")
            rm_init_cam = page.evaluate("() => { const s = window.__ZIPPIELAND__.getRoomVisitState(); return { p: s.camPos, t: s.camTarget }; }")
            rm_init_mm = page.evaluate("() => window.__ZIPPIELAND__.getRoomVisitState()?.metalmanMatrix")
            rm_chimes_before = page.evaluate("() => window.__ZIPPIELAND__.getChimeStarts()")

            # Incompatible modes reject + disable button
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('original', false)")
            rm_orig_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerRoomVisit()")
            rm_orig_dis = page.evaluate("() => Boolean(document.getElementById('btn-room-visit')?.disabled)")
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('enhanced', true)")
            rm_split_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerRoomVisit()")
            rm_split_dis = page.evaluate("() => Boolean(document.getElementById('btn-room-visit')?.disabled)")
            rm_dock_split = page.evaluate("""() => {
                const dock = document.getElementById('hud-dock');
                return { vrRight: document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999, scrollW: dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
            }""")
            page.evaluate("() => { window.__ZIPPIELAND__.setEdition('enhanced', false); window.__ZIPPIELAND__.setTimeLens(true); }")
            rm_tl_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerRoomVisit()")
            rm_tl_dis = page.evaluate("() => Boolean(document.getElementById('btn-room-visit')?.disabled)")
            page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(true); }")
            rm_xray_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerRoomVisit()")
            rm_xray_dis = page.evaluate("() => Boolean(document.getElementById('btn-room-visit')?.disabled)")
            page.evaluate("() => window.__ZIPPIELAND__.setXRay(false)")

            # Cancel before first natural completion does NOT unlock polish
            page.evaluate("() => { window.__ZIPPIELAND__.triggerRoomVisit(); window.__ZIPPIELAND__.stepSim(1.5); window.__ZIPPIELAND__.cancelRoomVisit(); }")
            rm_early_cancel = page.evaluate("() => window.__ZIPPIELAND__.getRoomVisitState()")

            # Fresh capture #1: 10c_room_work.png @ 7.45s (vp 1 Main Hall & Desk)
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('room', { edition: 'enhanced', viewpoint: 1 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'room'")
            page.keyboard.press("g")
            rm_dock_active = page.evaluate("""() => {
                const dock = document.getElementById('hud-dock');
                const btn = document.getElementById('btn-room-visit');
                return { vrRight: document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999, scrollW: dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0, active: Boolean(btn?.classList.contains('active')) };
            }""")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.20)")
            rm_120 = page.evaluate("() => window.__ZIPPIELAND__.getRoomVisitState()")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(2.40)")
            rm_360 = page.evaluate("() => window.__ZIPPIELAND__.getRoomVisitState()")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(3.85)")
            rm_745 = page.evaluate("() => window.__ZIPPIELAND__.getRoomVisitState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "10c_room_work.png"))
            print("Captured 10c_room_work.png")

            # Fresh capture #2: 10d_room_presence.png @ 9.70s (vp 0 Gallery & Metalman)
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('room', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'room'")
            page.keyboard.press("g")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(9.70)")
            rm_970 = page.evaluate("() => window.__ZIPPIELAND__.getRoomVisitState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "10d_room_presence.png"))
            print("Captured 10d_room_presence.png")

            # Fresh capture #3: 10e_room_100mm_seam.png @ 12.45s (vp 0 Gallery & Metalman)
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('room', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'room'")
            page.keyboard.press("g")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(12.45)")
            rm_1245 = page.evaluate("() => window.__ZIPPIELAND__.getRoomVisitState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "10e_room_100mm_seam.png"))
            print("Captured 10e_room_100mm_seam.png")
            # Carryover 4 (Astra #44/#44b): rendered cyan seam-bracket pixel check around (1150..1215, 495..535)
            from PIL import Image as _PILImg
            _im10e = _PILImg.open(OUT_DIR / "10e_room_100mm_seam.png").convert("RGB")
            rm_seam_cyan_px = 0
            for _py in range(495, 536):
                for _px in range(1145, 1220):
                    _r, _g, _b = _im10e.getpixel((_px, _py))
                    if _g > 170 and _b > 170 and _r < 140:
                        rm_seam_cyan_px += 1

            # Natural completion @ 13.30s
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.85)")
            rm_done = page.evaluate("() => window.__ZIPPIELAND__.getRoomVisitState()")
            rm_chimes_after = page.evaluate("() => window.__ZIPPIELAND__.getChimeStarts()")

            # Quat parity & Metalman immutability checks
            rm_qdiffs = {}
            for k, snap in [("1.20", rm_120), ("3.60", rm_360), ("7.45", rm_745), ("9.70", rm_970), ("12.45", rm_1245), ("13.30", rm_done)]:
                rm_qdiffs[k] = max(
                    _max_q_diff(snap.get("sculptureQuats", {}).get("c6"), rm_ctrl[k]["c6"]),
                    _max_q_diff(snap.get("sculptureQuats", {}).get("mh"), rm_ctrl[k]["mh"]),
                )
            rm_adv_c6 = _max_q_diff(rm_ctrl["t0"]["c6"], rm_done["sculptureQuats"]["c6"]) > 1e-3
            rm_adv_mh = _max_q_diff(rm_ctrl["t0"]["mh"], rm_done["sculptureQuats"]["mh"]) > 1e-3
            rm_mm_unchanged = bool(rm_init_mm and rm_done.get("metalmanMatrix") == rm_init_mm)

            # Persistent polish hides synchronously in all 4 modes and restores synchronously on X-Ray off / Enhanced
            rm_polish_modes = {}
            for lbl, js in [
                ("orig", "window.__ZIPPIELAND__.setEdition('original', false)"),
                ("split", "window.__ZIPPIELAND__.setEdition('enhanced', true)"),
                ("timelens", "window.__ZIPPIELAND__.setTimeLens(true)"),
                ("xray", "window.__ZIPPIELAND__.setXRay(true)"),
            ]:
                page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(false); window.__ZIPPIELAND__.setEdition('enhanced', false); }")
                page.evaluate(f"() => {{ {js}; }}")
                rm_polish_modes[lbl] = page.evaluate("() => Boolean(window.__ZIPPIELAND__.getRoomVisitState()?.polishVisible)")
            # Explicitly test synchronous restore right after setXRay(false) without stepping sim!
            page.evaluate("() => window.__ZIPPIELAND__.setXRay(false)")
            rm_polish_xray_restored = page.evaluate("() => Boolean(window.__ZIPPIELAND__.getRoomVisitState()?.polishVisible)")

            # Real button toggle, replay, viewpoint usability during playback, and mode interruptions
            page.click('#btn-room-visit')
            rm_btn_phase = page.evaluate("() => window.__ZIPPIELAND__.getRoomVisitState()?.phase")
            page.click('#btn-room-visit')
            rm_btn_cancel = page.evaluate("() => window.__ZIPPIELAND__.getRoomVisitState()?.phase")
            rm_vps_ok = []
            page.evaluate("() => { window.__ZIPPIELAND__.triggerRoomVisit(); window.__ZIPPIELAND__.stepSim(0.5); }")
            for vi in range(4):
                page.click(f'[data-vp-index="{vi}"]')
                rm_vps_ok.append(page.evaluate("() => window.__ZIPPIELAND__.getRoomVisitState()?.phase") == "threshold")
            page.evaluate("() => window.__ZIPPIELAND__.cancelRoomVisit()")

            rm_interrupts = {}
            for lbl, js in [
                ("orig", "window.__ZIPPIELAND__.setEdition('original', false)"),
                ("split", "window.__ZIPPIELAND__.setEdition('enhanced', true)"),
                ("timelens", "window.__ZIPPIELAND__.setTimeLens(true)"),
                ("xray", "window.__ZIPPIELAND__.setXRay(true)"),
            ]:
                page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(false); window.__ZIPPIELAND__.setEdition('enhanced', false); window.__ZIPPIELAND__.triggerRoomVisit(); window.__ZIPPIELAND__.stepSim(1.5); }")
                page.evaluate(f"() => {{ {js}; }}")
                si = page.evaluate("() => window.__ZIPPIELAND__.getRoomVisitState()")
                rm_interrupts[lbl] = bool(si and si.get("phase") == "idle" and si.get("rootPresent") is False and si.get("duplicateDisposals") == 0)
            page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(false); window.__ZIPPIELAND__.setEdition('enhanced', false); }")

            # 10-cycle rendered stress test alternating completion & cancellation
            wait_frames(page, 2)
            rm_mem_base = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
            page.evaluate("""async () => {
                const z = window.__ZIPPIELAND__;
                for (let c = 0; c < 10; c++) {
                    z.triggerRoomVisit();
                    if (c % 2 === 0) {
                        z.stepSim(7.45); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                        z.stepSim(5.00); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                        z.stepSim(0.85);
                    } else {
                        z.stepSim(9.70); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                        z.cancelRoomVisit();
                    }
                    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                }
            }""")
            wait_frames(page, 2)
            rm_stress = page.evaluate("() => window.__ZIPPIELAND__.getRoomVisitState()")
            rm_mem_after = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")

            # Gap entry during active Visit cleanly disposes Room transient & polish resources
            page.evaluate("async () => { window.__ZIPPIELAND__.triggerRoomVisit(); window.__ZIPPIELAND__.stepSim(2.5); await window.__ZIPPIELAND__.enterGapChamber({ descent: false }); }")
            wait_frames(page, 2)
            rm_after_gap = page.evaluate("() => window.__ZIPPIELAND__.getRoomVisitState()")
            rm_gap_mode = page.evaluate("() => window.__ZIPPIELAND__.getState().mode")
            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(false)")

            def _rm_trim(d):
                return {k: v for k, v in d.items() if k not in ("sculptureQuats", "metalmanMatrix")} if d else d

            assertions["room_visit_state"] = {
                "dock_enh": rm_dock_enh, "dock_split": rm_dock_split, "dock_active": rm_dock_active,
                "rejs": [rm_orig_rej, rm_split_rej, rm_tl_rej, rm_xray_rej],
                "dis": [rm_orig_dis, rm_split_dis, rm_tl_dis, rm_xray_dis],
                "early_cancel": _rm_trim(rm_early_cancel),
                "p120": _rm_trim(rm_120), "p360": _rm_trim(rm_360), "p745": _rm_trim(rm_745),
                "p970": _rm_trim(rm_970), "p1245": _rm_trim(rm_1245), "done": _rm_trim(rm_done),
                "qdiffs": rm_qdiffs, "adv_c6": rm_adv_c6, "adv_mh": rm_adv_mh, "mm_unchanged": rm_mm_unchanged,
                "chimes_delta": rm_chimes_after - rm_chimes_before,
                "polish_modes": rm_polish_modes, "polish_xray_restored": rm_polish_xray_restored,
                "btn_phase": rm_btn_phase, "btn_cancel": rm_btn_cancel, "vps_ok": rm_vps_ok,
                "interrupts": rm_interrupts, "mem_base": rm_mem_base, "mem_after": rm_mem_after,
                "stress_10": _rm_trim(rm_stress), "after_gap": _rm_trim(rm_after_gap), "gap_mode": rm_gap_mode,
            }
            assertions["room_visit_proven"] = bool(
                rm_dock_enh["vrRight"] <= 1438 and rm_dock_enh["scrollW"] == rm_dock_enh["clientW"]
                and rm_dock_enh["vps"] == 4 and rm_dock_enh["hasVisit"] and rm_dock_enh["hasGap"]
                and rm_dock_split["vrRight"] <= 1438 and rm_dock_split["scrollW"] == rm_dock_split["clientW"]
                and rm_dock_active["vrRight"] <= 1438 and rm_dock_active["scrollW"] == rm_dock_active["clientW"] and rm_dock_active["active"] is True
                and not any([rm_orig_rej, rm_split_rej, rm_tl_rej, rm_xray_rej])
                and all([rm_orig_dis, rm_split_dis, rm_tl_dis, rm_xray_dis])
                and rm_120.get("meshCount") == 215 and rm_120.get("totalVerts") == 2220 and rm_120.get("totalTris") == 740
                and rm_120.get("apertureCount") == 4 and rm_120.get("workMeshCount") == 59 and rm_120.get("metalmanMeshCount") == 66
                and abs(rm_120.get("gapHeight", 0) - 0.100) <= 0.0001 and rm_120.get("seamCenterErr", 99) <= 0.0001
                and rm_120.get("phase") == "threshold"
                and rm_360.get("phase") == "footsteps" and rm_360.get("footstepCount") == 16 and rm_360.get("activeFootsteps", 0) > 0
                and rm_360.get("footstepTotalTris") == 64 and rm_360.get("footstepUpwardTris") == 64
                and rm_745.get("phase") == "work" and rm_745.get("workVisibleMeshes") == 59
                and rm_970.get("phase") == "presence" and rm_970.get("presenceVisible") is True
                and rm_970.get("camPos") == rm_init_cam["p"] and rm_970.get("camTarget") == rm_init_cam["t"]
                and rm_1245.get("phase") == "departure" and rm_1245.get("seamVisible") is True and rm_1245.get("gapBtnPulsing") is True
                and rm_1245.get("seamBracketSegs") == 4 and rm_1245.get("seamBracketVisible") is True and rm_1245.get("seamBracketOpacity", 0) > 0.5
                and rm_seam_cyan_px >= 12
                and rm_done.get("phase") == "idle" and rm_done.get("completedCount") == 1 and rm_done.get("gapBtnPulsing") is False
                and rm_done.get("rootPresent") is False and rm_done.get("ownedGeos") == 0 and rm_done.get("ownedMats") == 0
                and rm_done.get("ownedTexs") == 0 and rm_done.get("duplicateDisposals") == 0 and rm_done.get("disposals", 0) > 0
                and all(v <= 1e-5 for v in rm_qdiffs.values()) and rm_adv_c6 and rm_adv_mh and rm_mm_unchanged
                and rm_chimes_after == rm_chimes_before
            )
            assertions["room_polish_proven"] = bool(
                rm_early_cancel.get("polishUnlocked") is False and rm_early_cancel.get("polishVisible") is False
                and rm_done.get("polishUnlocked") is True and rm_done.get("polishVisible") is True
                and not any(rm_polish_modes.values()) and rm_polish_xray_restored is True
            )
            assertions["room_regression_proven"] = bool(
                rm_btn_phase == "threshold" and rm_btn_cancel == "idle"
                and all(rm_vps_ok) and all(rm_interrupts.values())
                and rm_stress.get("ownedGeos") == 0 and rm_stress.get("ownedMats") == 0 and rm_stress.get("ownedTexs") == 0
                and rm_stress.get("duplicateDisposals") == 0
                and rm_mem_after["geometries"] == rm_mem_base["geometries"]
                and rm_mem_after["textures"] == rm_mem_base["textures"]
                and rm_gap_mode == "gap" and rm_after_gap.get("rootPresent") is False
                and rm_after_gap.get("polishResourceCount") == 0 and rm_after_gap.get("duplicateDisposals") == 0
                and rm_after_gap.get("footstepCount") == 0 and rm_after_gap.get("polishUnlocked") is False
            )
            assertions["rm_seam_cyan_px"] = rm_seam_cyan_px

            # 11. OGRE 5.0 & PRISM Classical Sculpture Garden (+ Domestic VR Cabinet!)
            # Archival baseline protected via pinned SHA-256 (never overwritten).
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('ogre_gallery', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'ogre_gallery' && window.__ZIPPIELAND__.getState().vmTicks > 0")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.0)")
            wait_frames(page, 10)
            print("Verified existing archival baseline 11_ogre_gallery.png (write path removed)")

            # 11b-11d. SPRINT 43: 1992-94 OGRE & PRISM — "THE SCULPTURES REMEMBER THEIR MAKING" (0 cr, zero AI meshes!)
            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(true)")
            # Deterministic VM-only control run across identical timestamps (without triggering Make)
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('ogre_gallery', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'ogre_gallery'")
            ctrl_quats = {}
            ctrl_quats["t0"] = page.evaluate("() => window.__ZIPPIELAND__.getOgreMakeState()?.turntableQuats ?? []")
            for key, dt_s in [("2.20", 2.20), ("4.30", 2.10), ("6.35", 2.05), ("8.65", 2.30), ("10.55", 1.90), ("12.90", 2.35)]:
                page.evaluate(f"() => window.__ZIPPIELAND__.stepSim({dt_s})")
                ctrl_quats[key] = page.evaluate("() => window.__ZIPPIELAND__.getOgreMakeState()?.turntableQuats ?? []")

            def _max_quat_list_diff(qa, qb):
                if not qa or not qb or len(qa) != len(qb):
                    return 99.0
                worst = 0.0
                for a, b in zip(qa, qb):
                    dot = abs(sum(x * y for x, y in zip(a, b)))
                    worst = max(worst, 1.0 - min(1.0, dot))
                return round(worst, 7)

            # Fresh exhibit entry for Sprint 43 playback & isolation checks
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('ogre_gallery', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'ogre_gallery'")
            og_dock_enh = page.evaluate("""() => {
                const dock = document.getElementById('hud-dock');
                const vps = document.querySelectorAll('[data-vp-index]').length;
                return { vrRight: document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999, scrollW: dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0, vps };
            }""")
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('original', false)")
            og_orig_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerOgreMake()")
            og_orig_dis = page.evaluate("() => Boolean(document.getElementById('btn-ogre-make')?.disabled)")
            og_dock_orig = page.evaluate("""() => {
                const dock = document.getElementById('hud-dock');
                return { vrRight: document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999, scrollW: dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
            }""")
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('enhanced', true)")
            og_split_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerOgreMake()")
            og_split_dis = page.evaluate("() => Boolean(document.getElementById('btn-ogre-make')?.disabled)")
            og_dock_split = page.evaluate("""() => {
                const dock = document.getElementById('hud-dock');
                return { vrRight: document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999, scrollW: dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
            }""")
            page.evaluate("() => { window.__ZIPPIELAND__.setEdition('enhanced', false); window.__ZIPPIELAND__.setTimeLens(true); }")
            og_tl_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerOgreMake()")
            og_tl_dis = page.evaluate("() => Boolean(document.getElementById('btn-ogre-make')?.disabled)")
            page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(true); }")
            og_xray_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerOgreMake()")
            og_xray_dis = page.evaluate("() => Boolean(document.getElementById('btn-ogre-make')?.disabled)")
            page.evaluate("() => window.__ZIPPIELAND__.setXRay(false)")

            og_chimes_before = page.evaluate("() => window.__ZIPPIELAND__.getChimeStarts()")
            page.keyboard.press("g")
            og_dock_active = page.evaluate("""() => {
                const dock = document.getElementById('hud-dock');
                const btn = document.getElementById('btn-ogre-make');
                return { vrRight: document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999, scrollW: dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0, active: Boolean(btn?.classList.contains('active')) };
            }""")

            # 11b. PRISM Colonnade Survey @ 2.20s (vp 4)
            page.click('[data-vp-index="4"]')
            page.wait_for_timeout(150)
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(2.20)")
            og_220 = page.evaluate("() => window.__ZIPPIELAND__.getOgreMakeState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "11b_ogre_prism_survey.png"))
            print("Captured 11b_ogre_prism_survey.png")

            # Assert pure Vertices @ 4.30s (no extra PNG)
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(2.10)")
            og_430 = page.evaluate("() => window.__ZIPPIELAND__.getOgreMakeState()")

            # 11c. Sci-Fi Wing Living Wireframe @ 6.35s (vp 2)
            page.click('[data-vp-index="2"]')
            page.wait_for_timeout(150)
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(2.05)")
            og_635 = page.evaluate("() => window.__ZIPPIELAND__.getOgreMakeState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "11c_ogre_living_wireframe.png"))
            print("Captured 11c_ogre_living_wireframe.png")

            # Assert peak Faces @ 8.65s (no extra PNG)
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(2.30)")
            og_865 = page.evaluate("() => window.__ZIPPIELAND__.getOgreMakeState()")

            # 11d. Sculpture Courtyard Golden Exhibition @ 10.55s (vp 0)
            page.click('[data-vp-index="0"]')
            page.wait_for_timeout(150)
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.90)")
            og_1055 = page.evaluate("() => window.__ZIPPIELAND__.getOgreMakeState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "11d_ogre_golden_exhibition.png"))
            print("Captured 11d_ogre_golden_exhibition.png")

            # Completion @ 12.90s
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(2.35)")
            og_done = page.evaluate("() => window.__ZIPPIELAND__.getOgreMakeState()")
            og_chimes_after = page.evaluate("() => window.__ZIPPIELAND__.getChimeStarts()")

            # Quat parity against deterministic VM-only control run & advance check
            og_quat_diffs = {
                "2.20": _max_quat_list_diff(og_220.get("turntableQuats"), ctrl_quats["2.20"]),
                "4.30": _max_quat_list_diff(og_430.get("turntableQuats"), ctrl_quats["4.30"]),
                "6.35": _max_quat_list_diff(og_635.get("turntableQuats"), ctrl_quats["6.35"]),
                "8.65": _max_quat_list_diff(og_865.get("turntableQuats"), ctrl_quats["8.65"]),
                "10.55": _max_quat_list_diff(og_1055.get("turntableQuats"), ctrl_quats["10.55"]),
                "12.90": _max_quat_list_diff(og_done.get("turntableQuats"), ctrl_quats["12.90"]),
            }
            og_advanced_count = sum(
                1 for a, b in zip(ctrl_quats["t0"], og_done.get("turntableQuats", []))
                if (1.0 - min(1.0, abs(sum(x * y for x, y in zip(a, b))))) > 1e-4
            )

            # Persistent polish hides synchronously in all 4 incompatible modes and returns on Enhanced
            og_polish_modes = {}
            for lbl, js in [
                ("orig", "window.__ZIPPIELAND__.setEdition('original', false)"),
                ("split", "window.__ZIPPIELAND__.setEdition('enhanced', true)"),
                ("timelens", "window.__ZIPPIELAND__.setTimeLens(true)"),
                ("xray", "window.__ZIPPIELAND__.setXRay(true)"),
            ]:
                page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(false); window.__ZIPPIELAND__.setEdition('enhanced', false); }")
                page.evaluate(f"() => {{ {js}; }}")
                og_polish_modes[lbl] = page.evaluate("() => Boolean(window.__ZIPPIELAND__.getOgreMakeState()?.polishVisible)")
            # Isolate OGRE X-Ray polish restoration BEFORE calling setEdition() (Astra #44 carryover 2)
            og_polish_restored = page.evaluate("() => { window.__ZIPPIELAND__.setXRay(false); return Boolean(window.__ZIPPIELAND__.getOgreMakeState()?.polishVisible); }")
            page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setEdition('enhanced', false); }")

            # Real dock button toggle + mode interruptions
            page.click('#btn-ogre-make')
            og_btn_phase = page.evaluate("() => window.__ZIPPIELAND__.getOgreMakeState()?.phase")
            page.click('#btn-ogre-make')
            og_btn_cancel = page.evaluate("() => window.__ZIPPIELAND__.getOgreMakeState()?.phase")
            og_interrupts = {}
            for lbl, js in [
                ("orig", "window.__ZIPPIELAND__.setEdition('original', false)"),
                ("split", "window.__ZIPPIELAND__.setEdition('enhanced', true)"),
                ("timelens", "window.__ZIPPIELAND__.setTimeLens(true)"),
                ("xray", "window.__ZIPPIELAND__.setXRay(true)"),
            ]:
                page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(false); window.__ZIPPIELAND__.setEdition('enhanced', false); window.__ZIPPIELAND__.triggerOgreMake(); window.__ZIPPIELAND__.stepSim(1.5); }")
                page.evaluate(f"() => {{ {js}; }}")
                si = page.evaluate("() => window.__ZIPPIELAND__.getOgreMakeState()")
                og_interrupts[lbl] = bool(si and si.get("phase") == "idle" and si.get("rootPresent") is False)
            page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(false); window.__ZIPPIELAND__.setEdition('enhanced', false); }")

            # 10-cycle rendered stress test alternating completion & cancellation
            wait_frames(page, 2)
            og_mem_base = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
            page.evaluate("""async () => {
                const z = window.__ZIPPIELAND__;
                for (let c = 0; c < 10; c++) {
                    z.triggerOgreMake();
                    if (c % 2 === 0) {
                        z.stepSim(6.35); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                        z.stepSim(4.20); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                        z.stepSim(2.35);
                    } else {
                        z.stepSim(5.20); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                        z.cancelOgreMake();
                    }
                    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                }
            }""")
            wait_frames(page, 2)
            og_stress = page.evaluate("() => window.__ZIPPIELAND__.getOgreMakeState()")
            og_mem_after = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(false)")

            og_state_compact = {
                "dock_enh": og_dock_enh,
                "dock_orig": og_dock_orig,
                "dock_split": og_dock_split,
                "dock_active": og_dock_active,
                "rejs": [og_orig_rej, og_split_rej, og_tl_rej, og_xray_rej],
                "dis": [og_orig_dis, og_split_dis, og_tl_dis, og_xray_dis],
                "p220": {k: v for k, v in og_220.items() if k != "turntableQuats"},
                "p430": {k: v for k, v in og_430.items() if k != "turntableQuats"},
                "p635": {k: v for k, v in og_635.items() if k != "turntableQuats"},
                "p865": {k: v for k, v in og_865.items() if k != "turntableQuats"},
                "p1055": {k: v for k, v in og_1055.items() if k != "turntableQuats"},
                "done": {k: v for k, v in og_done.items() if k != "turntableQuats"},
                "quat_diffs": og_quat_diffs,
                "advanced_count": og_advanced_count,
                "chimes_delta": og_chimes_after - og_chimes_before,
                "polish_modes": og_polish_modes,
                "polish_restored": og_polish_restored,
                "btn_phase": og_btn_phase,
                "btn_cancel": og_btn_cancel,
                "interrupts": og_interrupts,
                "mem_base": og_mem_base,
                "mem_after": og_mem_after,
                "stress_10": {k: v for k, v in og_stress.items() if k != "turntableQuats"},
            }
            assertions["ogre_make_state"] = og_state_compact
            assertions["ogre_make_proven"] = bool(
                og_dock_enh["vrRight"] <= 1438 and og_dock_enh["scrollW"] == og_dock_enh["clientW"] and og_dock_enh["vps"] == 5
                and og_dock_orig["vrRight"] <= 1438 and og_dock_orig["scrollW"] == og_dock_orig["clientW"]
                and og_dock_split["vrRight"] <= 1438 and og_dock_split["scrollW"] == og_dock_split["clientW"]
                and og_dock_active["vrRight"] <= 1438 and og_dock_active["scrollW"] == og_dock_active["clientW"] and og_dock_active["active"] is True
                and not any([og_orig_rej, og_split_rej, og_tl_rej, og_xray_rej])
                and all([og_orig_dis, og_split_dis, og_tl_dis, og_xray_dis])
                and og_220.get("meshCount") == 63 and og_220.get("totalVerts") == 11076 and og_220.get("totalTris") == 3764
                and og_220.get("sculptureCount") == 16 and og_220.get("scMeshes") == 39
                and og_220.get("pointCount") == 1821 and og_220.get("edgeCount") == 4671 and og_220.get("faceCount") == 3092
                and og_220.get("columnCount") == 6 and og_220.get("hasLintel") is True and og_220.get("plinthCount") == 16
                and og_220.get("phase") == "survey" and og_220.get("activeColumns") == 6 and og_220.get("maxSyncErr", 99) <= 0.0001
                and og_430.get("phase") == "vertices" and og_430.get("visiblePoints") == 1821 and og_430.get("visibleEdges") == 0 and og_430.get("visibleFaces") == 0 and og_430.get("maxSyncErr", 99) <= 0.0001
                and og_635.get("phase") == "edges" and og_635.get("visibleEdges") == 4671 and og_635.get("visiblePoints") == 1821 and og_635.get("visibleFaces") == 0 and og_635.get("maxSyncErr", 99) <= 0.0001
                and og_865.get("phase") == "faces" and og_865.get("visibleFaces") == 3092 and og_865.get("maxSyncErr", 99) <= 0.0001
                and og_1055.get("phase") == "exhibition" and og_1055.get("activePlinths") == 16 and og_1055.get("visibleFaces", 0) > 0 and og_1055.get("maxSyncErr", 99) <= 0.0001
                and og_done.get("phase") == "idle" and og_done.get("completedCount") == 1 and og_done.get("polishUnlocked") is True and og_done.get("polishVisible") is True
                and og_done.get("rootPresent") is False and og_done.get("ownedGeos") == 0 and og_done.get("ownedMats") == 0 and og_done.get("ownedTexs") == 0 and og_done.get("ownedInstances") == 0
                and og_done.get("duplicateDisposals") == 0 and og_done.get("disposals", 0) > 0
                and all(v <= 1e-5 for v in og_quat_diffs.values()) and og_advanced_count == 16
                and og_chimes_after == og_chimes_before
                and not any(og_polish_modes.values()) and og_polish_restored is True
                and og_btn_phase == "survey" and og_btn_cancel == "idle"
                and all(og_interrupts.values())
                and og_stress.get("ownedGeos") == 0 and og_stress.get("ownedMats") == 0 and og_stress.get("ownedTexs") == 0 and og_stress.get("ownedInstances") == 0
                and og_stress.get("duplicateDisposals") == 0
                and og_mem_after["geometries"] == og_mem_base["geometries"]
                and og_mem_after["textures"] == og_mem_base["textures"]
            )

            # 12. 1992 Virtual Hand (HANDSM.FIG, Dave Stampe) — preserve committed baseline byte-for-byte (40B)!
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('hand', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'hand'")
            page.evaluate("() => { window.__ZIPPIELAND__.setHandPose('peace'); window.__ZIPPIELAND__.stepSim(1.2); }")
            wait_frames(page, 10)
            print("Verified existing archival baseline 12_virtual_hand_1992.png (write path removed)")

            # 12b-12d. MILESTONE SPRINT 40: 1992 VIRTUAL HAND — "THE FIRST TOUCH" (0 cr, zero AI meshes!)
            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(true)")
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('original', false)")
            ft_orig_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerFirstTouch()")
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('enhanced', true)")
            ft_split_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerFirstTouch()")
            hand_dock_split = page.evaluate("""() => {
                const dock = document.getElementById('hud-dock');
                const vr = document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999;
                return { vrRight: vr, scrollW: dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
            }""")
            page.evaluate("() => { window.__ZIPPIELAND__.setEdition('enhanced', false); window.__ZIPPIELAND__.setTimeLens(true); }")
            ft_tl_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerFirstTouch()")
            page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(true); }")
            ft_xray_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerFirstTouch()")
            page.evaluate("() => window.__ZIPPIELAND__.setXRay(false)")

            hand_dock_enh = page.evaluate("""() => {
                const dock = document.getElementById('hud-dock');
                const vr = document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999;
                return { vrRight: vr, scrollW: dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
            }""")

            # Baseline isolation snapshot (settled 'peace' pose)
            page.evaluate("() => { window.__ZIPPIELAND__.setHandPose('peace'); window.__ZIPPIELAND__.stepSim(1.2); }")
            ft_iso_before = page.evaluate("() => window.__ZIPPIELAND__.getHandIsolationSnapshot()")
            chimes_before = page.evaluate("() => window.__ZIPPIELAND__.getChimeStarts()")

            # Warm up renderer.info.memory baseline after one normal frame
            wait_frames(page, 2)
            ft_mem_base = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")

            # Real DOM 'g' trigger!
            page.keyboard.press("g")
            ft_awake = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()")

            # t = 1.65s: trails check (>= 20 samples, head error <= 0.001m)
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.65)")
            ft_trails = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()")

            # t = 3.85s -> 12b HERO SHOT: Pinch Universe!
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(2.20)")
            ft_12b = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()")
            ft_12b_toast_hidden = page.evaluate("() => document.getElementById('toast-banner')?.classList?.contains('hidden') ?? true")
            ft_12b_iso = page.evaluate("() => window.__ZIPPIELAND__.getHandIsolationSnapshot()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "12b_hand_pinch_universe.png"))
            print("Captured 12b_hand_pinch_universe.png")

            # t = 6.60s -> 12c POSTER SHOT: Palm Constellation (6 landmarks)!
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(2.75)")
            ft_12c = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()")
            ft_12c_toast_hidden = page.evaluate("() => document.getElementById('toast-banner')?.classList?.contains('hidden') ?? true")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "12c_hand_palm_constellation.png"))
            print("Captured 12c_hand_palm_constellation.png")

            # t = 9.65s -> 12d CLOSING SHOT: 1992 11-segment Silhouette Echo!
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(3.05)")
            ft_12d = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()")
            ft_12d_toast_hidden = page.evaluate("() => document.getElementById('toast-banner')?.classList?.contains('hidden') ?? true")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "12d_hand_1992_silhouette.png"))
            print("Captured 12d_hand_1992_silhouette.png")

            # t = 11.30s -> idle completion & restoration check!
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.65)")
            ft_done = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()")
            ft_iso_after = page.evaluate("() => window.__ZIPPIELAND__.getHandIsolationSnapshot()")
            chimes_after = page.evaluate("() => window.__ZIPPIELAND__.getChimeStarts()")
            wait_frames(page, 2)
            ft_mem_after = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")

            # Real dock button start & cancel
            page.click('#btn-first-touch')
            ft_dock_started = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()?.phase")
            page.click('#btn-first-touch')
            ft_dock_cancelled = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()")

            # Mid-universe cancellations: Original, Split, Time Lens, X-Ray, pose click, exhibit exit
            ft_mid_cancels = {}
            for label, js in [
                ("orig", "window.__ZIPPIELAND__.setEdition('original', false)"),
                ("split", "window.__ZIPPIELAND__.setEdition('enhanced', true)"),
                ("timelens", "window.__ZIPPIELAND__.setTimeLens(true)"),
                ("xray", "window.__ZIPPIELAND__.setXRay(true)"),
                ("pose", "document.getElementById('btn-hand-open').click()"),
                ("exit", "window.__ZIPPIELAND__.enterHub()"),
            ]:
                page.evaluate("""async () => {
                    window.__ZIPPIELAND__.setTimeLens(false);
                    window.__ZIPPIELAND__.setXRay(false);
                    await window.__ZIPPIELAND__.enterExhibit('hand', { edition: 'enhanced', viewpoint: 0 });
                    window.__ZIPPIELAND__.setEdition('enhanced', false);
                }""")
                page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'hand'")
                page.evaluate("() => { window.__ZIPPIELAND__.triggerFirstTouch(); window.__ZIPPIELAND__.stepSim(3.4); }")
                mid_ok = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()?.rootPresent === true")
                page.evaluate(f"() => {{ {js}; }}")
                after_st = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()")
                ft_mid_cancels[label] = bool(mid_ok and after_st and after_st.get("phase") == "idle" and after_st.get("rootPresent") is False)

            def _max_quat_diff(m1, m2):
                best = 0.0
                for k, q1 in m1.items():
                    q2 = m2.get(k)
                    if not q2:
                        continue
                    d = max(abs(q1[i] - q2[i]) for i in range(4))
                    if d > best:
                        best = d
                return round(best, 6)

            # Re-enter hand for animated Wave 20 FPS isolation test (40C!) + 10-cycle stress test
            page.evaluate("async () => { await window.__ZIPPIELAND__.enterExhibit('hand', { edition: 'enhanced', viewpoint: 0 }); }")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'hand'")
            page.evaluate("() => { window.__ZIPPIELAND__.setHandPose('wave'); for (let i = 0; i < 12; i++) window.__ZIPPIELAND__.stepSim(0.05); }")
            wave_base = page.evaluate("() => window.__ZIPPIELAND__.getHandIsolationSnapshot()")
            page.evaluate("async () => { await window.__ZIPPIELAND__.enterExhibit('hand', { edition: 'enhanced', viewpoint: 0 }); window.__ZIPPIELAND__.setHandPose('wave'); window.__ZIPPIELAND__.triggerFirstTouch(); for (let i = 0; i < 12; i++) window.__ZIPPIELAND__.stepSim(0.05); }")
            wave_ft = page.evaluate("() => window.__ZIPPIELAND__.getHandIsolationSnapshot()")
            ft_wave_orig_diff = _max_quat_diff(wave_base["orig"], wave_ft["orig"])
            ft_wave_xray_diff = _max_quat_diff(wave_base["xray"], wave_ft["xray"])
            page.evaluate("() => window.__ZIPPIELAND__.cancelFirstTouch()")

            # 10-cycle mixed completion/cancel stress test + memory check (render intermediate frames per Astra #40c!)
            wait_frames(page, 2)
            ft_mem_stress_base = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
            page.evaluate("""async () => {
                const z = window.__ZIPPIELAND__;
                for (let c = 0; c < 10; c++) {
                    z.triggerFirstTouch();
                    z.stepSim(c % 2 ? 3.5 : 6.6);
                    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                    if (c % 2) z.cancelFirstTouch();
                    else z.stepSim(4.75);
                }
            }""")
            wait_frames(page, 2)
            ft_stress = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()")
            ft_mem_stress_after = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(false)")

            ft_orig_max_diff = _max_quat_diff(ft_iso_before["orig"], ft_12b_iso["orig"])
            ft_xray_max_diff = _max_quat_diff(ft_iso_before["xray"], ft_12b_iso["xray"])
            ft_enh_restore_diff = _max_quat_diff(ft_iso_before["enh"], ft_iso_after["enh"])

            expected_lm_ids = ['whale','monolith','prism','stairway','keyboard','castle']
            assertions["first_touch_state"] = {
                "orig_rej": ft_orig_rej,
                "split_rej": ft_split_rej,
                "tl_rej": ft_tl_rej,
                "xray_rej": ft_xray_rej,
                "dock_enh": hand_dock_enh,
                "dock_split": hand_dock_split,
                "awake": ft_awake,
                "trails": ft_trails,
                "p12b": ft_12b,
                "p12b_toast_hidden": ft_12b_toast_hidden,
                "p12c": ft_12c,
                "p12c_toast_hidden": ft_12c_toast_hidden,
                "p12d": ft_12d,
                "p12d_toast_hidden": ft_12d_toast_hidden,
                "done": ft_done,
                "dock_started": ft_dock_started,
                "dock_cancelled": ft_dock_cancelled,
                "mid_cancels": ft_mid_cancels,
                "chimes_delta": chimes_after - chimes_before,
                "orig_max_diff": ft_orig_max_diff,
                "xray_max_diff": ft_xray_max_diff,
                "wave_orig_diff_20fps": ft_wave_orig_diff,
                "wave_xray_diff_20fps": ft_wave_xray_diff,
                "enh_restore_diff": ft_enh_restore_diff,
                "mem_base": ft_mem_base,
                "mem_after": ft_mem_after,
                "mem_stress_base": ft_mem_stress_base,
                "mem_stress_after": ft_mem_stress_after,
                "stress_10": ft_stress,
            }
            assertions["first_touch_proven"] = bool(
                ft_orig_rej is False
                and ft_split_rej is False
                and ft_tl_rej is False
                and ft_xray_rej is False
                and hand_dock_enh["vrRight"] <= 1438
                and hand_dock_enh["scrollW"] <= hand_dock_enh["clientW"] + 1
                and hand_dock_split["vrRight"] <= 1438
                and hand_dock_split["scrollW"] <= hand_dock_split["clientW"] + 1
                and ft_awake and ft_awake.get("anchorCount") == 5
                and ft_trails and ft_trails.get("phase") == "trails"
                and ft_trails.get("trailsVisible") is True
                and ft_trails.get("minTrailSamples", 0) >= 20
                and ft_trails.get("maxTrailHeadError", 99) <= 0.001
                and ft_12b and ft_12b.get("phase") == "pinch_universe"
                and ft_12b.get("ringCount") == 3
                and ft_12b.get("polyhedraCount") == 2
                and ft_12b.get("starCount") == 24
                and ft_12b.get("pinchMidErr", 99) <= 0.001
                and 0.24 <= ft_12b.get("pinchGapMeters", 0) <= 0.33
                and ft_12b_toast_hidden is True
                and ft_12c and ft_12c.get("phase") == "palm_constellation"
                and ft_12c.get("landmarkIds") == expected_lm_ids
                and ft_12c.get("allLandmarksInViewport") is True
                and ft_12c.get("minCenterSepPx", 0) >= 100
                and ft_12c_toast_hidden is True
                and ft_12d and ft_12d.get("phase") == "silhouette"
                and ft_12d.get("echoVisible") is True
                and ft_12d.get("echoUniqueSegs") == 11
                and ft_12d.get("constellationVisible") is False
                and ft_12d.get("universeVisible") is False
                and ft_12d.get("trailsVisible") is False
                and ft_12d_toast_hidden is True
                and ft_orig_max_diff <= 0.001
                and ft_xray_max_diff <= 0.001
                and ft_wave_orig_diff <= 0.0001
                and ft_wave_xray_diff <= 0.0001
                and ft_enh_restore_diff <= 0.001
                and ft_done and ft_done.get("phase") == "idle"
                and ft_done.get("completedCount") == 1
                and ft_done.get("ownedGeoCount") == 0
                and ft_done.get("ownedMatCount") == 0
                and ft_done.get("ownedTexCount") == 0
                and ft_done.get("rootPresent") is False
                and ft_dock_started == "awakening"
                and ft_dock_cancelled and ft_dock_cancelled.get("phase") == "idle"
                and all(ft_mid_cancels.values())
                and chimes_after == chimes_before
                and ft_stress and ft_stress.get("ownedGeoCount") == 0
                and ft_stress.get("ownedMatCount") == 0
                and ft_stress.get("ownedTexCount") == 0
                and ft_mem_stress_after["geometries"] == ft_mem_stress_base["geometries"]
                and ft_mem_stress_after["textures"] == ft_mem_stress_base["textures"]
            )

            # 13. 1996 Slab World (slabs.wrl, David R. Nadeau — diffuse/emissive/transparency regression!)
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('slabs', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'slabs'")
            wait_frames(page, 10)
            page.screenshot(path=str(OUT_DIR / "13_slab_world_1996.png"))
            print("Captured 13_slab_world_1996.png")

            # 13b-13d. SPRINT 39 + SPRINT 40 CARRYOVER: 1996 SLAB WORLD — "THE SEVEN WAYS LIGHT REMEMBERS" (0 cr!)
            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(true)")
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('original', false)")
            sl_orig_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSlabLightMemory()")
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('enhanced', true)")
            sl_split_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSlabLightMemory()")
            page.evaluate("() => { window.__ZIPPIELAND__.setEdition('enhanced', false); window.__ZIPPIELAND__.setTimeLens(true); }")
            sl_tl_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSlabLightMemory()")
            page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(true); }")
            sl_xray_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSlabLightMemory()")
            page.evaluate("() => window.__ZIPPIELAND__.setXRay(false)")

            slabs_vr_right = page.evaluate("() => document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999")

            # Deterministic carryover run: monotonic 0.39/0.40/0.41 + exact 7 contact errors + beam base Y!
            import math as _math
            page.keyboard.press("g")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.39)")
            sl_u39 = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()?.drawU")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.01)")
            sl_40 = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.01)")
            sl_u41 = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()?.drawU")

            expected_slab_order = ['slab_white','slab_red','slab_green','slab_blue','slab_yellow','slab_cyan','slab_magenta']
            def _pt_dist(a, b):
                return _math.sqrt(sum((a[i] - b[i]) ** 2 for i in range(3)))

            contact_errs = {}
            contact_errs["slab_white"] = round(_pt_dist(sl_40["sparkPos"], sl_40["contactPositions"]["slab_white"]), 5)
            prev_t = 0.41
            sl_green = None
            sl_cyan_st = None
            sl_magenta_st = None
            for idx, sid in enumerate(expected_slab_order[1:], start=1):
                target_t = 0.4 + idx * 0.8
                page.evaluate(f"() => window.__ZIPPIELAND__.stepSim({target_t - prev_t:.6f})")
                prev_t = target_t
                st = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
                contact_errs[sid] = round(_pt_dist(st["sparkPos"], st["contactPositions"][sid]), 5)
                if sid == "slab_cyan":
                    sl_cyan_st = st
                elif sid == "slab_magenta":
                    sl_magenta_st = st
            page.evaluate(f"() => window.__ZIPPIELAND__.stepSim({2.6 - 5.2:.6f})")  # no-op clamp (0)
            page.evaluate("() => window.__ZIPPIELAND__.cancelSlabLightMemory()")

            # Main visual capture run from t=0 -> 13b (2.6s), 13c (6.9s), beam checks (7.45/7.60/7.80), 13d (8.0s)!
            page.keyboard.press("g")
            page.evaluate("() => { for (let i = 0; i < 26; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            sl_green = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "13b_slabs_green_transmission.png"))
            print("Captured 13b_slabs_green_transmission.png")

            # Continue to t=6.9s -> 13c (all 7 arrived & gathering to prism — ZERO white ribbon/spark!)
            page.evaluate("() => { for (let i = 0; i < 43; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            sl_gather = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "13c_slabs_seven_gathering.png"))
            print("Captured 13c_slabs_seven_gathering.png")

            # Base-anchored beam Y checks at 7.45, 7.60, 7.80s
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.55)")
            sl_b745 = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.15)")
            sl_b760 = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.20)")
            sl_b780 = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")

            # Continue to t=8.0s -> 13d HERO SHOT (pure white unity shaft!)
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.20)")
            sl_unity = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "13d_slabs_white_unity.png"))
            print("Captured 13d_slabs_white_unity.png")

            # Finish past 9.6s -> clean idle disposal
            page.evaluate("() => { for (let i = 0; i < 20; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            sl_done = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")

            # Mid-flight 'g' cancel + 10-cycle stress rebuild + Headlight toggle check
            page.keyboard.press("g")
            page.evaluate("() => { for (let i = 0; i < 12; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            sl_mid_phase = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()?.phase")
            page.keyboard.press("g")
            sl_cancelled = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
            page.evaluate("""() => {
                for (let c = 0; c < 10; c++) {
                    window.__ZIPPIELAND__.triggerSlabLightMemory();
                    window.__ZIPPIELAND__.cancelSlabLightMemory();
                }
            }""")
            sl_stress = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
            sl_hl_off = page.evaluate("() => { window.__ZIPPIELAND__.setSlabsHeadlight(false); return window.__ZIPPIELAND__.getSlabLightMemoryState()?.headlightOn; }")
            sl_hl_on = page.evaluate("() => { window.__ZIPPIELAND__.setSlabsHeadlight(true); return window.__ZIPPIELAND__.getSlabLightMemoryState()?.headlightOn; }")
            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(false)")

            beam_base_errs = [
                round(abs(s["beamBaseY"] - s["prismY"]), 5)
                for s in (sl_b745, sl_b760, sl_b780)
            ] + [
                round(abs(s["haloBaseY"] - s["prismY"]), 5)
                for s in (sl_b745, sl_b760, sl_b780)
            ]
            assertions["slab_carryover_state"] = {
                "drawU_39_40_41": [sl_u39, sl_40.get("drawU"), sl_u41],
                "contact_errs": contact_errs,
                "cyan_arrived_len": len(sl_cyan_st["arrivedIds"]) if sl_cyan_st else 0,
                "cyan_shadow_active": sl_cyan_st["reactions"]["slab_cyan"]["shadow"] if sl_cyan_st else False,
                "magenta_arrived_len": len(sl_magenta_st["arrivedIds"]) if sl_magenta_st else 0,
                "magenta_emissive_active": sl_magenta_st["reactions"]["slab_magenta"]["emissive"] if sl_magenta_st else False,
                "gather_ribbon_core_op": sl_gather.get("ribbonCoreOpacity"),
                "gather_ribbon_halo_op": sl_gather.get("ribbonHaloOpacity"),
                "gather_spark_op": sl_gather.get("sparkOpacity"),
                "beam_base_errs": beam_base_errs,
            }
            assertions["slab_carryover_proven"] = bool(
                sl_u39 < sl_40["drawU"] < sl_u41
                and all(err <= 0.01 for err in contact_errs.values())
                and sl_cyan_st and sl_cyan_st["arrivedIds"][-1] == "slab_cyan" and len(sl_cyan_st["arrivedIds"]) == 6
                and sl_cyan_st["reactions"]["slab_cyan"]["shadow"] is True
                and sl_magenta_st and sl_magenta_st["arrivedIds"][-1] == "slab_magenta" and len(sl_magenta_st["arrivedIds"]) == 7
                and sl_magenta_st["reactions"]["slab_magenta"]["emissive"] is True
                and sl_gather.get("ribbonCoreOpacity") == 0
                and sl_gather.get("ribbonHaloOpacity") == 0
                and sl_gather.get("sparkOpacity") == 0
                and all(r["filamentOpacity"] > 0 and r["filamentDrawCount"] > 0 for r in sl_gather["reactions"].values())
                and all(err <= 0.001 for err in beam_base_errs)
            )
            assertions["slab_light_memory_state"] = {
                "orig_rejected": sl_orig_rejected,
                "split_rejected": sl_split_rejected,
                "tl_rejected": sl_tl_rejected,
                "xray_rejected": sl_xray_rejected,
                "green": sl_green,
                "gather": sl_gather,
                "unity": sl_unity,
                "done": sl_done,
                "mid_phase": sl_mid_phase,
                "cancelled": sl_cancelled,
                "stress_10": sl_stress,
                "hl_off": sl_hl_off,
                "hl_on": sl_hl_on,
                "slabs_vr_right_px": slabs_vr_right,
            }
            assertions["slab_light_memory_proven"] = bool(
                sl_orig_rejected is False
                and sl_split_rejected is False
                and sl_tl_rejected is False
                and sl_xray_rejected is False
                and sl_green and sl_green.get("phase") == "sweep" and 'slab_green' in sl_green.get("arrivedIds", [])
                and sl_gather and sl_gather.get("phase") == "gather" and sl_gather.get("arrivedIds") == expected_slab_order
                and sl_unity and sl_unity.get("phase") == "unity"
                and sl_unity.get("arrivedIds") == expected_slab_order
                and sl_unity.get("uniqueArrivals") == 7
                and sl_unity.get("emissiveReactionCount") == 3
                and sl_unity.get("transparentReactionCount") == 3
                and sl_unity.get("returnFilamentCount") == 7
                and sl_unity.get("unityVisible") is True
                and sl_unity.get("headlightOn") is True
                and sl_unity.get("origUntouched") is True
                and sl_done and sl_done.get("phase") == "idle"
                and sl_done.get("memoriesCompleted", 0) >= 1
                and sl_done.get("geometryCount") == 0
                and sl_done.get("textureCount") == 0
                and sl_mid_phase == "sweep"
                and sl_cancelled and sl_cancelled.get("phase") == "idle"
                and sl_cancelled.get("geometryCount") == 0
                and sl_stress and sl_stress.get("geometryCount") == 0
                and sl_stress.get("textureCount") == 0
                and sl_stress.get("origUntouched") is True
                and sl_hl_off is False
                and sl_hl_on is True
                and slabs_vr_right <= 1438
            )

            # 14. 1997 Fairy-tale Castle (castle.wrl, David R. Nadeau — golden hour!)
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('castle', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'castle'")
            wait_frames(page, 10)
            print("Verified existing archival baseline 14_castle_1997.png (write path removed)")

            # 14b-14d. SPRINT 41: 1997 FAIRY-TALE CASTLE — "THE KINGDOM DRAWS ITSELF" (0 cr, zero AI meshes!)
            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(true)")
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('original', false)")
            cd_orig_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerCastleDraw()")
            cd_orig_gvis = page.evaluate("() => window.__ZIPPIELAND__.getCastleDrawState()?.groundVisible")
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('enhanced', true)")
            cd_split_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerCastleDraw()")
            cd_split_dock = page.evaluate("""() => {
                const dock = document.getElementById('hud-dock');
                return { vrRight: document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999, scrollW: dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
            }""")
            page.evaluate("() => { window.__ZIPPIELAND__.setEdition('enhanced', false); window.__ZIPPIELAND__.setTimeLens(true); }")
            cd_tl_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerCastleDraw()")
            page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(true); }")
            cd_xray_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerCastleDraw()")
            page.evaluate("() => window.__ZIPPIELAND__.setXRay(false)")

            cd_enh_dock = page.evaluate("""() => {
                const dock = document.getElementById('hud-dock');
                return { vrRight: document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999, scrollW: dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
            }""")
            # Test dock width across all 4 sky labels!
            cd_sky_docks_ok = True
            for m_idx in (1, 2, 3, 0):
                page.evaluate(f"() => window.__ZIPPIELAND__.setCastleMood({m_idx})")
                d_m = page.evaluate("""() => {
                    const dock = document.getElementById('hud-dock');
                    return { vrRight: document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999, scrollW: dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
                }""")
                if not (d_m["vrRight"] <= 1438 and d_m["scrollW"] == d_m["clientW"]):
                    cd_sky_docks_ok = False

            cd_iso_before = page.evaluate("() => window.__ZIPPIELAND__.getCastleIsolationSnapshot()")
            cd_st_before = page.evaluate("() => window.__ZIPPIELAND__.getCastleDrawState()")
            cd_fresh_gvis = cd_st_before.get("groundAlpha", 1) == 0

            # Real DOM 'g' start -> 14b (2.10s survey) -> masonry (4.60s) -> 14c (8.10s coronation) -> 14d (11.85s kingdom) -> golden_hour (13.40s) -> idle (14.55s)
            page.keyboard.press("g")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(2.10)")
            cd_14b = page.evaluate("() => window.__ZIPPIELAND__.getCastleDrawState()")
            cd_14b_toast_hidden = page.evaluate("() => document.getElementById('toast-banner')?.classList?.contains('hidden') ?? true")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "14b_castle_survey_blueprint.png"))
            print("Captured 14b_castle_survey_blueprint.png")

            page.evaluate("() => window.__ZIPPIELAND__.stepSim(2.50)")
            cd_masonry = page.evaluate("() => window.__ZIPPIELAND__.getCastleDrawState()")

            page.evaluate("() => window.__ZIPPIELAND__.stepSim(3.50)")
            cd_14c = page.evaluate("() => window.__ZIPPIELAND__.getCastleDrawState()")
            cd_14c_toast_hidden = page.evaluate("() => document.getElementById('toast-banner')?.classList?.contains('hidden') ?? true")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "14c_castle_coronation_spirals.png"))
            print("Captured 14c_castle_coronation_spirals.png")

            page.evaluate("() => window.__ZIPPIELAND__.stepSim(3.75)")
            cd_14d = page.evaluate("() => window.__ZIPPIELAND__.getCastleDrawState()")
            cd_14d_toast_hidden = page.evaluate("() => document.getElementById('toast-banner')?.classList?.contains('hidden') ?? true")
            cd_iso_mid = page.evaluate("() => window.__ZIPPIELAND__.getCastleIsolationSnapshot()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "14d_castle_kingdom_alive.png"))
            print("Captured 14d_castle_kingdom_alive.png")

            page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.55)")
            cd_gh = page.evaluate("() => window.__ZIPPIELAND__.getCastleDrawState()")

            page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.15)")
            cd_done = page.evaluate("() => window.__ZIPPIELAND__.getCastleDrawState()")
            cd_iso_after = page.evaluate("() => window.__ZIPPIELAND__.getCastleIsolationSnapshot()")

            # Dock button start & cancel + incompatible-mode interruptions
            page.click('#btn-castle-draw')
            cd_dock_phase = page.evaluate("() => window.__ZIPPIELAND__.getCastleDrawState()?.phase")
            page.click('#btn-castle-draw')
            cd_dock_cancelled = page.evaluate("() => window.__ZIPPIELAND__.getCastleDrawState()?.phase")
            cd_interrupts = {}
            for lbl, js in [
                ("orig", "window.__ZIPPIELAND__.setEdition('original', false)"),
                ("split", "window.__ZIPPIELAND__.setEdition('enhanced', true)"),
                ("timelens", "window.__ZIPPIELAND__.setTimeLens(true)"),
                ("xray", "window.__ZIPPIELAND__.setXRay(true)"),
            ]:
                page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(false); window.__ZIPPIELAND__.setEdition('enhanced', false); window.__ZIPPIELAND__.triggerCastleDraw(); window.__ZIPPIELAND__.stepSim(2.2); }")
                page.evaluate(f"() => {{ {js}; }}")
                st_i = page.evaluate("() => window.__ZIPPIELAND__.getCastleDrawState()")
                cd_interrupts[lbl] = bool(st_i and st_i.get("phase") == "idle" and st_i.get("rootPresent") is False and st_i.get("groundVisible") is False)
            page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(false); window.__ZIPPIELAND__.setEdition('enhanced', false); }")

            # 10-cycle alternating completion/cancel stress test WITH intermediate rendered frames!
            wait_frames(page, 2)
            cd_mem_base = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
            page.evaluate("""async () => {
                const z = window.__ZIPPIELAND__;
                for (let c = 0; c < 10; c++) {
                    z.triggerCastleDraw();
                    if (c % 2 === 0) {
                        z.stepSim(2.10); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                        z.stepSim(6.00); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                        z.stepSim(3.75); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                        z.stepSim(2.70);
                    } else {
                        z.stepSim(4.60); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                        z.cancelCastleDraw();
                    }
                    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                }
            }""")
            wait_frames(page, 2)
            cd_stress = page.evaluate("() => window.__ZIPPIELAND__.getCastleDrawState()")
            cd_mem_after = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(false)")

            cd_cam_drift = max(abs(cd_14d["camPos"][i] - cd_st_before["camPos"][i]) for i in range(3))
            cd_tgt_drift = max(abs(cd_14d["camTarget"][i] - cd_st_before["camTarget"][i]) for i in range(3))
            cd_iso_ok = bool(cd_iso_before == cd_iso_mid == cd_iso_after)

            assertions["castle_draws_state"] = {
                "orig_rej": cd_orig_rej,
                "orig_gvis": cd_orig_gvis,
                "split_rej": cd_split_rej,
                "tl_rej": cd_tl_rej,
                "xray_rej": cd_xray_rej,
                "enh_dock": cd_enh_dock,
                "split_dock": cd_split_dock,
                "sky_docks_ok": cd_sky_docks_ok,
                "fresh_gvis_zero": cd_fresh_gvis,
                "p14b": cd_14b,
                "p14b_toast_hidden": cd_14b_toast_hidden,
                "masonry": cd_masonry,
                "p14c": cd_14c,
                "p14c_toast_hidden": cd_14c_toast_hidden,
                "p14d": cd_14d,
                "p14d_toast_hidden": cd_14d_toast_hidden,
                "gh": cd_gh,
                "done": cd_done,
                "dock_phase": cd_dock_phase,
                "dock_cancelled": cd_dock_cancelled,
                "interrupts": cd_interrupts,
                "iso_ok": cd_iso_ok,
                "cam_drift": round(cd_cam_drift, 5),
                "tgt_drift": round(cd_tgt_drift, 5),
                "mem_base": cd_mem_base,
                "mem_after": cd_mem_after,
                "stress_10": cd_stress,
            }
            assertions["castle_draws_proven"] = bool(
                cd_orig_rej is False and cd_orig_gvis is False
                and cd_split_rej is False and cd_tl_rej is False and cd_xray_rej is False
                and cd_enh_dock["vrRight"] <= 1438 and cd_enh_dock["scrollW"] == cd_enh_dock["clientW"]
                and cd_split_dock["vrRight"] <= 1438 and cd_split_dock["scrollW"] == cd_split_dock["clientW"]
                and cd_sky_docks_ok is True
                and cd_fresh_gvis is True
                and cd_14b and cd_14b.get("phase") == "survey"
                and cd_14b.get("meshCount") == 34 and cd_14b.get("cylinderCount") == 13
                and cd_14b.get("roofCount") == 11 and cd_14b.get("supportCount") == 7 and cd_14b.get("boxCount") == 3
                and cd_14b.get("foundationCount") == 4 and cd_14b.get("compassRadius") == 84 and cd_14b.get("compassTicks") == 72
                and cd_14b_toast_hidden is True
                and cd_masonry and cd_masonry.get("phase") == "masonry" and cd_masonry.get("masonryCourses") == 140 and cd_masonry.get("gatehouseCourses") == 4
                and cd_14c and cd_14c.get("phase") == "coronation" and cd_14c.get("spiralPairs") == 11 and cd_14c.get("ignitedRoofs") == 9
                and cd_14c_toast_hidden is True
                and cd_14d and cd_14d.get("phase") == "kingdom" and cd_14d.get("ignitedRoofs") == 11
                and cd_14d.get("pennantCount") == 11 and cd_14d.get("windowCount", 0) >= 73 and cd_14d.get("bridgeCrosspieces") == 12
                and abs(cd_14d.get("bridgeLen", 0) - 72.0) <= 0.001
                and abs(cd_14d.get("bridgeEndZ", 0) - (-72.60)) <= 0.001
                and cd_14d.get("moodIdx") == 0
                and cd_14d_toast_hidden is True
                and cd_gh and cd_gh.get("phase") == "golden_hour"
                and cd_done and cd_done.get("phase") == "idle" and cd_done.get("completedCount") == 1
                and cd_done.get("rootPresent") is False and cd_done.get("ownedGeoCount") == 0 and cd_done.get("ownedMatCount") == 0 and cd_done.get("ownedTexCount") == 0
                and cd_done.get("groundVisible") is True and cd_done.get("groundAlpha") == 1.0
                and cd_dock_phase == "survey" and cd_dock_cancelled == "idle"
                and all(cd_interrupts.values())
                and cd_iso_ok is True and cd_cam_drift <= 0.001 and cd_tgt_drift <= 0.001
                and cd_stress and cd_stress.get("ownedGeoCount") == 0 and cd_stress.get("ownedMatCount") == 0 and cd_stress.get("ownedTexCount") == 0
                and cd_mem_after["geometries"] == cd_mem_base["geometries"] and cd_mem_after["textures"] == cd_mem_base["textures"]
            )

            # 15. 1997 Temple of the Orb (temple.wrl — Resonance Ritual + Orb Keeper stamp!)
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('temple', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'temple'")
            ritual = page.evaluate("() => window.__ZIPPIELAND__.chargeTempleRitual(1.5)")
            page.evaluate("() => { window.__ZIPPIELAND__.stepSim(4.2); }")
            wait_frames(page, 10)
            orb_state = page.evaluate("() => window.__ZIPPIELAND__.getTempleOrbState()")
            assertions["temple_orb_state"] = orb_state
            assertions["temple_orb_active"] = bool(orb_state and orb_state["scale"] > 2.5 and orb_state["lightIntensity"] > 0.5)
            assertions["orb_keeper_stamped"] = bool(ritual and ritual["stamped"] and ritual["orbActive"])
            orig_rings_em = page.evaluate("() => window.__ZIPPIELAND__.getTempleOrigRingEmissives()")
            assertions["temple_orig_ring_emissives"] = orig_rings_em
            assertions["temple_orig_rings_emissive"] = bool(len(orig_rings_em) == 4 and all(e[2] > 0.5 for e in orig_rings_em))
            cl_rim_active_count = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()?.rimVisibleCount ?? 0")
            print("Verified existing archival baseline 15_temple_orb_1997.png (write path removed)")

            # 15b. THE TEMPLE REMEMBERS — return-visit recognition (column ripple, eye alignment, heartbeat!)
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('temple', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'temple' && window.__ZIPPIELAND__.getTempleWelcomeState()?.knowsVisitor === true")
            page.evaluate("() => { for (let i = 0; i < 23; i++) window.__ZIPPIELAND__.stepSim(0.095); }")
            wait_frames(page, 6)
            tw = page.evaluate("() => window.__ZIPPIELAND__.getTempleWelcomeState()")
            cl_welcome_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
            cl_rim_during_welcome = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()?.rimVisibleCount ?? 99")
            assertions["temple_welcome_state"] = tw
            assertions["temple_welcome_proven"] = bool(
                tw
                and tw.get("knowsVisitor") is True
                and tw.get("fired") is True
                and tw.get("active") is True
                and tw.get("eyeAlignment", 0) > 0.9
                and tw.get("orbScale", 0) > 2.6
                and tw.get("columnsLit", 0) >= 4
                and tw.get("bannerOpacity", 0) > 0.85
            )
            assertions["temple_welcome_orig_untouched"] = bool(tw and tw.get("origOrbScale", 99) < 0.05)
            print("Verified existing archival baseline 15b_temple_remembers.png (write path removed)")
            page.evaluate("() => { for (let i = 0; i < 40; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            tw_end = page.evaluate("() => window.__ZIPPIELAND__.getTempleWelcomeState()")
            assertions["temple_welcome_end_state"] = tw_end
            assertions["temple_welcome_settled"] = bool(
                tw_end and tw_end.get("fired") is True and tw_end.get("active") is False and tw_end.get("bannerOpacity", 1) == 0
            )

            # 15c-15e. SPRINT 42: 1997 TEMPLE OF THE ORB — "THE CATHEDRAL OF LIGHT" (0 cr, zero AI meshes!)
            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(true)")
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('original', false)")
            cl_orig_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('enhanced', true)")
            cl_split_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
            cl_dock_split = page.evaluate("""() => {
                const dock = document.getElementById('hud-dock');
                return { vrRight: document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999, scrollW: dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
            }""")
            page.evaluate("() => { window.__ZIPPIELAND__.setEdition('enhanced', false); window.__ZIPPIELAND__.setTimeLens(true); }")
            cl_tl_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
            page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(true); }")
            cl_xray_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
            page.evaluate("() => window.__ZIPPIELAND__.setXRay(false)")
            cl_dock_enh = page.evaluate("""() => {
                const dock = document.getElementById('hud-dock');
                return { vrRight: document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999, scrollW: dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
            }""")

            cl_chimes_before = page.evaluate("() => window.__ZIPPIELAND__.getChimeStarts()")
            wait_frames(page, 2)
            cl_mem_base = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")

            # Real DOM 'g' start -> invocation (0.90s) -> 15c resonance (3.20s) -> procession (6.90s) -> 15d vault (9.20s) -> 15e benediction (10.60s) -> idle (12.10s)
            page.keyboard.press("g")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.90)")
            cl_inv = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")

            page.evaluate("() => window.__ZIPPIELAND__.stepSim(2.30)")
            cl_15c = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
            cl_15c_toast_hidden = page.evaluate("() => document.getElementById('toast-banner')?.classList?.contains('hidden') ?? true")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "15c_temple_resonance_waves.png"))
            print("Captured 15c_temple_resonance_waves.png")

            page.evaluate("() => window.__ZIPPIELAND__.stepSim(3.70)")
            cl_proc = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")

            # Switch to Gothic Vaults upward shot (vp 2) for 15d MONEY SHOT at 9.20s!
            page.click('[data-vp-index="2"]')
            page.wait_for_timeout(200)
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(2.30)")
            cl_15d = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
            cl_15d_toast_hidden = page.evaluate("() => document.getElementById('toast-banner')?.classList?.contains('hidden') ?? true")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "15d_temple_vault_tracery.png"))
            print("Captured 15d_temple_vault_tracery.png")

            # Return to Nave & Orb (vp 0) for 15e Benediction at 10.60s!
            page.click('[data-vp-index="0"]')
            page.wait_for_timeout(200)
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.40)")
            cl_15e = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
            cl_15e_toast_hidden = page.evaluate("() => document.getElementById('toast-banner')?.classList?.contains('hidden') ?? true")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "15e_temple_benediction.png"))
            print("Captured 15e_temple_benediction.png")

            # Finish cleanly at 12.10s!
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.50)")
            cl_done = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
            cl_chimes_after = page.evaluate("() => window.__ZIPPIELAND__.getChimeStarts()")

            # Real dock button start/cancel + mode interruptions + authentic Orb priority
            page.click('#btn-temple-light')
            cl_btn_phase = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()?.phase")
            page.click('#btn-temple-light')
            cl_btn_cancel = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()?.phase")
            cl_interrupts = {}
            for lbl, js in [
                ("orig", "window.__ZIPPIELAND__.setEdition('original', false)"),
                ("split", "window.__ZIPPIELAND__.setEdition('enhanced', true)"),
                ("timelens", "window.__ZIPPIELAND__.setTimeLens(true)"),
                ("xray", "window.__ZIPPIELAND__.setXRay(true)"),
            ]:
                page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(false); window.__ZIPPIELAND__.setEdition('enhanced', false); window.__ZIPPIELAND__.triggerCathedralLight(); window.__ZIPPIELAND__.stepSim(1.5); }")
                page.evaluate(f"() => {{ {js}; }}")
                si = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
                cl_interrupts[lbl] = bool(si and si.get("phase") == "idle" and si.get("rootPresent") is False)
            page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(false); window.__ZIPPIELAND__.setEdition('enhanced', false); }")

            # Authentic Orb priority interrupts Cathedral!
            page.evaluate("() => { window.__ZIPPIELAND__.triggerCathedralLight(); window.__ZIPPIELAND__.stepSim(1.5); window.__ZIPPIELAND__.triggerTempleOrb(); }")
            cl_orb_prio = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
            # Wait out orb or re-enter clean temple for 10-cycle rendered stress test
            page.evaluate("async () => { await window.__ZIPPIELAND__.enterExhibit('temple', { edition: 'enhanced', viewpoint: 0 }); window.__ZIPPIELAND__.stepSim(6.5); }")
            wait_frames(page, 2)
            cl_mem_stress_base = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
            page.evaluate("""async () => {
                const z = window.__ZIPPIELAND__;
                for (let c = 0; c < 10; c++) {
                    z.triggerCathedralLight();
                    if (c % 2 === 0) {
                        z.stepSim(6.5); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                        z.stepSim(2.7); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                        z.stepSim(2.9);
                    } else {
                        z.stepSim(5.5); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                        z.cancelCathedralLight();
                    }
                    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                }
            }""")
            wait_frames(page, 2)
            cl_stress = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
            cl_mem_stress_after = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(false)")

            expected_radii = [3.02, 2.30, 1.58, 0.86]
            cl_radii_ok = bool(cl_15c and len(cl_15c.get("waveRadii", [])) == 4 and all(abs(cl_15c["waveRadii"][i] - expected_radii[i]) <= 0.015 for i in range(4)))
            assertions["cathedral_light_state"] = {
                "rim_active_count": cl_rim_active_count,
                "rim_during_welcome": cl_rim_during_welcome,
                "welcome_rej": cl_welcome_rej,
                "orig_rej": cl_orig_rej,
                "split_rej": cl_split_rej,
                "tl_rej": cl_tl_rej,
                "xray_rej": cl_xray_rej,
                "dock_enh": cl_dock_enh,
                "dock_split": cl_dock_split,
                "inv": cl_inv,
                "p15c": cl_15c,
                "p15c_toast_hidden": cl_15c_toast_hidden,
                "radii_ok": cl_radii_ok,
                "proc": cl_proc,
                "p15d": cl_15d,
                "p15d_toast_hidden": cl_15d_toast_hidden,
                "p15e": cl_15e,
                "p15e_toast_hidden": cl_15e_toast_hidden,
                "done": cl_done,
                "chimes_delta": cl_chimes_after - cl_chimes_before,
                "btn_phase": cl_btn_phase,
                "btn_cancel": cl_btn_cancel,
                "interrupts": cl_interrupts,
                "orb_prio": cl_orb_prio,
                "mem_base": cl_mem_stress_base,
                "mem_after": cl_mem_stress_after,
                "stress_10": cl_stress,
            }
            assertions["cathedral_light_proven"] = bool(
                cl_rim_active_count == 4 and cl_rim_during_welcome == 0 and cl_welcome_rej is False
                and cl_orig_rej is False and cl_split_rej is False and cl_tl_rej is False and cl_xray_rej is False
                and cl_dock_enh["vrRight"] <= 1438 and cl_dock_enh["scrollW"] == cl_dock_enh["clientW"]
                and cl_dock_split["vrRight"] <= 1438 and cl_dock_split["scrollW"] == cl_dock_split["clientW"]
                and cl_inv and cl_inv.get("phase") == "invocation" and cl_inv.get("sparkVisible") is True and cl_inv.get("floorHaloVisible") is True
                and cl_15c and cl_15c.get("meshCount") == 108 and cl_15c.get("columnCount") == 12 and cl_15c.get("rowCounts") == [2,4,4,2]
                and cl_15c.get("ribCount") == 20 and cl_15c.get("diagCount") == 20 and cl_15c.get("ringCount") == 4
                and cl_15c.get("maxAnchorErr", 99) <= 0.001
                and cl_radii_ok is True and cl_15c_toast_hidden is True
                and cl_proc and cl_proc.get("completedColumns") == 12
                and cl_15d and cl_15d.get("phase") == "vault" and cl_15d.get("completedRibs") == 20 and cl_15d.get("completedDiags") == 20 and cl_15d.get("litApexes") == 5
                and cl_15d_toast_hidden is True
                and cl_15e and cl_15e.get("phase") == "benediction" and cl_15e.get("moteCount") == 192 and cl_15e.get("motesVisible") is True
                and cl_15e_toast_hidden is True
                and cl_done and cl_done.get("phase") == "idle" and cl_done.get("completedCount") == 1 and cl_done.get("rootPresent") is False
                and cl_done.get("ownedGeos") == 0 and cl_done.get("ownedMats") == 0 and cl_done.get("ownedTexs") == 0
                and cl_done.get("duplicateDisposals") == 0
                and cl_chimes_after == cl_chimes_before
                and cl_btn_phase == "invocation" and cl_btn_cancel == "idle"
                and all(cl_interrupts.values())
                and cl_orb_prio and cl_orb_prio.get("phase") == "idle" and cl_orb_prio.get("orbActive") is True
                and cl_stress and cl_stress.get("ownedGeos") == 0 and cl_stress.get("ownedMats") == 0 and cl_stress.get("ownedTexs") == 0
                and cl_stress.get("duplicateDisposals") == 0
                and cl_mem_stress_after["geometries"] == cl_mem_stress_base["geometries"]
                and cl_mem_stress_after["textures"] == cl_mem_stress_base["textures"]
            )

            # Carryover B (Astra #42/#42b + #43 Carryover 3): Explicit Temple Ritual interruption & pending-welcome regressions
            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(true)")
            tr_pre_trig = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.5)")
            tr_before = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
            tr_partial = page.evaluate("() => window.__ZIPPIELAND__.chargeTempleRitual(0.2)")
            tr_after_partial = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
            tr_btn_disabled_partial = page.evaluate("() => Boolean(document.getElementById('btn-temple-light')?.disabled)")
            tr_rej_partial = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
            tr_full = page.evaluate("() => window.__ZIPPIELAND__.chargeTempleRitual(1.5)")
            tr_after_full = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")

            # Pending welcome (orb_keeper already stamped): manual clock BEFORE enterExhibit('temple')
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('temple', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'temple' && window.__ZIPPIELAND__.getTempleWelcomeState()?.knowsVisitor === true")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.10)")
            tw_pend = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
            tw_pend_btn_dis = page.evaluate("() => Boolean(document.getElementById('btn-temple-light')?.disabled)")
            tw_pend_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.35)")
            tw_act = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
            tw_act_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(6.50)")
            tw_rec_state = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
            tw_rec_ok = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
            page.evaluate("() => { window.__ZIPPIELAND__.cancelCathedralLight(); window.__ZIPPIELAND__.setQaManualClock(false); }")

            assertions["temple_regression_state"] = {
                "tr_pre_trig": tr_pre_trig,
                "tr_before": tr_before,
                "tr_partial": tr_partial,
                "tr_after_partial": tr_after_partial,
                "tr_btn_disabled_partial": tr_btn_disabled_partial,
                "tr_rej_partial": tr_rej_partial,
                "tr_full": tr_full,
                "tr_after_full": tr_after_full,
                "tw_pend": tw_pend,
                "tw_pend_btn_dis": tw_pend_btn_dis,
                "tw_pend_rej": tw_pend_rej,
                "tw_act": tw_act,
                "tw_act_rej": tw_act_rej,
                "tw_rec_state": tw_rec_state,
                "tw_rec_ok": tw_rec_ok,
            }
            assertions["temple_regression_proven"] = bool(
                tr_pre_trig is True
                and tr_before and tr_before.get("phase") == "resonance" and tr_before.get("rootPresent") is True
                and tr_partial and tr_partial.get("charge", 0) > 0
                and tr_after_partial and tr_after_partial.get("phase") == "idle" and tr_after_partial.get("rootPresent") is False
                and tr_after_partial.get("duplicateDisposals") == 0
                and tr_btn_disabled_partial is True and tr_rej_partial is False
                and tr_full and tr_full.get("orbActive") is True
                and tr_after_full and tr_after_full.get("phase") == "idle" and tr_after_full.get("duplicateDisposals") == 0
                and tw_pend and tw_pend.get("welcomePending") is True and tw_pend_btn_dis is True and tw_pend_rej is False
                and tw_act and tw_act.get("welcomeActive") is True and tw_act_rej is False
                and tw_rec_state and tw_rec_state.get("welcomeActive") is False and tw_rec_state.get("welcomePending") is False
                and tw_rec_state.get("duplicateDisposals") == 0
                and tw_rec_ok is True
            )

            # 16. 1997 The Stairway (stairwy.wrl — 2nd Festival Hub, Stairway of Secrets Six Seals!)
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('stairway', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'stairway'")
            page.evaluate("() => { window.__ZIPPIELAND__.setDiscoveredWorlds(['temple','ogre_gallery','castle','monolith','slabs','figures']); window.__ZIPPIELAND__.stepSim(3.5); }")
            wait_frames(page, 10)
            st_anchor_ids_before = page.evaluate("() => fetch('/exhibits/stairway/scene/scene.json').then(r => r.json()).then(d => d.anchors.map(a => a.targetExhibitId))")
            st_anchors = len(st_anchor_ids_before)
            st_seals = page.evaluate("() => window.__ZIPPIELAND__.getStairwaySealCount()")
            assertions["stairway_anchors_count"] = st_anchors
            assertions["stairway_seal_info"] = st_seals
            assertions["stairway_seals_lit"] = st_seals["lit"]
            assertions["stairway_aurora_active"] = bool(st_seals["lit"] == 6 and st_seals["celebration"] > 0.5)
            page.screenshot(path=str(OUT_DIR / "16_stairway_hub_1997.png"))
            print("Captured 16_stairway_hub_1997.png")

            # 16b-16d. SPRINT 38: 1997 STAIRWAY — "THE SIX DOORS REMEMBER" (6 routes, 42 unique treads, 57 prints, 24 stamp slots!)
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('original', false)")
            sm_orig_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerStairwayMemory()")
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('enhanced', true)")
            sm_split_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerStairwayMemory()")
            page.evaluate("() => { window.__ZIPPIELAND__.setEdition('enhanced', false); window.__ZIPPIELAND__.setTimeLens(true); }")
            sm_tl_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerStairwayMemory()")
            page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(true); }")
            sm_xray_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerStairwayMemory()")
            page.evaluate("() => window.__ZIPPIELAND__.setXRay(false)")

            orig_stamps = page.evaluate("() => window.__ZIPPIELAND__.getEarnedStamps()")
            stairway_vr_right = page.evaluate("() => document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999")

            # 16b: Sky Panorama at t=1.8s showing branching colored footprint trails!
            page.click('[data-vp-index="3"]')
            page.wait_for_timeout(250)
            page.evaluate("() => window.__ZIPPIELAND__.setEarnedStamps(['whale_whisperer','orb_keeper','time_traveler','midnight_maestro'])")
            page.keyboard.press("g")
            page.evaluate("() => { for (let i = 0; i < 18; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            sm_trails = page.evaluate("() => window.__ZIPPIELAND__.getStairwayMemoryState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "16b_stairway_trails.png"))
            print("Captured 16b_stairway_trails.png")
            page.keyboard.press("g")  # cancel cleanly

            # 16c: Grand Stair Vista at t=3.8s with ZERO earned stamps -> 24 silver silhouette slots!
            page.click('[data-vp-index="0"]')
            page.wait_for_timeout(250)
            page.evaluate("() => window.__ZIPPIELAND__.setEarnedStamps([])")
            page.keyboard.press("g")
            page.evaluate("() => { for (let i = 0; i < 38; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            sm_silver = page.evaluate("() => window.__ZIPPIELAND__.getStairwayMemoryState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "16c_stairway_silver_constellations.png"))
            print("Captured 16c_stairway_silver_constellations.png")
            page.keyboard.press("g")  # cancel cleanly

            # 16d HERO SHOT: Grand Stair Vista at t=5.0s (peak harmony b=1.0) with 4 earned stamps & 6 Seals!
            page.evaluate("() => window.__ZIPPIELAND__.setEarnedStamps(['whale_whisperer','orb_keeper','time_traveler','midnight_maestro'])")
            page.keyboard.press("g")
            page.evaluate("() => { for (let i = 0; i < 50; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            sm_harmony = page.evaluate("() => window.__ZIPPIELAND__.getStairwayMemoryState()")
            wait_frames(page, 1)
            page.screenshot(path=str(OUT_DIR / "16d_stairway_six_doors_harmony.png"))
            print("Captured 16d_stairway_six_doors_harmony.png")

            # Finish through fading -> idle clean disposal
            page.evaluate("() => { for (let i = 0; i < 45; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            sm_done = page.evaluate("() => window.__ZIPPIELAND__.getStairwayMemoryState()")

            # 10-cycle stress rebuild + restore original stamps
            page.evaluate("""() => {
                for (let c = 0; c < 10; c++) {
                    window.__ZIPPIELAND__.triggerStairwayMemory();
                    window.__ZIPPIELAND__.cancelStairwayMemory();
                }
            }""")
            sm_stress = page.evaluate("() => window.__ZIPPIELAND__.getStairwayMemoryState()")
            page.evaluate("(ids) => window.__ZIPPIELAND__.setEarnedStamps(ids)", orig_stamps)
            st_anchor_ids_after = page.evaluate("() => fetch('/exhibits/stairway/scene/scene.json').then(r => r.json()).then(d => d.anchors.map(a => a.targetExhibitId))")
            st_anchors_after = len(st_anchor_ids_after)
            expected_stairway_anchors = ['temple','ogre_gallery','castle','monolith','slabs','figures']

            assertions["stairway_memory_state"] = {
                "orig_rejected": sm_orig_rejected,
                "split_rejected": sm_split_rejected,
                "tl_rejected": sm_tl_rejected,
                "xray_rejected": sm_xray_rejected,
                "trails": sm_trails,
                "silver": sm_silver,
                "harmony": sm_harmony,
                "done": sm_done,
                "stress_10": sm_stress,
                "anchor_ids_before": st_anchor_ids_before,
                "anchor_ids_after": st_anchor_ids_after,
                "anchors_after": st_anchors_after,
                "stairway_vr_right_px": stairway_vr_right,
            }
            assertions["stairway_memory_proven"] = bool(
                sm_orig_rejected is False
                and sm_split_rejected is False
                and sm_tl_rejected is False
                and sm_xray_rejected is False
                and sm_trails and sm_trails.get("phase") == "tracing"
                and sm_silver and sm_silver.get("earnedSlotCount") == 0 and sm_silver.get("silverSlotCount") == 24
                and sm_harmony and sm_harmony.get("phase") == "harmony"
                and sm_harmony.get("routeCount") == 6
                and sm_harmony.get("uniqueTreadCount") == 42
                and sm_harmony.get("impressionCount") == 57
                and sm_harmony.get("glyphSlotCount") == 24
                and sm_harmony.get("earnedSlotCount") == 24
                and sm_harmony.get("doorOutlineCount") == 6
                and sm_harmony.get("breathValue", 0) > 0.90
                and sm_harmony.get("origUntouched") is True
                and sm_done and sm_done.get("phase") == "idle"
                and sm_done.get("memoriesCompleted", 0) >= 1
                and sm_done.get("geometryCount") == 0
                and sm_done.get("textureCount") == 0
                and sm_stress and sm_stress.get("geometryCount") == 0
                and sm_stress.get("textureCount") == 0
                and sm_stress.get("origUntouched") is True
                and st_anchor_ids_before == expected_stairway_anchors
                and st_anchor_ids_after == expected_stairway_anchors
                and st_anchors_after == 6
                and stairway_vr_right <= 1438
            )

            # 17. 1997 The Squish Machine (single-hit gate + stale judgement clear + ball-accurate shadows!)
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('squisher', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'squisher'")
            page.evaluate("() => { window.__ZIPPIELAND__.stepSim(1.0); }")
            boing1 = page.evaluate("() => window.__ZIPPIELAND__.attemptSquishBoing({ suppressFreeze: true })")
            boing2 = page.evaluate("() => window.__ZIPPIELAND__.attemptSquishBoing({ suppressFreeze: true })")
            sq_state = page.evaluate("() => window.__ZIPPIELAND__.getSquisherState()")
            sq_orig_em = page.evaluate("() => window.__ZIPPIELAND__.getSquisherOrigEmissives()")
            assertions["squisher_boing_pair"] = [boing1["hit"] if boing1 else None, boing2["hit"] if boing2 else None]
            assertions["squisher_single_hit_gate"] = bool(boing1 and boing2 and boing1["hit"] == "perfect" and boing2["hit"] == "locked" and sq_state["score"] == 100)
            assertions["squisher_orig_emissive_zero"] = bool(len(sq_orig_em) > 0 and all(e[0] == 0 and e[1] == 0 and e[2] == 0 for e in sq_orig_em))
            # Verify stale judgement clears cleanly on next cycle
            page.evaluate("() => { window.__ZIPPIELAND__.stepSim(1.1); }")
            sq_next = page.evaluate("() => window.__ZIPPIELAND__.getSquisherState()")
            assertions["squisher_judgement_cleared"] = bool(sq_next and sq_next["lastJudgement"] is None)
            # Re-enter cleanly for crisp screenshot with single PERFECT SQUISH! (no conflicting duplicate toast!)
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('squisher', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'squisher'")
            page.evaluate("() => { window.__ZIPPIELAND__.stepSim(1.0); window.__ZIPPIELAND__.attemptSquishBoing({ suppressFreeze: true }); }")
            wait_frames(page, 6)
            sq_shot_state = page.evaluate("() => window.__ZIPPIELAND__.getSquisherState()")
            assertions["squisher_state"] = sq_shot_state
            assertions["squisher_compressed"] = bool(sq_shot_state and sq_shot_state["squishScale"][0] < 0.85)
            assertions["passport_count"] = page.evaluate("() => window.__ZIPPIELAND__.getPassportCount()")
            page.screenshot(path=str(OUT_DIR / "17_squisher_1997.png"))
            print("Captured 17_squisher_1997.png")

            # 17b-17d. SPRINT 37: 1997 SQUISHER — "THE MOMENT BEFORE IMPACT" (37-slice Marey chronophotograph!)
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('original', false)")
            sf_orig_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSquisherFreeze({ manual: true })")
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('enhanced', true)")
            sf_split_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSquisherFreeze({ manual: true })")
            page.evaluate("() => { window.__ZIPPIELAND__.setEdition('enhanced', false); window.__ZIPPIELAND__.setTimeLens(true); }")
            sf_tl_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSquisherFreeze({ manual: true })")
            page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(true); }")
            sf_xray_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSquisherFreeze({ manual: true })")
            page.evaluate("() => window.__ZIPPIELAND__.setXRay(false)")

            # Clean auto trigger on Perfect Boing! (and verify locked second Boing does not restart!)
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('squisher', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'squisher'")
            page.evaluate("() => { window.__ZIPPIELAND__.stepSim(1.0); }")
            sf_p1 = page.evaluate("() => window.__ZIPPIELAND__.attemptSquishBoing()")
            sf_p2 = page.evaluate("() => window.__ZIPPIELAND__.attemptSquishBoing()")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.35)")
            sf_unfold = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
            squisher_vr_right = page.evaluate("() => document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999")
            wait_frames(page, 1)
            page.screenshot(path=str(OUT_DIR / "17b_squisher_unfolding.png"))
            print("Captured 17b_squisher_unfolding.png")

            # 17c hero shot: select Pendulum Angle via dock button so active highlight follows camera! (Astra #37 polish)
            page.click('[data-vp-index="1"]')
            page.wait_for_timeout(250)
            page.evaluate("() => { window.__ZIPPIELAND__.stepSim(1.2); }")
            sf_susp = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
            sf_susp_orig_em = page.evaluate("() => window.__ZIPPIELAND__.getSquisherOrigEmissives()")
            assertions["squisher_orig_emissive_zero_during_suspension"] = bool(
                len(sf_susp_orig_em) > 0 and all(e[0] == 0 and e[1] == 0 and e[2] == 0 for e in sf_susp_orig_em)
            )
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "17c_squisher_marey_37.png"))
            print("Captured 17c_squisher_marey_37.png")

            # 17d mid-collapse from Squish Front via dock button right before targetImpactTime!
            page.click('[data-vp-index="0"]')
            page.wait_for_timeout(250)
            page.evaluate("""() => {
                for (let k = 0; k < 40; k++) {
                    const cur = window.__ZIPPIELAND__.getSquisherFreezeState();
                    if (cur.phase === 'collapsing') break;
                    window.__ZIPPIELAND__.stepSim(0.1);
                }
                window.__ZIPPIELAND__.stepSim(0.15);
            }""")
            sf_collapse = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
            wait_frames(page, 1)
            page.screenshot(path=str(OUT_DIR / "17d_squisher_collapse.png"))
            print("Captured 17d_squisher_collapse.png")

            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.45)")
            sf_done = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")

            # Non-perfect Boings produce NO freeze; manual G bypasses scoring & cancels silently!
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('squisher', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'squisher'")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.65)")
            sf_good = page.evaluate("() => window.__ZIPPIELAND__.attemptSquishBoing()")
            sf_after_good = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.55)")
            sf_miss = page.evaluate("() => window.__ZIPPIELAND__.attemptSquishBoing()")
            sf_after_miss = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
            sq_before_manual = page.evaluate("() => window.__ZIPPIELAND__.getSquisherState()")
            page.keyboard.press("g")
            sf_manual_on = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
            sq_after_manual = page.evaluate("() => window.__ZIPPIELAND__.getSquisherState()")
            page.keyboard.press("g")
            sf_manual_cancel = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
            page.evaluate("""() => {
                for (let c = 0; c < 10; c++) {
                    window.__ZIPPIELAND__.triggerSquisherFreeze({ manual: true });
                    window.__ZIPPIELAND__.cancelSquisherFreeze();
                }
            }""")
            sf_stress = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")

            manual_score_unchanged = bool(
                sq_before_manual and sq_after_manual
                and sq_before_manual["score"] == sq_after_manual["score"]
                and sq_before_manual["combo"] == sq_after_manual["combo"]
                and sq_before_manual["lastScoredCycle"] == sq_after_manual["lastScoredCycle"]
            )

            assertions["squisher_freeze_state"] = {
                "orig_rejected": sf_orig_rejected,
                "split_rejected": sf_split_rejected,
                "tl_rejected": sf_tl_rejected,
                "xray_rejected": sf_xray_rejected,
                "pair": [sf_p1["hit"] if sf_p1 else None, sf_p2["hit"] if sf_p2 else None],
                "unfold": sf_unfold,
                "suspended": sf_susp,
                "collapse": sf_collapse,
                "done": sf_done,
                "good_hit": sf_good["hit"] if sf_good else None,
                "miss_hit": sf_miss["hit"] if sf_miss else None,
                "manual_score_unchanged": manual_score_unchanged,
                "manual_on_phase": sf_manual_on["phase"] if sf_manual_on else None,
                "manual_cancel": sf_manual_cancel,
                "stress_10": sf_stress,
                "squisher_vr_right_px": squisher_vr_right,
            }
            assertions["squisher_freeze_proven"] = bool(
                sf_orig_rejected is False
                and sf_split_rejected is False
                and sf_tl_rejected is False
                and sf_xray_rejected is False
                and sf_p1 and sf_p1["hit"] == "perfect"
                and sf_p2 and sf_p2["hit"] == "locked"
                and sf_unfold and sf_unfold.get("phase") == "unfolding"
                and sf_susp and sf_susp.get("phase") == "suspended"
                and sf_susp.get("echoCount") == 37
                and sf_susp.get("uniqueTargetCount") == 37
                and sf_susp.get("leftCount") == 14
                and sf_susp.get("rightCount") == 14
                and sf_susp.get("centerCount") == 9
                and sf_susp.get("allEchoesInFrustum") is True
                and sf_susp.get("minProjectedSepPx", 0) > 4.0
                and sf_susp.get("origUntouched") is True
                and assertions.get("squisher_orig_emissive_zero_during_suspension") is True
                and sf_collapse and sf_collapse.get("phase") == "collapsing"
                and sf_done and sf_done.get("phase") == "idle"
                and sf_done.get("freezesCompleted", 0) >= 1
                and sf_done.get("chimeFiredCount", 0) == 1
                and (sf_done.get("lastConvergencePhaseError") is not None and sf_done.get("lastConvergencePhaseError") <= 0.08)
                and sf_done.get("geometryCount") == 0
                and sf_good and sf_good["hit"] == "good" and sf_after_good and sf_after_good.get("phase") == "idle"
                and sf_miss and sf_miss["hit"] == "miss" and sf_after_miss and sf_after_miss.get("phase") == "idle"
                and manual_score_unchanged
                and sf_manual_on and sf_manual_on.get("phase") == "unfolding"
                and sf_manual_cancel and sf_manual_cancel.get("phase") == "idle"
                and sf_manual_cancel.get("chimeFiredCount") == sf_done.get("chimeFiredCount")
                and sf_manual_cancel.get("geometryCount") == 0
                and sf_stress and sf_stress.get("geometryCount") == 0 and sf_stress.get("origUntouched") is True
                and squisher_vr_right <= 1438
            )

            # 18. Signature Interaction: 1992/1995 Time Lens + Museum-Wide Sky Parity!
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('scuba', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'scuba'")
            page.evaluate("() => { window.__ZIPPIELAND__.stepSim(0.6); window.__ZIPPIELAND__.setTimeLens(true, 0.44, 0.48, 0.25); }")
            wait_frames(page, 8)
            assertions["time_lens_captured"] = True
            tl_path = OUT_DIR / "18_time_lens_scuba.png"
            page.screenshot(path=str(tl_path))
            print("Captured 18_time_lens_scuba.png")
            # Sample sky pixel inside the lens across SCUBA, Castle, and Squisher
            try:
                from PIL import Image
                import io
                im = Image.open(tl_path).convert("RGB")
                px_tl = im.getpixel((int(1440 * 0.44), int(900 * 0.36)))
                orig_im = Image.open(OUT_DIR / "02_scuba_original.png").convert("RGB")
                px_orig = orig_im.getpixel((int(1440 * 0.44), int(900 * 0.36)))
                assertions["time_lens_sky_rgb"] = list(px_tl)
                assertions["orig_sky_rgb"] = list(px_orig)
                assertions["time_lens_sky_parity"] = all(abs(px_tl[i] - px_orig[i]) <= 2 for i in range(3))

                # Museum-wide parity check: Castle (#162d5e -> [22,45,94]) & Squisher (#000000 -> [0,0,0])
                page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('castle', { edition: 'enhanced', viewpoint: 0 })")
                page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'castle'")
                page.evaluate("() => window.__ZIPPIELAND__.setTimeLens(true, 0.20, 0.72, 0.16)")
                wait_frames(page, 6)
                c_bytes = page.screenshot()
                c_px = Image.open(io.BytesIO(c_bytes)).convert("RGB").getpixel((int(1440 * 0.20), int(900 * 0.28)))
                assertions["castle_tl_sky_rgb"] = list(c_px)
                assertions["castle_tl_sky_parity"] = all(abs(c_px[i] - [22, 45, 94][i]) <= 2 for i in range(3))

                page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('squisher', { edition: 'enhanced', viewpoint: 0 })")
                page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'squisher'")
                page.evaluate("() => window.__ZIPPIELAND__.setTimeLens(true, 0.20, 0.72, 0.16)")
                wait_frames(page, 6)
                sq_bytes = page.screenshot()
                sq_px = Image.open(io.BytesIO(sq_bytes)).convert("RGB").getpixel((int(1440 * 0.20), int(900 * 0.28)))
                assertions["squisher_tl_sky_rgb"] = list(sq_px)
                assertions["squisher_tl_sky_parity"] = all(abs(sq_px[i] - 0) <= 2 for i in range(3))
            except Exception as exc:
                assertions["time_lens_sky_parity"] = False
                assertions["time_lens_sky_error"] = str(exc)

            # Test SCUBA Whale Whisperer central 3s cooldown across ALL inputs + valid 3-call sequence!
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('scuba', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'scuba'")
            ww_r1 = page.evaluate("() => window.__ZIPPIELAND__.triggerWhaleWhisperCall()")
            ww_r2 = page.evaluate("() => window.__ZIPPIELAND__.triggerWhaleWhisperCall()")
            ww_r3 = page.evaluate("() => window.__ZIPPIELAND__.triggerWhaleWhisperCall()")
            assertions["whale_rapid_results"] = [ww_r1["accepted"], ww_r2["accepted"], ww_r3["accepted"]]
            assertions["whale_cooldown_enforced"] = bool(
                ww_r1["accepted"] is True and ww_r2["accepted"] is False and ww_r3["accepted"] is False and ww_r3["callsAnswered"] == 1
            )
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(3.2)")
            ww_c2 = page.evaluate("() => window.__ZIPPIELAND__.triggerWhaleWhisperCall()")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(3.2)")
            ww_c3 = page.evaluate("() => window.__ZIPPIELAND__.triggerWhaleWhisperCall()")
            assertions["whale_whisperer_stamped"] = bool(ww_c2["accepted"] and ww_c3["accepted"] and ww_c3["stamped"] and ww_c3["callsAnswered"] == 3)

            # 03b. THE WHALE THAT KNOWS YOU — return visit reciprocal encounter (Time Lens OFF!)
            page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.enterExhibit('scuba', { edition: 'enhanced', viewpoint: 0 }); }")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'scuba' && window.__ZIPPIELAND__.getWhaleWelcomeState()?.knowsVisitor === true")
            page.evaluate("() => { for (let i = 0; i < 16; i++) window.__ZIPPIELAND__.stepSim(0.09); }")
            wait_frames(page, 8)
            ww_wel = page.evaluate("() => window.__ZIPPIELAND__.getWhaleWelcomeState()")
            assertions["whale_welcome_state"] = ww_wel
            assertions["whale_welcome_proven"] = bool(
                ww_wel and ww_wel.get("knowsVisitor") is True and ww_wel.get("fired") is True and ww_wel.get("active") is True and ww_wel.get("bannerOpacity", 0) > 0.7
            )
            page.screenshot(path=str(OUT_DIR / "03b_scuba_whale_remembers.png"))
            print("Captured 03b_scuba_whale_remembers.png")

            # 03c. THE WHALE'S LOOKING GLASS — iridescent 1995 bubble window drifting to live Whale! (Sprint 32!)
            page.evaluate("() => { window.__ZIPPIELAND__.setEdition('original', false); }")
            lg_orig_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerWhaleLookingGlass()")
            page.evaluate("() => { window.__ZIPPIELAND__.setEdition('enhanced', false); }")
            # Frame camera cleanly toward the live swimming Whale
            page.evaluate("""() => {
              const s = window.__ZIPPIELAND__.getScubaMotionSample();
              if (s && s.whalePos) {
                const [wx, wy, wz] = s.whalePos;
                window.__ZIPPIELAND__.setCamera([wx + 12, wy + 5, wz + 54], [wx, wy, wz]);
              }
            }""")
            page.keyboard.press("g")
            lg_blow = page.evaluate("() => window.__ZIPPIELAND__.getWhaleLookingGlassState()")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.6)")
            lg_drift = page.evaluate("() => window.__ZIPPIELAND__.getWhaleLookingGlassState()")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(3.0)")
            # Re-aim cleanly at a dramatic 3/4 side profile of the live Whale during peering!
            page.evaluate("""() => {
              const s = window.__ZIPPIELAND__.getScubaMotionSample();
              if (s && s.whalePos) {
                const [wx, wy, wz] = s.whalePos;
                window.__ZIPPIELAND__.setCamera([wx + 56, wy + 12, wz + 36], [wx, wy + 1.5, wz]);
                window.__ZIPPIELAND__.stepSim(0.05);
              }
            }""")
            lg_peer = page.evaluate("() => window.__ZIPPIELAND__.getWhaleLookingGlassState()")
            scuba_vr_right = page.evaluate("() => document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999")
            wait_frames(page, 8)
            page.screenshot(path=str(OUT_DIR / "03c_scuba_looking_glass.png"))
            print("Captured 03c_scuba_looking_glass.png")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(2.5)")
            lg_ret = page.evaluate("() => window.__ZIPPIELAND__.getWhaleLookingGlassState()")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(3.0)")
            lg_done = page.evaluate("() => window.__ZIPPIELAND__.getWhaleLookingGlassState()")
            # Verify mutual exclusion with Time Lens
            page.keyboard.press("g")
            page.evaluate("() => window.__ZIPPIELAND__.setTimeLens(true)")
            lg_cancelled_by_tl = page.evaluate("() => window.__ZIPPIELAND__.getWhaleLookingGlassState()")
            page.evaluate("() => window.__ZIPPIELAND__.setTimeLens(false)")
            assertions["whale_looking_glass_state"] = {
                "orig_rejected": lg_orig_rejected,
                "blow": lg_blow,
                "drift": lg_drift,
                "peer": lg_peer,
                "returning": lg_ret,
                "done": lg_done,
                "cancelled_by_tl": lg_cancelled_by_tl,
                "scuba_vr_right_px": scuba_vr_right,
            }
            assertions["scuba_dock_fits_1440"] = bool(scuba_vr_right <= 1438)
            assertions["whale_looking_glass_proven"] = bool(
                lg_orig_rejected is False
                and lg_blow and lg_blow.get("phase") == "blowing" and lg_blow.get("visible") is True
                and lg_drift and lg_drift.get("phase") == "drifting"
                and lg_peer and lg_peer.get("phase") == "peering" and lg_peer.get("visible") is True
                and lg_peer.get("screenRadius", 0) > 0.08
                and lg_peer.get("whaleDistanceM", 999) < 18
                and lg_peer.get("bannerOpacity", 0) > 0.7
                and lg_peer.get("origUntouched") is True
                and lg_ret and lg_ret.get("phase") == "returning"
                and lg_done and lg_done.get("phase") == "idle"
                and lg_done.get("encountersCompleted", 0) >= 1
                and lg_done.get("visible") is False
                and lg_done.get("bannerOpacity", 1) == 0
                and lg_cancelled_by_tl and lg_cancelled_by_tl.get("phase") == "idle"
            )

            # 19. Castle "Paint the Sunset" — True Electric Aurora Night Sky w/ Warm Doorway Glow!
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('castle', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'castle'")
            page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setCastleMood(2); window.__ZIPPIELAND__.stepSim(1.0); }")
            wait_frames(page, 8)
            assertions["castle_aurora_captured"] = True
            print("Verified existing archival baseline 19_castle_aurora_night.png (write path removed)")

            # 20. THE MUSEUM IN THE GAP — Complete Triptych + "The Breath Between"!
            page.evaluate("() => window.__ZIPPIELAND__.enterGapChamber()")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().mode === 'gap'")
            page.wait_for_timeout(1400)
            wait_frames(page, 12)
            gap_status = page.evaluate("() => window.__ZIPPIELAND__.getGapCommissionStatus()")
            gap_arch = page.evaluate("() => window.__ZIPPIELAND__.getGapArchitectureStatus()")
            assertions["gap_chamber_active"] = True
            assertions["gap_commission_status"] = gap_status
            assertions["gap_architecture_status"] = gap_arch
            assertions["gap_architecture_loaded"] = bool(
                gap_arch and gap_arch.get("arch") and gap_arch.get("oculus") and gap_arch.get("plinth")
            )
            assertions["gap_crown_commissioned"] = bool(gap_status and gap_status.get("crown") is True)
            assertions["gap_triptych_commissioned"] = bool(
                gap_status and gap_status.get("crown") and gap_status.get("hand") and gap_status.get("eye")
            )
            assertions["gap_wing2_commissioned"] = bool(
                gap_status
                and gap_status.get("leviathan")
                and gap_status.get("first_body")
                and gap_status.get("sunday_machine")
                and gap_status.get("heartbeat")
            )
            br1 = page.evaluate("() => window.__ZIPPIELAND__.triggerGapBreath('crown')")
            br2 = page.evaluate("() => window.__ZIPPIELAND__.triggerGapBreath('hand')")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.5)")
            wait_frames(page, 8)
            breath_state = page.evaluate("() => window.__ZIPPIELAND__.getGapBreathState()")
            assertions["gap_breath_pair"] = [br1, br2]
            assertions["gap_breath_state"] = breath_state
            assertions["gap_breath_enforced"] = bool(
                br1 is True and br2 is False and breath_state and breath_state.get("active") is True and breath_state["intensities"]["crown"] > 0.1
            )
            page.screenshot(path=str(OUT_DIR / "20_museum_in_the_gap.png"))
            print("Captured 20_museum_in_the_gap.png")

            # 20b. THE FIRST CROWN — Close-up (viewpoint 2 after Hand moved to 1)
            page.evaluate("() => window.__ZIPPIELAND__.setGapViewpoint(2)")
            wait_frames(page, 10)
            page.screenshot(path=str(OUT_DIR / "20b_first_crown_closeup.png"))
            print("Captured 20b_first_crown_closeup.png")

            # 20c. HAND ORACLE — Close-up (viewpoint 1)
            page.evaluate("() => window.__ZIPPIELAND__.setGapViewpoint(1)")
            wait_frames(page, 10)
            page.screenshot(path=str(OUT_DIR / "20c_hand_oracle_closeup.png"))
            print("Captured 20c_hand_oracle_closeup.png")

            # 20d. ORBITAL EYE — Close-up (viewpoint 3)
            page.evaluate("() => window.__ZIPPIELAND__.setGapViewpoint(3)")
            wait_frames(page, 10)
            page.screenshot(path=str(OUT_DIR / "20d_orbital_eye_closeup.png"))
            print("Captured 20d_orbital_eye_closeup.png")

            # 20h. SUSPENDED CELESTIAL OCULUS + 26-TRIANGLE MOON + RIBBED ARCHES (viewpoint 4)
            page.evaluate("() => window.__ZIPPIELAND__.setGapViewpoint(4)")
            wait_frames(page, 10)
            page.screenshot(path=str(OUT_DIR / "20h_gap_celestial_oculus.png"))
            print("Captured 20h_gap_celestial_oculus.png")

            # 20i. WING 2 — THE CATHEDRAL OF MOTION (viewpoint 5)
            page.evaluate("() => window.__ZIPPIELAND__.setGapViewpoint(5)")
            wait_frames(page, 10)
            page.screenshot(path=str(OUT_DIR / "20i_gap_wing2_cathedral_of_motion.png"))
            print("Captured 20i_gap_wing2_cathedral_of_motion.png")

            # 20j. WING 2 CLOSE-UP (Sunday Machine & First Body — viewpoint 6, reframed cleanly!)
            page.evaluate("() => window.__ZIPPIELAND__.setGapViewpoint(6)")
            wait_frames(page, 10)
            page.screenshot(path=str(OUT_DIR / "20j_gap_wing2_closeup.png"))
            print("Captured 20j_gap_wing2_closeup.png")

            # 20k/20l. WING 2 INTERACTIVE MOTION DEMOS (all 4 tested + mid-demo archival purity!)
            demo_metrics = {}
            for dk in ["leviathan", "sunday_machine"]:
                trig = page.evaluate(f"() => window.__ZIPPIELAND__.triggerGapWing2Demo('{dk}', {{ focusCamera: false }})")
                page.evaluate("() => { for (let i = 0; i < 12; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
                st = page.evaluate("() => window.__ZIPPIELAND__.getGapWing2DemoState()")
                demo_metrics[dk] = {"accepted": bool(trig and trig.get("accepted")), "active": bool(st and st.get("active")), "metric": st.get("demoMetric") if st else 0}

            # Heartbeat (squisher.wrl) at exact peak squish (t = 1.0 s) — capture 20l!
            hb_trig = page.evaluate("() => window.__ZIPPIELAND__.triggerGapWing2Demo('heartbeat', { focusCamera: true })")
            page.evaluate("() => { for (let i = 0; i < 10; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            hb_st = page.evaluate("() => window.__ZIPPIELAND__.getGapWing2DemoState()")
            hb_em_zero = bool(
                hb_st and all(max(abs(c) for c in em) == 0 for em in (hb_st.get("squisheeEmissives") or [[0, 0, 0]]))
            )
            demo_metrics["heartbeat"] = {"accepted": bool(hb_trig and hb_trig.get("accepted")), "active": bool(hb_st and hb_st.get("active")), "metric": hb_st.get("demoMetric") if hb_st else 0, "emissiveZero": hb_em_zero}
            wait_frames(page, 8)
            page.screenshot(path=str(OUT_DIR / "20l_gap_wing2_heartbeat_demo.png"))
            print("Captured 20l_gap_wing2_heartbeat_demo.png")

            # First Body (METALMAN.FIG) mid-stride & salute wave — capture 20k!
            fb_trig = page.evaluate("() => window.__ZIPPIELAND__.triggerGapWing2Demo('first_body', { focusCamera: true })")
            page.evaluate("() => { for (let i = 0; i < 9; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            fb_st = page.evaluate("() => window.__ZIPPIELAND__.getGapWing2DemoState()")
            # Verify instant archival comparison mid-demo without stopping simulation!
            page.evaluate("() => window.__ZIPPIELAND__.setGapHousingVisible(false, true)")
            mid_demo_housing = page.evaluate("() => window.__ZIPPIELAND__.getGapHousingState()")
            mid_demo_state = page.evaluate("() => window.__ZIPPIELAND__.getGapWing2DemoState()")
            page.evaluate("() => window.__ZIPPIELAND__.setGapHousingVisible(true, true)")
            wait_frames(page, 8)
            page.screenshot(path=str(OUT_DIR / "20k_gap_wing2_motion_demo.png"))
            print("Captured 20k_gap_wing2_motion_demo.png")
            demo_metrics["first_body"] = {
                "accepted": bool(fb_trig and fb_trig.get("accepted")),
                "active": bool(fb_st and fb_st.get("active")),
                "metric": fb_st.get("demoMetric") if fb_st else 0,
                "midDemoArchivalAlpha": mid_demo_housing.get("alpha") if mid_demo_housing else None,
                "stillRunningMidFade": bool(mid_demo_state and mid_demo_state.get("active")),
            }
            assertions["gap_wing2_demo_metrics"] = demo_metrics

            # 7.8s continuous-gaze regression test (Astra #22 blocker fix!):
            # Wait for first_body demo to finish cleanly while camera stays locked on first_body
            before_gaze = page.evaluate("() => window.__ZIPPIELAND__.getGapWing2DemoState()")
            page.evaluate("() => { for (let i = 0; i < 65; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            after_finish = page.evaluate("() => window.__ZIPPIELAND__.getGapWing2DemoState()")
            # Look away briefly (viewpoint 0) so gaze latch clears, then gaze straight at first_body for 8.5s
            page.evaluate("() => window.__ZIPPIELAND__.setGapViewpoint(0)")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.2)")
            page.evaluate("() => window.__ZIPPIELAND__.setCamera([-0.88, 2.34, 14.15], [-2.2, 2.25, 19.2])")
            pre_count = (page.evaluate("() => window.__ZIPPIELAND__.getGapWing2DemoState()") or {}).get("triggerCount", 0)
            # Step 2.0s -> should trigger ONCE and be active around elapsed ~0.5s
            page.evaluate("() => { for (let i = 0; i < 20; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            gaze_mid = page.evaluate("() => window.__ZIPPIELAND__.getGapWing2DemoState()")
            # Step 6.5s MORE (8.5s total continuous gaze!) -> MUST complete (active=False) and NOT retrigger!
            page.evaluate("() => { for (let i = 0; i < 65; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            gaze_end = page.evaluate("() => window.__ZIPPIELAND__.getGapWing2DemoState()")
            assertions["gap_wing2_gaze_regression"] = {
                "beforeActive": bool(before_gaze and before_gaze.get("active")),
                "afterFinishActive": bool(after_finish and after_finish.get("active")),
                "preCount": pre_count,
                "midActive": bool(gaze_mid and gaze_mid.get("active")),
                "midCount": gaze_mid.get("triggerCount") if gaze_mid else None,
                "endActive": bool(gaze_end and gaze_end.get("active")),
                "endCount": gaze_end.get("triggerCount") if gaze_end else None,
                "latchedKey": gaze_end.get("gazeLatchedKey") if gaze_end else None,
            }
            assertions["gap_wing2_gaze_no_restart"] = bool(
                after_finish and gaze_mid and gaze_end
                and after_finish.get("active") is False
                and gaze_mid.get("active") is True
                and gaze_mid.get("triggerCount") == pre_count + 1
                and gaze_end.get("active") is False
                and gaze_end.get("triggerCount") == pre_count + 1
                and gaze_end.get("gazeLatchedKey") == "first_body"
            )
            assertions["gap_wing2_demos_proven"] = bool(
                all(d["accepted"] and d["active"] and d["metric"] > 0.05 for d in demo_metrics.values())
                and hb_em_zero
                and demo_metrics["first_body"]["midDemoArchivalAlpha"] == 0
                and demo_metrics["first_body"]["stillRunningMidFade"]
                and assertions["gap_wing2_gaze_no_restart"]
            )

            # 20m / 20n. THE MIDNIGHT PERFORMANCE — 24s synchronized Wing 2 symphony (Sprint 23!)
            mp_trig = page.evaluate("() => window.__ZIPPIELAND__.triggerMidnightPerformance({ focusCamera: true })")
            # Act IV Full Cathedral Crescendo at t = 16.4s (dead-on 2.0s Heartbeat peak squish!)
            page.evaluate("() => { for (let i = 0; i < 164; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            mp_act4 = page.evaluate("() => window.__ZIPPIELAND__.getMidnightPerformanceState()")
            wait_frames(page, 6)
            page.screenshot(path=str(OUT_DIR / "20m_midnight_performance_crescendo.png"))
            print("Captured 20m_midnight_performance_crescendo.png")

            # Act V Dissolve into Archival Silence at t = 22.3s (chrome-free pure 1992-1997 relics!)
            page.evaluate("() => window.__ZIPPIELAND__.setPhotoMode(true, { chromeFree: true })")
            page.evaluate("() => { for (let i = 0; i < 59; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            mp_act5 = page.evaluate("() => window.__ZIPPIELAND__.getMidnightPerformanceState()")
            wait_frames(page, 6)
            page.screenshot(path=str(OUT_DIR / "20n_midnight_performance_finale.png"))
            print("Captured 20n_midnight_performance_finale.png")
            page.evaluate("() => window.__ZIPPIELAND__.setPhotoMode(false)")

            # Clean settlement at t >= 24.5s (all relics restored, sanctuary housings back at 1.0!)
            page.evaluate("() => { for (let i = 0; i < 30; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            mp_settled = page.evaluate("() => window.__ZIPPIELAND__.getMidnightPerformanceState()")
            mp_em_zero = bool(
                mp_act4 and all(max(abs(c) for c in em) == 0 for em in (mp_act4.get("squisheeEmissives") or [[0, 0, 0]]))
            )
            assertions["midnight_performance_state"] = {
                "accepted": bool(mp_trig and mp_trig.get("accepted")),
                "act4": mp_act4,
                "act5": mp_act5,
                "settled": mp_settled,
                "emissiveZero": mp_em_zero,
            }
            assertions["midnight_performance_proven"] = bool(
                mp_trig and mp_trig.get("accepted")
                and mp_act4 and mp_act4.get("active") is True and mp_act4.get("act") == 4
                and all(mp_act4.get("relicsActive", {}).values())
                and mp_act4.get("floorWaveAlpha", 0) > 0.05
                and mp_em_zero
                and mp_act5 and mp_act5.get("active") is True and mp_act5.get("act") == 5
                and mp_act5.get("housingAlpha") == 0
                and mp_act5.get("accentLightsMaxIntensity") == 0
                and mp_settled and mp_settled.get("active") is False
                and mp_settled.get("housingAlpha") == 1
            )

            # 20o / 20p. THE MIDNIGHT ENCORE — 8 s record + 8 s harmonized replay + MIDNIGHT MAESTRO stamp (Sprint 24!)
            vr_btn_right = page.evaluate("() => { const b = document.getElementById('btn-vr'); return b ? b.getBoundingClientRect().right : 9999; }")
            assertions["gap_dock_vr_right_px"] = vr_btn_right
            assertions["gap_dock_fits_1440"] = bool(vr_btn_right <= 1440)

            enc_trig = page.evaluate("() => window.__ZIPPIELAND__.triggerMidnightEncore({ focusCamera: true })")
            page.evaluate("() => { for (let i = 0; i < 5; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            # Prove real DOM keyboard input ('1' -> leviathan) works alongside programmatic notes
            page.keyboard.press("1")
            n1_state = page.evaluate("() => window.__ZIPPIELAND__.getMidnightEncoreState()")
            n1 = {"accepted": bool(n1_state and n1_state.get("noteCount") == 1 and n1_state["notes"][0]["key"] == "leviathan")}
            page.evaluate("() => { for (let i = 0; i < 13; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            n2 = page.evaluate("() => window.__ZIPPIELAND__.playEncoreNote(3)")
            page.evaluate("() => { for (let i = 0; i < 14; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            n3 = page.evaluate("() => window.__ZIPPIELAND__.playEncoreNote(2)")
            page.evaluate("() => { for (let i = 0; i < 12; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            n4 = page.evaluate("() => window.__ZIPPIELAND__.playEncoreNote(4)")
            page.evaluate("() => { for (let i = 0; i < 4; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            enc_rec = page.evaluate("() => window.__ZIPPIELAND__.getMidnightEncoreState()")
            wait_frames(page, 4)
            page.screenshot(path=str(OUT_DIR / "20o_midnight_encore_recording.png"))
            print("Captured 20o_midnight_encore_recording.png")

            # Finish recording -> enters replaying automatically, advance into mid-replay climax!
            page.evaluate("() => { for (let i = 0; i < 36; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            enc_rep_start = page.evaluate("() => window.__ZIPPIELAND__.getMidnightEncoreState()")
            page.evaluate("() => { for (let i = 0; i < 46; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            enc_rep_mid = page.evaluate("() => window.__ZIPPIELAND__.getMidnightEncoreState()")
            wait_frames(page, 4)
            page.screenshot(path=str(OUT_DIR / "20p_midnight_encore_maestro.png"))
            print("Captured 20p_midnight_encore_maestro.png")

            # Finish replay -> awards persistent MIDNIGHT MAESTRO stamp!
            page.evaluate("() => { for (let i = 0; i < 40; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            enc_done = page.evaluate("() => window.__ZIPPIELAND__.getMidnightEncoreState()")
            enc_stamps = page.evaluate("() => window.__ZIPPIELAND__.getEarnedStamps()")
            enc_em_zero = bool(
                enc_rep_mid and all(max(abs(c) for c in em) == 0 for em in (enc_rep_mid.get("squisheeEmissives") or [[0, 0, 0]]))
            )
            assertions["midnight_encore_state"] = {
                "notesAccepted": [bool(x and x.get("accepted")) for x in [n1, n2, n3, n4]],
                "recording": enc_rec,
                "replayStartMode": enc_rep_start.get("mode") if enc_rep_start else None,
                "replayMid": enc_rep_mid,
                "done": enc_done,
                "emissiveZero": enc_em_zero,
                "maestroStamped": "midnight_maestro" in (enc_stamps or []),
            }
            assertions["midnight_encore_proven"] = bool(
                enc_trig and enc_trig.get("accepted")
                and all(bool(x and x.get("accepted")) for x in [n1, n2, n3, n4])
                and enc_rec and enc_rec.get("noteCount") == 4 and enc_rec.get("mode") == "recording"
                and enc_rep_start and enc_rep_start.get("mode") == "replaying"
                and enc_rep_mid and enc_rep_mid.get("replayedNotes", 0) >= 3
                and enc_em_zero
                and enc_done and enc_done.get("mode") == "idle"
                and enc_done.get("replaysCompleted", 0) >= 1
                and enc_done.get("maestroAwarded") is True
                and "midnight_maestro" in (enc_stamps or [])
            )

            # 20e. ARCHIVAL REVELATION + CHROME-FREE PHOTO MODE (bare 1992-1997 artifacts suspended in darkness!)
            page.evaluate("() => { window.__ZIPPIELAND__.setGapViewpoint(0); window.__ZIPPIELAND__.setGapHousingVisible(false, false); window.__ZIPPIELAND__.setPhotoMode(true, { chromeFree: true }); }")
            page.evaluate("() => { for (let i = 0; i < 6; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            mid_fade = page.evaluate("() => window.__ZIPPIELAND__.getGapHousingState()")
            page.evaluate("() => { for (let i = 0; i < 6; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            end_fade = page.evaluate("() => window.__ZIPPIELAND__.getGapHousingState()")
            exit_btn_display = page.evaluate("() => { const el = document.getElementById('btn-exit-photo'); return el ? getComputedStyle(el).display : 'missing'; }")
            assertions["gap_housing_mid_alpha"] = mid_fade["alpha"] if mid_fade else None
            assertions["gap_housing_end_alpha"] = end_fade["alpha"] if end_fade else None
            assertions["gap_accent_lights_end_max"] = end_fade.get("accentLightsMaxIntensity") if end_fade else None
            assertions["gap_exit_btn_display_clean"] = exit_btn_display
            assertions["gap_archival_fade_proven"] = bool(
                mid_fade and end_fade and (0.05 < mid_fade["alpha"] < 0.95) and end_fade["alpha"] == 0
            )
            assertions["gap_archival_pure_chrome_free"] = bool(
                exit_btn_display == "none" and end_fade and end_fade.get("accentLightsMaxIntensity") == 0
            )
            wait_frames(page, 10)
            page.screenshot(path=str(OUT_DIR / "20e_gap_archival_revelation.png"))
            print("Captured 20e_gap_archival_revelation.png")
            page.evaluate("() => { window.__ZIPPIELAND__.setPhotoMode(false); window.__ZIPPIELAND__.setGapHousingVisible(true, true); }")

            # 20f. HIGH FIVE ACROSS TIME — proved via simulated WebXR controller proximity!
            page.evaluate("() => window.__ZIPPIELAND__.setGapViewpoint(0)")
            prox = page.evaluate("() => window.__ZIPPIELAND__.simulateGapControllerProximity(-5.1, 2.15, -1.85)")
            hf2 = page.evaluate("() => window.__ZIPPIELAND__.triggerGapHighFive()")
            hf1 = {"accepted": bool(prox and prox.get("hf") and prox["hf"].get("active")), "stamped": bool(prox and prox.get("stamped"))}
            page.evaluate("() => { for (let i = 0; i < 10; i++) window.__ZIPPIELAND__.stepSim(0.095); }")
            wait_frames(page, 6)
            hf_state = page.evaluate("() => window.__ZIPPIELAND__.getGapHighFiveState()")
            assertions["gap_high_five_pair"] = [hf1, hf2]
            assertions["gap_high_five_proximity_stamped"] = bool(prox and prox.get("stamped") is True)
            assertions["gap_high_five_state"] = hf_state
            assertions["gap_high_five_proven"] = bool(
                hf1 and hf2
                and hf1.get("accepted") is True
                and hf2.get("accepted") is False
                and hf1.get("stamped") is True
                and hf_state
                and hf_state.get("active") is True
                and hf_state.get("bannerOpacity", 0) > 0.7
                and hf_state.get("shockwaveRadius", 0) > 2.0
            )
            page.screenshot(path=str(OUT_DIR / "20f_high_five_across_time.png"))
            print("Captured 20f_high_five_across_time.png")

            # 20g. THE HAND THAT WAVES BACK — return visit recognition (already holds ★ ONE TOUCH!)
            page.evaluate("() => window.__ZIPPIELAND__.enterGapChamber()")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().mode === 'gap' && window.__ZIPPIELAND__.getGapWaveBackState()?.knowsVisitor === true")
            page.evaluate("() => { for (let i = 0; i < 16; i++) window.__ZIPPIELAND__.stepSim(0.08); }")
            wait_frames(page, 8)
            wb_state = page.evaluate("() => window.__ZIPPIELAND__.getGapWaveBackState()")
            assertions["gap_wave_back_state"] = wb_state
            assertions["gap_wave_back_proven"] = bool(
                wb_state
                and wb_state.get("knowsVisitor") is True
                and wb_state.get("fired") is True
                and wb_state.get("active") is True
                and wb_state.get("bannerOpacity", 0) > 0.7
            )
            page.screenshot(path=str(OUT_DIR / "20g_hand_waves_back.png"))
            print("Captured 20g_hand_waves_back.png")

            # Verify localStorage Discovery Passport & Stamps restore across reload + re-capture live Hub!
            page.goto(URL, wait_until="networkidle", timeout=30000)
            page.wait_for_function("() => Boolean(window.__ZIPPIELAND__)", timeout=20000)
            page.wait_for_function(
                "() => { const c = window.__ZIPPIELAND__.getHubCommissionState(); return Boolean(c && c.astrolabeLoaded && c.curatorLoaded); }",
                timeout=20000,
            )
            comm_state = page.evaluate("() => window.__ZIPPIELAND__.getHubCommissionState()")
            assertions["hub_commissions_state"] = comm_state
            assertions["hub_commissions_loaded"] = bool(
                comm_state and comm_state.get("astrolabeLoaded") and comm_state.get("curatorLoaded") and len(comm_state.get("curatorClips", [])) >= 3
            )
            wait_frames(page, 10)
            restored_count = page.evaluate("() => window.__ZIPPIELAND__.getPassportCount()")
            restored_stamps = page.evaluate("() => window.__ZIPPIELAND__.getEarnedStamps()")
            assertions["passport_restored_count"] = restored_count
            assertions["restored_stamps"] = restored_stamps
            assertions["passport_restored_ok"] = bool(
                restored_count >= 8
                and "whale_whisperer" in restored_stamps
                and "orb_keeper" in restored_stamps
                and "time_traveler" in restored_stamps
                and "midnight_maestro" in restored_stamps
            )
            page.screenshot(path=str(OUT_DIR / "01_hub.png"))
            print("Re-captured 01_hub.png (live Living Passport lit!)")

            # Verify MIDNIGHT MAESTRO homecoming triggers the Hub Curator's celebratory bow!
            maestro_hc = page.evaluate("() => window.__ZIPPIELAND__.triggerHubHomecoming('midnight_maestro')")
            maestro_comm = page.evaluate("() => window.__ZIPPIELAND__.getHubCommissionState()")
            assertions["hub_maestro_bow_proven"] = bool(
                maestro_hc is True and maestro_comm and maestro_comm.get("curatorAction") == "bow"
            )
            page.evaluate("() => window.__ZIPPIELAND__.cancelHubHomecoming()")

            # 01g. THE MAESTRO'S CONSTELLATION — persisted composition in Hub sky conducted by Curator! (Sprint 25!)
            mc_persisted = page.evaluate("() => window.__ZIPPIELAND__.getMaestroConstellationState()")
            mc_trig = page.evaluate("() => window.__ZIPPIELAND__.triggerMaestroReplay()")
            page.evaluate("() => { for (let i = 0; i < 46; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            mc_mid = page.evaluate("() => window.__ZIPPIELAND__.getMaestroConstellationState()")
            wait_frames(page, 6)
            page.screenshot(path=str(OUT_DIR / "01g_hub_maestro_constellation.png"))
            print("Captured 01g_hub_maestro_constellation.png")
            page.evaluate("() => { for (let i = 0; i < 40; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            mc_done = page.evaluate("() => window.__ZIPPIELAND__.getMaestroConstellationState()")
            assertions["maestro_constellation_state"] = {
                "persisted": mc_persisted,
                "mid": mc_mid,
                "done": mc_done,
            }
            assertions["maestro_constellation_proven"] = bool(
                mc_persisted and mc_persisted.get("visible") is True and mc_persisted.get("starCount") == 4
                and mc_trig is True
                and mc_mid and mc_mid.get("active") is True and mc_mid.get("replayedNotes") == 4
                and mc_mid.get("curatorAction") == "wave"
                and mc_done and mc_done.get("active") is False and mc_done.get("replaysCompleted", 0) >= 1
                and mc_done.get("curatorAction") == "bow"
            )

            # 01h. THE CURATOR'S DUET — real DOM 'j' trigger (no WASD 'd' conflict!), mid-duet guard & immutability! (Sprint 26!)
            song_before = page.evaluate("() => localStorage.getItem('zippieland_maestro_song')")
            page.keyboard.press("j")
            duet_ans = page.evaluate("() => window.__ZIPPIELAND__.getCuratorsDuetState()")
            page.evaluate("() => { for (let i = 0; i < 44; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            duet_turn = page.evaluate("() => window.__ZIPPIELAND__.getCuratorsDuetState()")
            # Real DOM keyboard replies 1, 3, 4! Also press 'j' mid-duet to verify non-restart guard!
            page.keyboard.press("1")
            page.evaluate("() => { for (let i = 0; i < 5; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            page.keyboard.press("j")  # must NOT restart active duet or erase replies!
            page.keyboard.press("3")
            page.evaluate("() => { for (let i = 0; i < 5; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            page.keyboard.press("4")
            page.evaluate("() => { for (let i = 0; i < 47; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            page.evaluate("() => { for (let i = 0; i < 16; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            duet_inter = page.evaluate("() => window.__ZIPPIELAND__.getCuratorsDuetState()")
            wait_frames(page, 6)
            page.screenshot(path=str(OUT_DIR / "01h_hub_curators_duet.png"))
            print("Captured 01h_hub_curators_duet.png")
            page.evaluate("() => { for (let i = 0; i < 34; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            duet_done = page.evaluate("() => window.__ZIPPIELAND__.getCuratorsDuetState()")
            song_after = page.evaluate("() => localStorage.getItem('zippieland_maestro_song')")
            page.evaluate("() => window.__ZIPPIELAND__.cancelCuratorsDuet(true)")
            assertions["curators_duet_state"] = {
                "answering": duet_ans,
                "turn": duet_turn,
                "intertwined": duet_inter,
                "done": duet_done,
                "songImmutable": bool(song_before and song_before == song_after),
            }
            assertions["curators_duet_proven"] = bool(
                duet_ans and duet_ans.get("phase") == "curator_answering" and duet_ans.get("curatorAction") == "wave"
                and duet_turn and duet_turn.get("phase") == "visitor_turn" and duet_turn.get("curatorNotesPlayed") == 4
                and duet_inter and duet_inter.get("phase") == "intertwined"
                and duet_inter.get("visitorNoteCount") == 3
                and duet_inter.get("bridgeCount") == 4
                and duet_inter.get("maestroStarCount") == 4
                and duet_inter.get("curatorAction") == "bow"
                and duet_inter.get("ringScale", 1.0) > 1.01
                and duet_done and duet_done.get("phase") == "idle" and duet_done.get("duetsCompleted", 0) >= 1
                and bool(song_before and song_before == song_after)
            )

            # 01i. THE PORTAL ORCHESTRA — real DOM 'o' trigger, all 13 portals + curtain call + clean restore! (Sprint 27!)
            page.keyboard.press("o")
            orch_start = page.evaluate("() => window.__ZIPPIELAND__.getPortalOrchestraState()")
            page.evaluate("() => { for (let i = 0; i < 20; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            page.keyboard.press("o")  # mid-orchestra guard: must NOT restart!
            page.evaluate("() => { for (let i = 0; i < 76; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            orch_curtain = page.evaluate("() => window.__ZIPPIELAND__.getPortalOrchestraState()")
            wait_frames(page, 6)
            page.screenshot(path=str(OUT_DIR / "01i_hub_portal_orchestra.png"))
            print("Captured 01i_hub_portal_orchestra.png")
            page.evaluate("() => { for (let i = 0; i < 30; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            orch_done = page.evaluate("() => window.__ZIPPIELAND__.getPortalOrchestraState()")
            assertions["portal_orchestra_state"] = {
                "start": orch_start,
                "curtain": orch_curtain,
                "done": orch_done,
            }
            assertions["portal_orchestra_proven"] = bool(
                orch_start and orch_start.get("active") is True and orch_start.get("phase") == "wave"
                and orch_curtain and orch_curtain.get("phase") == "curtain_call"
                and orch_curtain.get("litCount") == 13
                and orch_curtain.get("ringScale", 1.0) > 1.01
                and orch_curtain.get("peakFillIntensity", 0) > 6.5
                and orch_curtain.get("curatorAction") == "bow"
                and orch_done and orch_done.get("active") is False
                and orch_done.get("orchestrasCompleted", 0) >= 1
                and orch_done.get("allPortalsRestored") is True
            )

            # 01j. THE PORTAL CONDUCTOR — real DOM 'g', sweep debounce, XR parity, reverse replay, GPU cleanup! (Sprint 28!)
            page.keyboard.press("g")
            cond_start = page.evaluate("() => window.__ZIPPIELAND__.getPortalConductorState()")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.9)")
            r1 = page.evaluate("() => window.__ZIPPIELAND__.sweepPortalConductor('mouse', 'scuba')")
            r_hover = page.evaluate("() => window.__ZIPPIELAND__.sweepPortalConductor('mouse', 'scuba')")
            page.evaluate("() => window.__ZIPPIELAND__.sweepPortalConductor('mouse', null)")
            r_cool = page.evaluate("() => window.__ZIPPIELAND__.sweepPortalConductor('mouse', 'scuba')")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.5)")
            r2 = page.evaluate("() => window.__ZIPPIELAND__.sweepPortalConductor('right', 'figures')")  # XR ray parity!
            # Click directly on a visible portal arch (SCUBA on far left or Castle on right) while conducting -> must stay in hub!
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.35)")
            page.mouse.click(250, 440)
            cond_mode_after_click = page.evaluate("() => window.__ZIPPIELAND__.getState().mode")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.45)")
            r3 = page.evaluate("() => window.__ZIPPIELAND__.sweepPortalConductor('mouse', 'castle')")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(2.2)")
            r4 = page.evaluate("() => window.__ZIPPIELAND__.sweepPortalConductor('left', 'squisher')")
            cond_rec = page.evaluate("() => window.__ZIPPIELAND__.getPortalConductorState()")
            # Advance into curator_reversing (~11.9s global -> right after 2nd reversed note fires so golden trail & fill glow!)
            page.evaluate("() => { for (let i = 0; i < 56; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            cond_rev = page.evaluate("() => window.__ZIPPIELAND__.getPortalConductorState()")
            wait_frames(page, 6)
            page.screenshot(path=str(OUT_DIR / "01j_hub_portal_conductor.png"))
            print("Captured 01j_hub_portal_conductor.png")
            # Finish reverse replay (to 17.2s > 16.0s)
            page.evaluate("() => { for (let i = 0; i < 52; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            cond_done = page.evaluate("() => window.__ZIPPIELAND__.getPortalConductorState()")

            # Empty-recording recovery
            page.keyboard.press("g")
            page.evaluate("() => { for (let i = 0; i < 82; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            cond_empty = page.evaluate("() => window.__ZIPPIELAND__.getPortalConductorState()")

            # Immediate cancel on G + 10-cycle GPU geometry leak check
            for _ in range(10):
                page.keyboard.press("g")
                page.evaluate("() => { window.__ZIPPIELAND__.sweepPortalConductor('mouse', 'monolith'); window.__ZIPPIELAND__.sweepPortalConductor('mouse', 'temple'); }")
                page.keyboard.press("g")
            cond_after_10 = page.evaluate("() => window.__ZIPPIELAND__.getPortalConductorState()")

            expected_rev = [x["id"] for x in reversed(cond_rec.get("recorded", []))] if cond_rec else []
            expected_times = [round(16.0 - x["t"], 3) for x in reversed(cond_rec.get("recorded", []))] if cond_rec else []
            actual_times = cond_done.get("replayedTimes", []) if cond_done else []
            mirror_ok = (
                len(actual_times) == len(expected_times)
                and len(actual_times) >= 4
                and all(abs(a - e) <= 0.16 for a, e in zip(actual_times, expected_times))
            )
            assertions["portal_conductor_state"] = {
                "start": cond_start,
                "hover_blocked": r_hover,
                "cooldown_blocked": r_cool,
                "mode_after_click": cond_mode_after_click,
                "recorded": cond_rec,
                "reversing": cond_rev,
                "done": cond_done,
                "expected_rev": expected_rev,
                "expected_times": expected_times,
                "mirror_ok": mirror_ok,
                "empty_recovery": cond_empty,
                "after_10_cycles": cond_after_10,
            }
            assertions["portal_conductor_proven"] = bool(
                cond_start and cond_start.get("phase") == "conducting" and cond_start.get("curatorAction") == "wave"
                and r1.get("accepted") is True
                and r_hover.get("accepted") is False and r_hover.get("reason") == "stationary_hover"
                and r_cool.get("accepted") is False and r_cool.get("reason") == "cooldown"
                and r2.get("accepted") is True and r3.get("accepted") is True and r4.get("accepted") is True
                and cond_mode_after_click == "hub"
                and cond_rev and cond_rev.get("phase") == "curator_reversing"
                and cond_rev.get("curatorAction") == "bow"
                and cond_rev.get("trailGeometryCount") == 1
                and cond_rev.get("peakFillIntensity", 0) > 4.0
                and cond_done and cond_done.get("phase") == "idle"
                and cond_done.get("replayedOrder") == expected_rev
                and mirror_ok
                and cond_done.get("allPortalsRestored") is True
                and cond_done.get("peakFillIntensity") == 1.65
                and cond_done.get("trailGeometryCount") == 0
                and cond_done.get("conductorsCompleted", 0) >= 1
                and cond_empty and cond_empty.get("phase") == "idle"
                and cond_empty.get("allPortalsRestored") is True
                and cond_empty.get("trailGeometryCount") == 0
                and cond_after_10 and cond_after_10.get("phase") == "idle"
                and cond_after_10.get("allPortalsRestored") is True
                and cond_after_10.get("trailGeometryCount") == 0
            )

            # 01k. THE LIVING SCORE — persisted overhead constellation, gold reverse retrace & repeated-click fix! (Sprint 29!)
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.05)")
            ls_saved = page.evaluate("() => window.__ZIPPIELAND__.getLivingScoreState()")
            ls_storage_raw = page.evaluate("() => localStorage.getItem('zippieland_living_score')")
            # Verify Astra #28 repeated same-portal click bypasses hover (cooldown-only)
            page.keyboard.press("g")
            click_a = page.evaluate("() => window.__ZIPPIELAND__.sweepPortalConductor('click', 'castle', { bypassHover: true })")
            click_b_cool = page.evaluate("() => window.__ZIPPIELAND__.sweepPortalConductor('click', 'castle', { bypassHover: true })")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.32)")
            click_c_ok = page.evaluate("() => window.__ZIPPIELAND__.sweepPortalConductor('click', 'castle', { bypassHover: true })")
            page.keyboard.press("g")  # cancel cleanly (does NOT overwrite saved Living Score!)

            # Trigger real DOM 'f' key to retrace the preserved Living Score backward in gold!
            page.keyboard.press("f")
            ls_start = page.evaluate("() => window.__ZIPPIELAND__.getLivingScoreState()")
            page.evaluate("() => { for (let i = 0; i < 28; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            ls_mid = page.evaluate("() => window.__ZIPPIELAND__.getLivingScoreState()")
            wait_frames(page, 6)
            page.screenshot(path=str(OUT_DIR / "01k_hub_living_score.png"))
            print("Captured 01k_hub_living_score.png")
            page.evaluate("() => { for (let i = 0; i < 32; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            ls_done = page.evaluate("() => window.__ZIPPIELAND__.getLivingScoreState()")
            ls_storage_after = page.evaluate("() => localStorage.getItem('zippieland_living_score')")

            # Verify overlap guard: pressing O during F replay cancels Living Score cleanly before starting Orchestra!
            page.keyboard.press("f")
            page.keyboard.press("o")
            ls_cancelled_by_o = page.evaluate("() => window.__ZIPPIELAND__.getLivingScoreState()")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(12.2)")  # finish orchestra cleanly

            # Verify full browser reload restores Living Score from localStorage!
            page.reload(wait_until="domcontentloaded")
            page.wait_for_function("() => window.__ZIPPIELAND__ && window.__ZIPPIELAND__.getLivingScoreState()?.starCount === 5")
            ls_reloaded = page.evaluate("() => window.__ZIPPIELAND__.getLivingScoreState()")

            ls_expected_rev = [x["id"] for x in reversed(cond_rec.get("recorded", []))] if cond_rec else []
            assertions["living_score_state"] = {
                "saved": ls_saved,
                "click_repeat": [click_a, click_b_cool, click_c_ok],
                "start": ls_start,
                "mid": ls_mid,
                "done": ls_done,
                "cancelled_by_o": ls_cancelled_by_o,
                "reloaded": ls_reloaded,
                "expected_rev": ls_expected_rev,
                "persisted": bool(ls_storage_raw and ls_storage_raw == ls_storage_after),
            }
            assertions["living_score_proven"] = bool(
                ls_saved and ls_saved.get("visible") is True
                and ls_saved.get("starCount") == len(ls_expected_rev)
                and click_a.get("accepted") is True
                and click_b_cool.get("accepted") is False and click_b_cool.get("reason") == "cooldown"
                and click_c_ok.get("accepted") is True
                and ls_start and ls_start.get("replaying") is True and ls_start.get("curatorAction") == "bow"
                and ls_mid and ls_mid.get("replaying") is True
                and ls_mid.get("trailGeometryCount") == 1
                and ls_mid.get("peakFillIntensity", 0) > 3.0
                and ls_done and ls_done.get("replaying") is False
                and ls_done.get("replayedOrder") == ls_expected_rev
                and ls_done.get("replaysCompleted", 0) >= 1
                and ls_done.get("trailGeometryCount") == 0
                and ls_done.get("allPortalsRestored") is True
                and ls_done.get("peakFillIntensity") == 1.65
                and ls_done.get("curatorAction") == "idle"
                and ls_cancelled_by_o and ls_cancelled_by_o.get("replaying") is False
                and ls_reloaded and ls_reloaded.get("starCount") == 5
                and bool(ls_storage_raw and ls_storage_raw == ls_storage_after)
            )

            # 01l. THE SYMPHONY OF THIRTY — 30 luminous halo beats, tempo bounds, 3D Golden Crown finale! (Sprint 30!)
            # Ensure async Curator GLB finished loading after 01k's page.reload() so wave/bow animations trigger deterministically!
            page.wait_for_function("() => window.__ZIPPIELAND__.getHubCommissionState()?.curatorLoaded === true")
            page.keyboard.press("y")
            sym_start = page.evaluate("() => window.__ZIPPIELAND__.getSymphonyState()")
            page.keyboard.press("ArrowUp")
            sym_up = page.evaluate("() => window.__ZIPPIELAND__.getSymphonyState().tempo")
            sym_hi = page.evaluate("() => window.__ZIPPIELAND__.setSymphonyTempo(5.0)")
            sym_lo = page.evaluate("() => window.__ZIPPIELAND__.setSymphonyTempo(0.1)")
            page.evaluate("() => window.__ZIPPIELAND__.setSymphonyTempo(1.5)")
            page.evaluate("() => window.__ZIPPIELAND__.queueSymphonyPortal('castle')")
            page.mouse.click(250, 440)  # portal click while conducting_30 -> must stay in hub!
            sym_mode_after_click = page.evaluate("() => window.__ZIPPIELAND__.getState().mode")
            # At 1.5x tempo (90 BPM * 1.5 = 135 BPM -> 0.4444s/beat -> 30 beats = 13.333s)
            # Step 141 * 0.1 = 14.1s -> ~0.77s into crown_finale (exact Astra #30 shot!)
            page.evaluate("() => { for (let i = 0; i < 141; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            sym_crown = page.evaluate("() => window.__ZIPPIELAND__.getSymphonyState()")
            wait_frames(page, 6)
            page.screenshot(path=str(OUT_DIR / "01l_hub_symphony_of_thirty.png"))
            print("Captured 01l_hub_symphony_of_thirty.png")
            # Finish 4.0s finale cleanly
            page.evaluate("() => { for (let i = 0; i < 42; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            sym_done = page.evaluate("() => window.__ZIPPIELAND__.getSymphonyState()")

            # Mutual exclusion: pressing O during Symphony cancels Symphony cleanly!
            page.keyboard.press("y")
            page.keyboard.press("o")
            sym_cancelled_by_o = page.evaluate("() => window.__ZIPPIELAND__.getSymphonyState()")
            page.evaluate("() => { for (let i = 0; i < 124; i++) window.__ZIPPIELAND__.stepSim(0.1); }")

            # 5-cycle cancel GPU disposal check
            for _ in range(5):
                page.keyboard.press("y")
                page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.2)")
                page.keyboard.press("y")
            sym_after_5 = page.evaluate("() => window.__ZIPPIELAND__.getSymphonyState()")

            assertions["symphony_of_thirty_state"] = {
                "start": sym_start,
                "tempo_up": sym_up,
                "tempo_hi": sym_hi,
                "tempo_lo": sym_lo,
                "mode_after_click": sym_mode_after_click,
                "crown": sym_crown,
                "done": sym_done,
                "cancelled_by_o": sym_cancelled_by_o,
                "after_5_cycles": sym_after_5,
            }
            assertions["symphony_of_thirty_proven"] = bool(
                sym_start and sym_start.get("phase") == "conducting_30"
                and sym_start.get("haloGeometryCount") == 1
                and sym_start.get("curatorAction") == "wave"
                and sym_up == 1.15 and sym_hi == 1.8 and sym_lo == 0.6
                and sym_mode_after_click == "hub"
                and sym_crown and sym_crown.get("phase") == "crown_finale"
                and sym_crown.get("beatsCompleted") == 30
                and sym_crown.get("playedCount") == 30
                and sym_crown.get("crownVisible") is True
                and sym_crown.get("crownGeometryCount", 0) > 0
                and sym_crown.get("peakFillIntensity", 0) > 4.5
                and sym_crown.get("curatorAction") == "bow"
                and sym_done and sym_done.get("phase") == "idle"
                and sym_done.get("symphoniesCompleted", 0) >= 1
                and sym_done.get("haloGeometryCount") == 0
                and sym_done.get("crownGeometryCount") == 0
                and sym_done.get("allPortalsRestored") is True
                and sym_done.get("peakFillIntensity") == 1.65
                and sym_done.get("curatorAction") == "idle"
                and sym_cancelled_by_o and sym_cancelled_by_o.get("phase") == "idle"
                and sym_after_5 and sym_after_5.get("phase") == "idle"
                and sym_after_5.get("haloGeometryCount") == 0
                and sym_after_5.get("crownGeometryCount") == 0
            )

            # 01m. THE ETERNAL ENCORE — persisted 30-portal replay beneath Golden Crown + 13-portal salute! (Sprint 31!)
            ee_saved = page.evaluate("() => window.__ZIPPIELAND__.getEternalEncoreState()")
            ee_raw = page.evaluate("() => localStorage.getItem('zippieland_eternal_encore')")
            page.keyboard.press("k")
            ee_start = page.evaluate("() => window.__ZIPPIELAND__.getEternalEncoreState()")
            # 30 beats * 0.24s = 7.2s; step 8.4s -> 1.2s into 2.8s eternal_salute (peak 13-portal salute!)
            page.evaluate("() => { for (let i = 0; i < 84; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            ee_salute = page.evaluate("() => window.__ZIPPIELAND__.getEternalEncoreState()")
            wait_frames(page, 6)
            page.screenshot(path=str(OUT_DIR / "01m_hub_eternal_encore.png"))
            print("Captured 01m_hub_eternal_encore.png")
            # Finish salute cleanly (2.2s more -> 10.6s total)
            page.evaluate("() => { for (let i = 0; i < 24; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            ee_done = page.evaluate("() => window.__ZIPPIELAND__.getEternalEncoreState()")

            # Mutual exclusion: K then O cancels Eternal Encore cleanly
            page.keyboard.press("k")
            page.keyboard.press("o")
            ee_cancelled_by_o = page.evaluate("() => window.__ZIPPIELAND__.getEternalEncoreState()")
            page.evaluate("() => { for (let i = 0; i < 124; i++) window.__ZIPPIELAND__.stepSim(0.1); }")

            # Verify full browser reload restores 30-portal Eternal Encore sequence!
            page.reload(wait_until="domcontentloaded")
            page.wait_for_function("() => window.__ZIPPIELAND__ && window.__ZIPPIELAND__.getEternalEncoreState()?.savedCount === 30")
            ee_reloaded = page.evaluate("() => window.__ZIPPIELAND__.getEternalEncoreState()")

            # Astra #31/#32 validation check: incomplete (<30) AND overlength (>30) sequences must be rejected!
            ee_orig_seq = page.evaluate("() => JSON.parse(localStorage.getItem('zippieland_eternal_encore') || '[]')")
            page.evaluate("() => window.__ZIPPIELAND__.syncEternalEncore(['scuba'])")
            ee_partial_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerEternalEncore()")
            page.evaluate("(seq) => window.__ZIPPIELAND__.syncEternalEncore([...seq, 'scuba'])", ee_orig_seq)
            ee_over_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerEternalEncore()")
            page.evaluate("(seq) => window.__ZIPPIELAND__.syncEternalEncore(seq)", ee_orig_seq)

            # 5-cycle GPU teardown check
            for _ in range(5):
                page.keyboard.press("k")
                page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.2)")
                page.keyboard.press("k")
            ee_after_5 = page.evaluate("() => window.__ZIPPIELAND__.getEternalEncoreState()")

            assertions["eternal_encore_state"] = {
                "saved": ee_saved,
                "start": ee_start,
                "salute": ee_salute,
                "done": ee_done,
                "cancelled_by_o": ee_cancelled_by_o,
                "reloaded": ee_reloaded,
                "partial_rejected": ee_partial_rejected,
                "overlength_rejected": ee_over_rejected,
                "after_5_cycles": ee_after_5,
                "persisted": bool(ee_raw and len(ee_raw) > 50),
            }
            assertions["eternal_encore_proven"] = bool(
                ee_saved and ee_saved.get("savedCount") == 30
                and ee_start and ee_start.get("phase") == "eternal_replaying"
                and ee_start.get("crownVisible") is True
                and ee_start.get("curatorAction") == "wave"
                and ee_salute and ee_salute.get("phase") == "eternal_salute"
                and ee_salute.get("beatsCompleted") == 30
                and len(ee_salute.get("replayedPortals", [])) == 30
                and ee_salute.get("peakFillIntensity", 0) > 6.5
                and ee_salute.get("ringScale", 1.0) > 1.02
                and ee_salute.get("curatorAction") == "bow"
                and ee_done and ee_done.get("phase") == "idle"
                and ee_done.get("eternalEncoresCompleted", 0) >= 1
                and ee_done.get("haloGeometryCount") == 0
                and ee_done.get("crownGeometryCount") == 0
                and ee_done.get("allPortalsRestored") is True
                and ee_done.get("peakFillIntensity") == 1.65
                and ee_cancelled_by_o and ee_cancelled_by_o.get("phase") == "idle"
                and ee_reloaded and ee_reloaded.get("savedCount") == 30
                and ee_partial_rejected is False
                and ee_over_rejected is False
                and ee_after_5 and ee_after_5.get("phase") == "idle"
                and ee_after_5.get("haloGeometryCount") == 0
                and ee_after_5.get("crownGeometryCount") == 0
                and bool(ee_raw and len(ee_raw) > 50)
            )

            # 01b. THE PASSPORT COMES ALIVE — hover/focus commemorative memory card + portal tether!
            page.keyboard.press("Shift")  # ensure idle dream from 01g wait isn't capping cardOpacity at 0.84
            page.evaluate("() => { window.__ZIPPIELAND__.focusPassportStamp('time_traveler'); window.__ZIPPIELAND__.stepSim(0.45); }")
            wait_frames(page, 8)
            pf = page.evaluate("() => window.__ZIPPIELAND__.getPassportFocusState()")
            assertions["hub_passport_focus_state"] = pf
            assertions["hub_passport_alive_proven"] = bool(
                pf and pf.get("focusedStampId") == "time_traveler" and pf.get("cardVisible") is True and pf.get("cardOpacity", 0) > 0.85
            )
            page.screenshot(path=str(OUT_DIR / "01b_hub_passport_alive.png"))
            print("Captured 01b_hub_passport_alive.png")
            cleared = page.evaluate("() => { window.__ZIPPIELAND__.focusPassportStamp(null); return window.__ZIPPIELAND__.getPassportFocusState(); }")
            assertions["hub_passport_cleared"] = bool(cleared and cleared.get("focusedStampId") is None)

            # 01c. THE MUSEUM AWAKENS — homecoming spark traveling along tether + orbital ring pulse!
            hc_ok = page.evaluate("() => window.__ZIPPIELAND__.triggerHubHomecoming('whale_whisperer')")
            page.evaluate("() => { for (let i = 0; i < 8; i++) window.__ZIPPIELAND__.stepSim(0.09); }")
            wait_frames(page, 6)
            hc_state = page.evaluate("() => window.__ZIPPIELAND__.getHubHomecomingState()")
            assertions["hub_homecoming_state"] = hc_state
            assertions["hub_homecoming_proven"] = bool(
                hc_ok is True and hc_state and hc_state.get("active") is True and hc_state.get("sparkVisible") is True and hc_state.get("ringScale", 1.0) > 1.01
            )
            page.screenshot(path=str(OUT_DIR / "01c_hub_museum_awakens.png"))
            print("Captured 01c_hub_museum_awakens.png")

            # 01d. THE MUSEUM DREAMS — autonomous idle reminiscence after 8s, instant yield on real input!
            page.evaluate("() => { window.__ZIPPIELAND__.cancelHubHomecoming(); window.__ZIPPIELAND__.stepSim(9.1); }")
            wait_frames(page, 6)
            dr_state = page.evaluate("() => window.__ZIPPIELAND__.getHubDreamState()")
            assertions["hub_dream_state"] = dr_state
            assertions["hub_dream_proven"] = bool(dr_state and dr_state.get("active") is True and dr_state.get("stampId") is not None)
            page.screenshot(path=str(OUT_DIR / "01d_hub_museum_dreams.png"))
            print("Captured 01d_hub_museum_dreams.png")

            # Verify real keydown interrupts dream
            page.keyboard.press("Shift")
            after_key = page.evaluate("() => window.__ZIPPIELAND__.getHubDreamState()")
            assertions["hub_dream_after_key"] = after_key
            assertions["hub_dream_keydown_interrupted"] = bool(
                after_key and after_key.get("active") is False and after_key.get("idleSeconds", 99) < 0.25
            )

            # Move pointer to neutral corner BEFORE re-entering dream so pointermove cannot mask pointerdown!
            page.mouse.move(20, 20)
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(9.1)")
            dr_state2 = page.evaluate("() => window.__ZIPPIELAND__.getHubDreamState()")
            assertions["hub_dream_state_2"] = dr_state2
            assertions["hub_dream_no_repeat_multi"] = bool(
                dr_state and dr_state2 and dr_state2.get("active") is True and dr_state2.get("stampId") != dr_state.get("stampId")
            )

            # Verify real stationary pointerdown interrupts dream
            page.mouse.down()
            page.mouse.up()
            after_pd = page.evaluate("() => window.__ZIPPIELAND__.getHubDreamState()")
            assertions["hub_dream_after_pointerdown"] = after_pd
            assertions["hub_dream_pointerdown_interrupted"] = bool(
                after_pd and after_pd.get("active") is False and after_pd.get("idleSeconds", 99) < 0.25
            )
            assertions["hub_dream_interrupted"] = bool(
                assertions["hub_dream_keydown_interrupted"] and assertions["hub_dream_pointerdown_interrupted"]
            )

            # 01e. THE CONSTELLATION OF MEMORY — all 3 stamps converge overhead + Curator bows!
            c_ok = page.evaluate("() => window.__ZIPPIELAND__.triggerHubConstellation()")
            page.evaluate("() => { for (let i = 0; i < 15; i++) window.__ZIPPIELAND__.stepSim(0.095); }")
            wait_frames(page, 4)
            c_state = page.evaluate("() => window.__ZIPPIELAND__.getHubConstellationState()")
            assertions["hub_constellation_state"] = c_state
            assertions["hub_constellation_proven"] = bool(
                c_ok is True
                and c_state
                and c_state.get("unlocked") is True
                and c_state.get("ceremonyActive") is True
                and c_state.get("cometsVisible") is True
                and c_state.get("bannerOpacity", 0) > 0.7
                and c_state.get("curatorAction") == "bow"
            )
            page.screenshot(path=str(OUT_DIR / "01e_hub_constellation_of_memory.png"))
            print("Captured 01e_hub_constellation_of_memory.png")
            page.evaluate("() => { for (let i = 0; i < 56; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            c_end = page.evaluate("() => window.__ZIPPIELAND__.getHubConstellationState()")
            assertions["hub_constellation_end_state"] = c_end
            assertions["hub_constellation_settled"] = bool(
                c_end
                and c_end.get("ceremonyActive") is False
                and c_end.get("bannerOpacity", 1) == 0
                and c_end.get("curatorAction") == "idle"
            )

            # 01f. MUSEUM CURATOR AUTOMATON & ASTROLABE CLOSE-UP (waving hello!)
            page.evaluate("() => { window.__ZIPPIELAND__.cancelHubHomecoming(); window.__ZIPPIELAND__.setCamera([4.2, 1.65, 9.6], [3.5, 1.15, -0.2]); window.__ZIPPIELAND__.playCuratorAction('wave'); window.__ZIPPIELAND__.stepSim(0.65); }")
            wait_frames(page, 3)
            cur_after = page.evaluate("() => window.__ZIPPIELAND__.getHubCommissionState()")
            assertions["hub_curator_wave_state"] = cur_after
            assertions["hub_curator_wave_proven"] = bool(cur_after and cur_after.get("curatorAction") == "wave")
            page.screenshot(path=str(OUT_DIR / "01f_curator_closeup.png"))
            print("Captured 01f_curator_closeup.png")

            # 01n-01p. MILESTONE SPRINT 45: "THE MUSEUM REMEMBERS YOUR JOURNEY" — Hub Recollect (R) (0 cr, 84 -> 87 PNGs!)
            page.evaluate("() => window.__ZIPPIELAND__.enterHub()")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().mode === 'hub'")
            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(true)")
            wait_frames(page, 4)

            # Check natural showcase completions recorded during this QA run + storage corruption isolation (Astra #45 P1.3)
            jr_natural = page.evaluate("() => window.__ZIPPIELAND__.getCompletedShowcases()")
            page.evaluate("""() => {
                localStorage.setItem('zippieland_showcases', JSON.stringify(['scuba', 'BAD_ID', 42, 'scuba', 'room', 'castle', null]));
                localStorage.setItem('zippieland_maestro_song', '{broken json');
            }""")
            page.reload(wait_until="domcontentloaded")
            page.wait_for_function("() => window.__ZIPPIELAND__ && window.__ZIPPIELAND__.getState().mode === 'hub' && window.__ZIPPIELAND__.getHubCommissionState()?.curatorLoaded === true", timeout=25000)
            jr_sanitized_after_corrupt = page.evaluate("() => window.__ZIPPIELAND__.getCompletedShowcases()")
            # Reload clean partial list to prove persistence across page reload
            page.evaluate("() => window.__ZIPPIELAND__.setCompletedShowcases(['scuba', 'room', 'castle', 'temple', 'hand'])")
            page.reload(wait_until="domcontentloaded")
            page.wait_for_function("() => window.__ZIPPIELAND__ && window.__ZIPPIELAND__.getState().mode === 'hub' && window.__ZIPPIELAND__.getHubCommissionState()?.curatorLoaded === true", timeout=25000)
            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(true)")
            jr_reloaded = page.evaluate("() => window.__ZIPPIELAND__.getCompletedShowcases()")

            # Hub dock fit check with Recollect (R) button
            jr_dock = page.evaluate("""() => {
                const dock = document.getElementById('hud-dock');
                return {
                    vrRight: document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999,
                    scrollW: dock?.scrollWidth ?? 0,
                    clientW: dock?.clientWidth ?? 0,
                    hasRecollect: Boolean(document.getElementById('btn-hub-recollect')),
                };
            }""")

            # 0/13 empty state returns empty=true and creates zero geometry
            page.evaluate("() => window.__ZIPPIELAND__.setCompletedShowcases([])")
            jr_empty_res = page.evaluate("() => window.__ZIPPIELAND__.triggerJourneyRecollection()")
            jr_empty_st = page.evaluate("() => window.__ZIPPIELAND__.getJourneyRecollectionState()")

            # 01n: 5-memory partial arc @ 3.0 s
            jr_partial_ids = ['scuba', 'room', 'castle', 'temple', 'hand']
            page.evaluate(f"() => window.__ZIPPIELAND__.setCompletedShowcases({json.dumps(jr_partial_ids)})")
            page.keyboard.press("r")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(3.0)")
            jr_partial = page.evaluate("() => window.__ZIPPIELAND__.getJourneyRecollectionState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "01n_hub_journey_partial.png"))
            print("Captured 01n_hub_journey_partial.png")

            # Mutual exclusion: competing Hub performances cancel Recollect cleanly
            jr_mutex = {}
            for lbl, trigger_js in [
                ("orchestra", "window.__ZIPPIELAND__.triggerPortalOrchestra()"),
                ("conductor", "window.__ZIPPIELAND__.triggerPortalConductor()"),
                ("symphony", "window.__ZIPPIELAND__.triggerSymphonyOfThirty()"),
            ]:
                page.evaluate("() => { window.__ZIPPIELAND__.cancelPortalOrchestra(); window.__ZIPPIELAND__.cancelPortalConductor(); window.__ZIPPIELAND__.cancelSymphonyOfThirty(); window.__ZIPPIELAND__.triggerJourneyRecollection(); window.__ZIPPIELAND__.stepSim(0.5); }")
                page.evaluate(f"() => {{ {trigger_js}; }}")
                jr_mutex[lbl] = page.evaluate("() => window.__ZIPPIELAND__.getJourneyRecollectionState()?.active === false")
            # Reverse: Recollect cancels Orchestra!
            page.evaluate("() => { window.__ZIPPIELAND__.cancelPortalOrchestra(); window.__ZIPPIELAND__.cancelPortalConductor(); window.__ZIPPIELAND__.cancelSymphonyOfThirty(); window.__ZIPPIELAND__.triggerPortalOrchestra(); window.__ZIPPIELAND__.stepSim(0.5); }")
            page.evaluate("() => window.__ZIPPIELAND__.triggerJourneyRecollection()")
            jr_mutex["recollect_cancels_orch"] = page.evaluate("() => !window.__ZIPPIELAND__.getPortalOrchestraState()?.active && window.__ZIPPIELAND__.getJourneyRecollectionState()?.active === true")

            # 01o: All 13 memories united in custom personal order @ 6.2 s!
            jr_full_ids = ['room', 'scuba', 'hand', 'ogre_gallery', 'castle', 'temple', 'stairway', 'squisher', 'slabs', 'monolith', 'keyboard', 'figures', 'car']
            page.evaluate(f"() => {{ window.__ZIPPIELAND__.cancelJourneyRecollection(); window.__ZIPPIELAND__.setCompletedShowcases({json.dumps(jr_full_ids)}); }}")
            page.click('#btn-hub-recollect')
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(6.2)")
            jr_full = page.evaluate("() => window.__ZIPPIELAND__.getJourneyRecollectionState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "01o_hub_journey_complete.png"))
            print("Captured 01o_hub_journey_complete.png")

            # 01p: Hover/focus Room miniature -> cyan 100mm seam + provenance caption visible!
            jr_hover_room = page.evaluate("() => window.__ZIPPIELAND__.hoverJourneySlot('room')")
            jr_select_st = page.evaluate("() => window.__ZIPPIELAND__.getJourneyRecollectionState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "01p_hub_journey_select.png"))
            print("Captured 01p_hub_journey_select.png")

            # All 13 desktop hover resolutions + synthetic left/right XR rays + simultaneous multi-controller hover + proximity hysteresis + Passport gaze suppression
            jr_hover_all = page.evaluate(f"() => {json.dumps(jr_full_ids)}.map(id => window.__ZIPPIELAND__.hoverJourneySlot(id)?.id)")
            jr_xr_left = page.evaluate("() => window.__ZIPPIELAND__.testJourneyXrRay('left', 'castle')?.id")
            jr_xr_right = page.evaluate("() => window.__ZIPPIELAND__.testJourneyXrRay('right', 'temple')?.id")
            jr_xr_multi_keep = page.evaluate("() => window.__ZIPPIELAND__.testJourneyXrSimultaneous('castle', null)?.id")
            jr_prox = page.evaluate("""() => {
                const st = window.__ZIPPIELAND__.getJourneyRecollectionState();
                const s = st.activeSlots.find(x => x.id === 'hand');
                const hit = window.__ZIPPIELAND__.testJourneyXrSimultaneous(null, null, [s.wx + 0.25, s.wy, s.wz], 'xr_prox_0')?.id;
                const keep = window.__ZIPPIELAND__.testJourneyXrSimultaneous(null, null, [s.wx + 0.35, s.wy, s.wz], 'xr_prox_0')?.id;
                const rel = window.__ZIPPIELAND__.testJourneyXrSimultaneous(null, null, [s.wx + 0.45, s.wy, s.wz], 'xr_prox_0');
                return { hit, keep, rel };
            }""")
            jr_gaze_suppressed = page.evaluate("() => window.__ZIPPIELAND__.testPassportGazeDwell(0.75)?.activeAfter")

            # 50 warmed-up trigger/cancel cycles return renderer memory cleanly with 0 duplicate disposals
            page.evaluate("() => { window.__ZIPPIELAND__.cancelJourneyRecollection(); window.__ZIPPIELAND__.triggerJourneyRecollection(); window.__ZIPPIELAND__.stepSim(1.0); window.__ZIPPIELAND__.cancelJourneyRecollection(); }")
            wait_frames(page, 2)
            jr_mem_base = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
            page.evaluate("""() => {
                const z = window.__ZIPPIELAND__;
                for (let i = 0; i < 50; i++) {
                    z.triggerJourneyRecollection();
                    z.stepSim(0.6);
                    z.cancelJourneyRecollection();
                }
            }""")
            wait_frames(page, 2)
            jr_mem_after = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
            jr_after_stress = page.evaluate("() => window.__ZIPPIELAND__.getJourneyRecollectionState()")

            # Selection flow: click 'room' miniature -> enters Enhanced vp 0 with split/xray/timelens off -> return Hub preserves order
            page.evaluate("() => { window.__ZIPPIELAND__.triggerJourneyRecollection(); window.__ZIPPIELAND__.stepSim(6.2); }")
            jr_selected_id = page.evaluate("() => window.__ZIPPIELAND__.selectJourneySlot('room')")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().mode === 'exhibit' && window.__ZIPPIELAND__.getState().exhibitId === 'room'")
            jr_entered_state = page.evaluate("() => window.__ZIPPIELAND__.getState()")
            page.evaluate("() => window.__ZIPPIELAND__.enterHub()")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().mode === 'hub'")
            jr_after_return = page.evaluate("() => ({ ids: window.__ZIPPIELAND__.getCompletedShowcases(), jr: window.__ZIPPIELAND__.getJourneyRecollectionState() })")
            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(false)")

            assertions["sprint44_carryovers_proven"] = bool(
                rm_360.get("footstepTotalTris") == 64 and rm_360.get("footstepUpwardTris") == 64
                and og_polish_restored is True
                and rm_after_gap.get("footstepCount") == 0 and rm_after_gap.get("polishUnlocked") is False
                and rm_1245.get("seamBracketSegs") == 4 and rm_1245.get("seamBracketVisible") is True
                and rm_1245.get("seamBracketOpacity", 0) > 0.5 and rm_seam_cyan_px >= 12
            )
            assertions["journey_recollect_state"] = {
                "natural_count": len(jr_natural), "natural": jr_natural,
                "sanitized_after_corrupt": jr_sanitized_after_corrupt,
                "reloaded": jr_reloaded, "dock": jr_dock,
                "empty_res": jr_empty_res, "empty_owned": jr_empty_st.get("ownedGeos"),
                "partial": {k: v for k, v in jr_partial.items() if k not in ("slotScreens", "activeSlots")},
                "full": {k: v for k, v in jr_full.items() if k not in ("slotScreens", "activeSlots")},
                "mutex": jr_mutex,
                "mem_base": jr_mem_base, "mem_after": jr_mem_after,
                "after_stress_dupes": jr_after_stress.get("duplicateDisposals"),
                "after_stress_owned": jr_after_stress.get("ownedGeos"),
            }
            assertions["journey_recollect_proven"] = bool(
                len(jr_natural) == 13
                and jr_sanitized_after_corrupt == ['scuba', 'room', 'castle']
                and jr_reloaded == jr_partial_ids
                and jr_dock["vrRight"] <= 1438 and jr_dock["scrollW"] == jr_dock["clientW"] and jr_dock["hasRecollect"]
                and jr_empty_res.get("empty") is True and jr_empty_st.get("ownedGeos") == 0
                and jr_partial.get("active") is True and jr_partial.get("count") == 5 and jr_partial.get("isFullCrown") is False
                and jr_full.get("active") is True and jr_full.get("count") == 13 and jr_full.get("isFullCrown") is True
                and jr_full.get("phase") == "complete" and jr_full.get("crownBowed") is True
                and jr_full.get("minCenterSepPx", 0) >= 40 and jr_full.get("minAstrolabeClearanceM", 0) >= 0.70
                and jr_full.get("duplicateDisposals") == 0
                and all(jr_mutex.values())
                and jr_after_stress.get("ownedGeos") == 0 and jr_after_stress.get("ownedMats") == 0
                and jr_after_stress.get("ownedTexs") == 0 and jr_after_stress.get("duplicateDisposals") == 0
                and jr_mem_after["geometries"] == jr_mem_base["geometries"]
                and jr_mem_after["textures"] == jr_mem_base["textures"]
            )
            assertions["journey_selection_state"] = {
                "hover_room": jr_hover_room,
                "caption_visible": jr_select_st.get("captionVisible"),
                "caption_text": jr_select_st.get("captionText"),
                "hover_all_ok": jr_hover_all == jr_full_ids,
                "xr_left": jr_xr_left, "xr_right": jr_xr_right, "xr_multi_keep": jr_xr_multi_keep, "prox": jr_prox,
                "gaze_suppressed": jr_gaze_suppressed,
                "selected_id": jr_selected_id,
                "entered_mode": jr_entered_state.get("edition"),
                "entered_split": jr_entered_state.get("splitActive"),
                "after_return_count": len(jr_after_return["ids"]),
                "after_return_active": jr_after_return["jr"].get("active"),
            }
            assertions["journey_selection_proven"] = bool(
                jr_hover_room and jr_hover_room.get("id") == "room"
                and jr_select_st.get("captionVisible") is True and "Demo Room" in jr_select_st.get("captionText", "")
                and jr_hover_all == jr_full_ids
                and jr_xr_left == "castle" and jr_xr_right == "temple" and jr_xr_multi_keep == "castle"
                and jr_prox["hit"] == "hand" and jr_prox["keep"] == "hand" and jr_prox["rel"] is None
                and jr_gaze_suppressed is True
                and jr_selected_id == "room"
                and jr_entered_state.get("edition") == "enhanced" and not jr_entered_state.get("splitActive")
                and jr_after_return["ids"] == jr_full_ids and jr_after_return["jr"].get("active") is False
            )

            browser.close()
    finally:
        kill_proc_tree(proc)

    post_ok, post_hashes = verify_archival_hashes("post")
    assertions["archival_sha256"] = post_hashes
    assertions["archival_hashes_ok"] = bool(pre_ok and post_ok)

    report = {
        "console_errors": console_errors,
        "page_errors": page_errors,
        "assertions": assertions,
    }
    (OUT_DIR / "qa_report.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")

    print("\n=== QA REPORT ===")
    print(json.dumps(report, indent=2))

    failed = False
    if console_errors:
        print(f"FAIL: {len(console_errors)} console error(s)")
        failed = True
    if page_errors:
        print(f"FAIL: {len(page_errors)} page error(s)")
        failed = True
    if not assertions.get("scuba_toggle_preserves_clock"):
        print("FAIL: SCUBA edition toggle did not preserve clock")
        failed = True
    if not assertions.get("monolith_mid_fade"):
        print("FAIL: Monolith slabs did not fade mid-range")
        failed = True
    if assertions.get("keyboard_g4_pitch") != 1.498:
        print(f"FAIL: Expected Keyboard G4 pitch 1.498, got {assertions.get('keyboard_g4_pitch')}")
        failed = True
    if assertions.get("scuba_bound_nodes", 0) < 164:
        print(f"FAIL: Expected >= 164 SCUBA bound nodes, got {assertions.get('scuba_bound_nodes')}")
        failed = True
    if assertions.get("scuba_bound_rep_groups") != 15:
        print(f"FAIL: Expected 15 SCUBA bound rep groups, got {assertions.get('scuba_bound_rep_groups')}")
        failed = True
    if not assertions.get("scuba_motion_proven"):
        print(f"FAIL: SCUBA 2-frame motion proof failed (whale={assertions.get('scuba_whale_moved_m')}, wheel={assertions.get('scuba_wheel_quat_delta')}, sails={assertions.get('scuba_sail_reps_seen')})")
        failed = True
    if not assertions.get("room_metalman_connected"):
        print(f"FAIL: Metalman connectedness check failed: {assertions.get('room_metalman_check')}")
        failed = True
    if not assertions.get("temple_orb_active"):
        print(f"FAIL: Temple Orb activation check failed: {assertions.get('temple_orb_state')}")
        failed = True
    if (
        not assertions.get("temple_welcome_proven")
        or not assertions.get("temple_welcome_orig_untouched")
        or not assertions.get("temple_welcome_settled")
    ):
        print(
            f"FAIL: The Temple Remembers failed: state={assertions.get('temple_welcome_state')} "
            f"orig_ok={assertions.get('temple_welcome_orig_untouched')} "
            f"settled={assertions.get('temple_welcome_settled')} "
            f"end={assertions.get('temple_welcome_end_state')}"
        )
        failed = True
    if assertions.get("stairway_anchors_count") != 6:
        print(f"FAIL: Expected 6 Stairway anchors, got {assertions.get('stairway_anchors_count')}")
        failed = True
    if not assertions.get("squisher_compressed"):
        print(f"FAIL: Squisher peak compression failed: {assertions.get('squisher_state')}")
        failed = True
    if not assertions.get("temple_orig_rings_emissive"):
        print(f"FAIL: Original Temple rings lost emissive: {assertions.get('temple_orig_ring_emissives')}")
        failed = True
    if not assertions.get("stairway_aurora_active"):
        print(f"FAIL: Stairway of Secrets aurora failed: {assertions.get('stairway_seal_info')}")
        failed = True
    if not assertions.get("squisher_single_hit_gate"):
        print(f"FAIL: Squisher single-hit gate failed: {assertions.get('squisher_boing_pair')} state={assertions.get('squisher_state')}")
        failed = True
    if not assertions.get("squisher_orig_emissive_zero"):
        print("FAIL: Original Squishee has non-zero decorative emission")
        failed = True
    if not assertions.get("time_lens_sky_parity"):
        print(f"FAIL: Time Lens sky parity failed: tl={assertions.get('time_lens_sky_rgb')} orig={assertions.get('orig_sky_rgb')}")
        failed = True
    if not assertions.get("whale_whisperer_stamped"):
        print("FAIL: SCUBA Whale Whisperer stamp failed")
        failed = True
    if not assertions.get("whale_welcome_proven"):
        print(f"FAIL: The Whale That Knows You failed: state={assertions.get('whale_welcome_state')}")
        failed = True
    if not assertions.get("whale_cooldown_enforced"):
        print(f"FAIL: Whale Whisperer cooldown not enforced: {assertions.get('whale_rapid_results')}")
        failed = True
    if not assertions.get("orb_keeper_stamped"):
        print("FAIL: Temple Orb Resonance Ritual stamp failed")
        failed = True
    if not assertions.get("squisher_judgement_cleared"):
        print("FAIL: Squisher stale judgement did not clear on next cycle")
        failed = True
    if not assertions.get("castle_tl_sky_parity"):
        print(f"FAIL: Castle Time Lens sky parity failed: {assertions.get('castle_tl_sky_rgb')}")
        failed = True
    if not assertions.get("squisher_tl_sky_parity"):
        print(f"FAIL: Squisher Time Lens sky parity failed: {assertions.get('squisher_tl_sky_rgb')}")
        failed = True
    if not assertions.get("gap_chamber_active"):
        print("FAIL: Museum in the Gap chamber failed to load")
        failed = True
    if not assertions.get("gap_crown_commissioned"):
        print(f"FAIL: First Crown commissioned GLB did not load: {assertions.get('gap_commission_status')}")
        failed = True
    if not assertions.get("gap_triptych_commissioned"):
        print(f"FAIL: Full Gap triptych did not load: {assertions.get('gap_commission_status')}")
        failed = True
    if not assertions.get("gap_wing2_commissioned"):
        print(f"FAIL: Wing 2 reliquaries did not load: {assertions.get('gap_commission_status')}")
        failed = True
    if not assertions.get("gap_architecture_loaded"):
        print(f"FAIL: Sprint 20 Gap architecture did not load: {assertions.get('gap_architecture_status')}")
        failed = True
    if not assertions.get("gap_breath_enforced"):
        print(f"FAIL: Breath Between trigger/cooldown failed: pair={assertions.get('gap_breath_pair')} state={assertions.get('gap_breath_state')}")
        failed = True
    if not assertions.get("gap_archival_fade_proven"):
        print(f"FAIL: Archival fade reveal failed: mid={assertions.get('gap_housing_mid_alpha')} end={assertions.get('gap_housing_end_alpha')}")
        failed = True
    if not assertions.get("gap_archival_pure_chrome_free"):
        print(f"FAIL: Archival chrome-free/accent-light check failed: btn={assertions.get('gap_exit_btn_display_clean')} maxLight={assertions.get('gap_accent_lights_end_max')}")
        failed = True
    if not assertions.get("gap_wing2_demos_proven"):
        print(f"FAIL: Wing 2 motion demos failed: {assertions.get('gap_wing2_demo_metrics')} gaze={assertions.get('gap_wing2_gaze_regression')}")
        failed = True
    if not assertions.get("midnight_performance_proven"):
        print(f"FAIL: Midnight Performance symphony failed: {assertions.get('midnight_performance_state')}")
        failed = True
    if not assertions.get("midnight_encore_proven") or not assertions.get("gap_dock_fits_1440") or not assertions.get("hub_maestro_bow_proven"):
        print(
            f"FAIL: Sprint 24 Midnight Encore failed: "
            f"encore={assertions.get('midnight_encore_state')} "
            f"vr_right={assertions.get('gap_dock_vr_right_px')} "
            f"bow={assertions.get('hub_maestro_bow_proven')}"
        )
        failed = True
    if not assertions.get("maestro_constellation_proven"):
        print(f"FAIL: Sprint 25 Maestro's Constellation failed: {assertions.get('maestro_constellation_state')}")
        failed = True
    if not assertions.get("curators_duet_proven"):
        print(f"FAIL: Sprint 26 Curator's Duet failed: {assertions.get('curators_duet_state')}")
        failed = True
    if not assertions.get("portal_orchestra_proven"):
        print(f"FAIL: Sprint 27 Portal Orchestra failed: {assertions.get('portal_orchestra_state')}")
        failed = True
    if not assertions.get("portal_conductor_proven"):
        print(f"FAIL: Sprint 28 Portal Conductor failed: {assertions.get('portal_conductor_state')}")
        failed = True
    if not assertions.get("living_score_proven"):
        print(f"FAIL: Sprint 29 Living Score failed: {assertions.get('living_score_state')}")
        failed = True
    if not assertions.get("symphony_of_thirty_proven"):
        print(f"FAIL: Sprint 30 Symphony of Thirty failed: {assertions.get('symphony_of_thirty_state')}")
        failed = True
    if not assertions.get("eternal_encore_proven"):
        print(f"FAIL: Sprint 31 Eternal Encore failed: {assertions.get('eternal_encore_state')}")
        failed = True
    if not assertions.get("whale_looking_glass_proven"):
        print(f"FAIL: Sprint 32 Whale Looking Glass failed: {assertions.get('whale_looking_glass_state')}")
        failed = True
    if not assertions.get("dragon_puppets_proven"):
        print(f"FAIL: Sprint 33 Dragon Shadow Puppets failed: {assertions.get('dragon_puppets_state')}")
        failed = True
    if not assertions.get("car_wind_proven"):
        print(f"FAIL: Sprint 34 Car Wind Remembers failed: {assertions.get('car_wind_state')}")
        failed = True
    if not assertions.get("monolith_blink_proven"):
        print(f"FAIL: Sprint 35 Monolith Blinks failed: {assertions.get('monolith_blink_state')}")
        failed = True
    if not assertions.get("keyboard_memory_proven"):
        print(f"FAIL: Sprint 36 Keyboard Memory failed: {assertions.get('keyboard_memory_state')}")
        failed = True
    if not assertions.get("squisher_freeze_proven"):
        print(f"FAIL: Sprint 37 Squisher Marey 37 failed: {assertions.get('squisher_freeze_state')}")
        failed = True
    if not assertions.get("stairway_memory_proven"):
        print(f"FAIL: Sprint 38 Stairway Six Doors Remember failed: {assertions.get('stairway_memory_state')}")
        failed = True
    if not assertions.get("slab_light_memory_proven"):
        print(f"FAIL: Sprint 39 Slab World Light Remembers failed: {assertions.get('slab_light_memory_state')}")
        failed = True
    if not assertions.get("slab_carryover_proven"):
        print(f"FAIL: Sprint 39 Slab World Carryover failed: {assertions.get('slab_carryover_state')}")
        failed = True
    if not assertions.get("first_touch_proven"):
        print(f"FAIL: Sprint 40 First Touch failed: {assertions.get('first_touch_state')}")
        failed = True
    if not assertions.get("castle_draws_proven"):
        print(f"FAIL: Sprint 41 Castle Draws Itself failed: {assertions.get('castle_draws_state')}")
        failed = True
    if not assertions.get("cathedral_light_proven"):
        print(f"FAIL: Sprint 42 Cathedral of Light failed: {assertions.get('cathedral_light_state')}")
        failed = True
    if not assertions.get("temple_regression_proven"):
        print(f"FAIL: Carryover B Temple Ritual/pending-welcome regression failed: {assertions.get('temple_regression_state')}")
        failed = True
    if not assertions.get("ogre_make_proven"):
        print(f"FAIL: Sprint 43 OGRE Make failed: {assertions.get('ogre_make_state')}")
        failed = True
    if not assertions.get("room_visit_proven"):
        print(f"FAIL: Sprint 44 Room Visit failed: {assertions.get('room_visit_state')}")
        failed = True
    if not assertions.get("room_polish_proven"):
        print(f"FAIL: Sprint 44 Room Polish failed: {assertions.get('room_visit_state')}")
        failed = True
    if not assertions.get("room_regression_proven"):
        print(f"FAIL: Sprint 44 Room Regression failed: {assertions.get('room_visit_state')}")
        failed = True
    if not assertions.get("sprint44_carryovers_proven"):
        print(f"FAIL: Sprint 44 Carryovers failed: seam_px={assertions.get('rm_seam_cyan_px')}")
        failed = True
    if not assertions.get("journey_recollect_proven"):
        print(f"FAIL: Sprint 45 Journey Recollect failed: {assertions.get('journey_recollect_state')}")
        failed = True
    if not assertions.get("journey_selection_proven"):
        print(f"FAIL: Sprint 45 Journey Selection failed: {assertions.get('journey_selection_state')}")
        failed = True
    if not assertions.get("archival_hashes_ok"):
        print(f"FAIL: Carryover A Archival SHA-256 verification failed: {assertions.get('archival_sha256')}")
        failed = True
    if not assertions.get("gap_high_five_proven"):
        print(f"FAIL: High Five Across Time failed: pair={assertions.get('gap_high_five_pair')} state={assertions.get('gap_high_five_state')}")
        failed = True
    if not assertions.get("gap_wave_back_proven"):
        print(f"FAIL: The Hand That Waves Back failed: state={assertions.get('gap_wave_back_state')}")
        failed = True
    if not assertions.get("passport_restored_ok"):
        print(f"FAIL: Passport/stamps localStorage restore failed: count={assertions.get('passport_restored_count')} stamps={assertions.get('restored_stamps')}")
        failed = True
    if not assertions.get("hub_passport_alive_proven"):
        print(f"FAIL: Passport Comes Alive memory card failed: state={assertions.get('hub_passport_focus_state')}")
        failed = True
    if not assertions.get("hub_homecoming_proven"):
        print(f"FAIL: The Museum Awakens homecoming failed: state={assertions.get('hub_homecoming_state')}")
        failed = True
    if (
        not assertions.get("hub_dream_proven")
        or not assertions.get("hub_dream_interrupted")
        or not assertions.get("hub_dream_keydown_interrupted")
        or not assertions.get("hub_dream_pointerdown_interrupted")
        or not assertions.get("hub_dream_no_repeat_multi")
    ):
        print(
            f"FAIL: The Museum Dreams failed: state={assertions.get('hub_dream_state')} "
            f"state2={assertions.get('hub_dream_state_2')} "
            f"key_int={assertions.get('hub_dream_keydown_interrupted')} "
            f"pd_int={assertions.get('hub_dream_pointerdown_interrupted')} "
            f"no_repeat={assertions.get('hub_dream_no_repeat_multi')}"
        )
        failed = True
    if (
        not assertions.get("hub_commissions_loaded")
        or not assertions.get("hub_constellation_proven")
        or not assertions.get("hub_constellation_settled")
        or not assertions.get("hub_curator_wave_proven")
    ):
        print(
            f"FAIL: Sprint 19 Hub commissions / Constellation failed: "
            f"comm={assertions.get('hub_commissions_state')} "
            f"const={assertions.get('hub_constellation_state')} "
            f"end={assertions.get('hub_constellation_end_state')} "
            f"wave={assertions.get('hub_curator_wave_state')}"
        )
        failed = True

    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
