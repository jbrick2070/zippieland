#!/usr/bin/env python3
"""
Pack all 15 Zippieland x Megatripolis Suno WAV stem ZIPs into web-ready,
sample-locked 4-bus 3D HRTF MP3 stems under player/public/audio/stems/.

Spatial 4-bus mapping per room:
  - drums  (mono 64k)   : Drums
  - bass   (mono 64k)   : Bass
  - synths (stereo 96k) : Synth, Strings, Guitar, Brass, Other (+ Keyboard when fx has Percussion/Woodwinds)
  - fx     (stereo 80k) : Percussion, Woodwinds (or Keyboard if room has no active Perc/Woodwinds)

Rules:
  - ALWAYS strips Lead Vocals and Backing Vocals stems.
  - Inside `keyboard` (Soundcheck Booth), also strips Keyboard.wav so the exhibit's
    authentic 1998 tone1.wav keys cut cleanly through open midrange!
  - Uses stdlib struct/math (Python 3.13+ safe — no removed audioop module) and
    supports 8/16/24/32-bit PCM WAV with normalized full-scale dBFS silence detection.
  - Stages MP3 encoding into a temporary directory and atomically swaps per room
    only after ZIP reading & ffmpeg encoding succeed (never wipes good stems on error).
"""

from __future__ import annotations

import argparse
import io
import json
import math
import pathlib
import shutil
import struct
import subprocess
import tempfile
import wave
import zipfile

DEFAULT_DOWNLOADS = pathlib.Path.home() / "Downloads"
DEFAULT_OUT_ROOT = pathlib.Path(__file__).resolve().parents[2] / "player" / "public" / "audio" / "stems"

ROOM_ZIPS: dict[str, str] = {
    "hub": "Festival Hub — Main Room Entrance Stems.zip",
    "gap": "Museum in the Gap — The Ambient Cauldron (88 BPM · D Dorian · Dm9–G7–Fmaj7–Dm11) Stems.zip",
    "scuba": "Virtual SCUBA — Telepathic Fish _ Foyer Stems.zip",
    "car": "Car Ride — London Acid Warehouse Stems.zip",
    "figures": "Figures Live PA (Dragon & Djembe) Stems.zip",
    "room": "VirtualiTea 1992 (Late Night Lab) Stems.zip",
    "hand": "First Touch (1992 Virtual Hand) Stems.zip",
    "ogre_gallery": "OGRE & PRISM — Ambient Cauldron Garden Stems.zip",
    "slabs": "1996 Slab World Stems.zip",
    "monolith": "Monolith — Cauldron Fire Ritual Stems.zip",
    "temple": "Temple of the Orb — Kundalini Psybient Stems.zip",
    "castle": "Fairy-tale Castle Stems.zip",
    "stairway": "The Stairway — Corridor Between Rooms Stems.zip",
    "squisher": "The Squish Machine (120 BPM Acid Electro) Stems.zip",
    "keyboard": "Soundcheck Booth (120 BPM C Dorian Jam Stems.zip",
}

BITRATE_CFG = {
    "drums": ("1", "64k"),
    "bass": ("1", "64k"),
    "synths": ("2", "96k"),
    "fx": ("2", "80k"),
}

SILENCE_THRESHOLD_DBFS = -60.0


def stem_label(zip_member: str) -> str:
    name = pathlib.Path(zip_member).stem
    parts = name.split(" ", 1)
    if len(parts) == 2 and parts[0].isdigit():
        return parts[1].strip()
    return name.strip()


def _normalized_chunk_rms(chunk: bytes, sampwidth: int) -> float:
    """Compute normalized RMS [0..1] for 8/16/24/32-bit PCM WAV samples."""
    if not chunk:
        return 0.0
    if sampwidth == 1:
        # 8-bit PCM is unsigned [0..255], centered at 128
        n = len(chunk)
        sum_sq = sum(((b - 128) / 128.0) ** 2 for b in chunk)
        return math.sqrt(sum_sq / n) if n else 0.0
    if sampwidth == 2:
        n = len(chunk) // 2
        if n == 0:
            return 0.0
        vals = struct.unpack(f"<{n}h", chunk[: n * 2])
        return math.sqrt(sum((v / 32768.0) ** 2 for v in vals) / n)
    if sampwidth == 3:
        n = len(chunk) // 3
        if n == 0:
            return 0.0
        full = 8388608.0
        sum_sq = 0.0
        for i in range(0, n * 3, 3):
            v = int.from_bytes(chunk[i : i + 3], byteorder="little", signed=True)
            fv = v / full
            sum_sq += fv * fv
        return math.sqrt(sum_sq / n)
    if sampwidth == 4:
        n = len(chunk) // 4
        if n == 0:
            return 0.0
        vals = struct.unpack(f"<{n}i", chunk[: n * 4])
        return math.sqrt(sum((v / 2147483648.0) ** 2 for v in vals) / n)
    return 0.0


def probe_wav_bytes(raw: bytes) -> tuple[float, float]:
    with wave.open(io.BytesIO(raw), "rb") as wf:
        sw = wf.getsampwidth()
        sr = wf.getframerate()
        nf = wf.getnframes()
        dur = nf / sr if sr else 0.0
        peak_rms = 0.0
        if nf > 0 and sr > 0 and sw in (1, 2, 3, 4):
            # Sample up to 1s at 5 fractions across the file
            win = min(nf, sr)
            for frac in (0.15, 0.35, 0.55, 0.75, 0.90):
                wf.setpos(min(int(nf * frac), max(0, nf - win)))
                chunk = wf.readframes(win)
                if chunk:
                    peak_rms = max(peak_rms, _normalized_chunk_rms(chunk, sw))
        peak_dbfs = 20.0 * math.log10(max(peak_rms, 1e-9))
        return dur, peak_dbfs


def encode_bus(input_paths: list[pathlib.Path], out_mp3: pathlib.Path, role: str, dur_sec: float) -> None:
    ac, br = BITRATE_CFG[role]
    fade_out_start = max(0.2, dur_sec - 1.2)
    cmd = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error"]
    for p in input_paths:
        cmd += ["-i", str(p)]
    if len(input_paths) == 1:
        af = f"alimiter=limit=0.95,afade=t=in:st=0:d=0.025,afade=t=out:st={fade_out_start:.3f}:d=1.2"
        cmd += ["-af", af]
    else:
        in_labels = "".join(f"[{i}:a]" for i in range(len(input_paths)))
        fc = (
            f"{in_labels}amix=inputs={len(input_paths)}:normalize=0:dropout_transition=0,"
            f"alimiter=limit=0.95,"
            f"afade=t=in:st=0:d=0.025,"
            f"afade=t=out:st={fade_out_start:.3f}:d=1.2[out]"
        )
        cmd += ["-filter_complex", fc, "-map", "[out]"]
    cmd += [
        "-ar", "44100",
        "-ac", ac,
        "-c:a", "libmp3lame",
        "-b:a", br,
        "-write_xing", "1",
        str(out_mp3),
    ]
    subprocess.run(cmd, check=True)


def main() -> None:
    parser = argparse.ArgumentParser(description="Pack Suno WAV stem ZIPs into 4-bus 3D HRTF MP3 stems.")
    parser.add_argument("--downloads", type=pathlib.Path, default=DEFAULT_DOWNLOADS, help="Directory holding stem ZIPs")
    parser.add_argument("--out", type=pathlib.Path, default=DEFAULT_OUT_ROOT, help="Output directory for packed stems")
    args = parser.parse_args()

    downloads = args.downloads
    out_root = args.out
    out_root.mkdir(parents=True, exist_ok=True)
    manifest: dict[str, dict] = {}
    total_bytes = 0
    total_files = 0

    for room_id, zip_name in ROOM_ZIPS.items():
        zpath = downloads / zip_name
        if not zpath.is_file():
            raise FileNotFoundError(f"Missing ZIP for {room_id}: {zpath}")

        with tempfile.TemporaryDirectory(prefix=f"zippie_{room_id}_") as tmp_str:
            tmp_dir = pathlib.Path(tmp_str)
            stage_dir = tmp_dir / "stage"
            stage_dir.mkdir(parents=True, exist_ok=True)
            active: list[tuple[str, pathlib.Path, float]] = []
            max_dur = 0.0

            with zipfile.ZipFile(zpath, "r") as zf:
                wavs = sorted(n for n in zf.namelist() if n.lower().endswith(".wav"))
                for member in wavs:
                    label = stem_label(member)
                    low = label.lower()
                    if "vocal" in low:
                        continue
                    if room_id == "keyboard" and "keyboard" in low:
                        continue
                    raw = zf.read(member)
                    dur, peak_dbfs = probe_wav_bytes(raw)
                    max_dur = max(max_dur, dur)
                    if peak_dbfs < SILENCE_THRESHOLD_DBFS:
                        continue
                    out_wav = tmp_dir / pathlib.Path(member).name
                    out_wav.write_bytes(raw)
                    active.append((label, out_wav, dur))

            has_fx_native = any(lbl.lower() in ("percussion", "woodwinds") for lbl, _, _ in active)
            buckets: dict[str, list[tuple[str, pathlib.Path, float]]] = {
                "drums": [],
                "bass": [],
                "synths": [],
                "fx": [],
            }
            for lbl, p, dur in active:
                low = lbl.lower()
                if low == "drums":
                    buckets["drums"].append((lbl, p, dur))
                elif low == "bass":
                    buckets["bass"].append((lbl, p, dur))
                elif low in ("percussion", "woodwinds"):
                    buckets["fx"].append((lbl, p, dur))
                elif low == "keyboard" and not has_fx_native:
                    buckets["fx"].append((lbl, p, dur))
                else:
                    buckets["synths"].append((lbl, p, dur))

            active_max_dur = max((d for _, _, d in active), default=0.0)
            stems_meta = []
            staged_mp3s: list[pathlib.Path] = []
            for role in ("drums", "bass", "synths", "fx"):
                items = buckets[role]
                if not items:
                    continue
                out_mp3 = stage_dir / f"{role}.mp3"
                # Keep fade-out & loop length aligned to active room max duration (zero inter-bus loop drift!)
                encode_bus([p for _, p, _ in items], out_mp3, role, active_max_dur)
                staged_mp3s.append(out_mp3)
                sz = out_mp3.stat().st_size
                total_bytes += sz
                total_files += 1
                stems_meta.append({
                    "role": role,
                    "file": f"{room_id}/{role}.mp3",
                    "bytes": sz,
                    "sources": [lbl for lbl, _, _ in items],
                })

            # Atomic-style swap ONLY after all stems for this room encoded successfully
            room_dir = out_root / room_id
            room_dir.mkdir(parents=True, exist_ok=True)
            for old in room_dir.glob("*.mp3"):
                old.unlink()
            for mp3 in staged_mp3s:
                shutil.move(str(mp3), str(room_dir / mp3.name))

            manifest[room_id] = {
                "durationSec": round(active_max_dur, 2),
                "stems": stems_meta,
            }
            summary = ", ".join(f"{s['role']}({s['bytes']/1048576:.2f}MB:{'+'.join(s['sources'])})" for s in stems_meta)
            print(f"[OK] {room_id:13s} {max_dur:5.1f}s -> {summary}")

    manifest_path = out_root / "manifest.json"
    manifest_path.write_text(json.dumps({"version": 1, "rooms": manifest}, indent=2) + "\n", encoding="utf-8")
    print(f"\nDONE: {len(manifest)}/15 rooms, {total_files} MP3 stems, {total_bytes / 1048576:.2f} MB total")
    print(f"Manifest: {manifest_path}")


if __name__ == "__main__":
    main()
