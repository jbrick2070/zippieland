"""Generate FREE local RTX 5080 ComfyUI Tatami PBR textures for The Museum in the Gap sanctuary.

Synthesizes a seamless 1024x1024 honed rose-plum/obsidian museum limestone slab swatch,
runs the isolated headless ComfyUI Tatami workflow (calm1_api.json) on port 8199,
normalizes the PBR maps (basecolor, normal, roughness, ao), and writes them to:
  commissions/museum-in-the-gap/runtime/textures/
Always terminates the headless ComfyUI process tree in finally:.
"""

import json
import os
import shutil
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

import numpy as np
from PIL import Image

REPO_ROOT = Path(__file__).resolve().parents[2]
SCRATCH = REPO_ROOT / "commissions" / "museum-in-the-gap" / "scratch" / "tatami"
OUT_TEX_DIR = REPO_ROOT / "commissions" / "museum-in-the-gap" / "runtime" / "textures"

COMFY_DIR = Path(r"C:\tmp\mouthlife-3d\tatami-comfy")
COMFY_PY = Path(r"C:\Users\jeffr\Documents\ComfyUI\.venv\Scripts\python.exe")
WORKFLOW_JSON = Path(r"C:\tmp\mouthlife-3d\in\calm1_api.json")
MODELS_BASE = "C:/tmp/mouthlife-3d/models/"
PORT = 8197
API = f"http://127.0.0.1:{PORT}"
TAG = "gap_marble"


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
        proc.wait(timeout=10)
    except subprocess.TimeoutExpired:
        proc.kill()


def tileable_fbm(res: int, seed: int = 42, octaves: int = 5) -> np.ndarray:
    """Periodic Fourier-domain FBM noise guaranteed 100% seamlessly tileable."""
    rng = np.random.default_rng(seed)
    acc = np.zeros((res, res), dtype=np.float32)
    yy, xx = np.meshgrid(np.arange(res), np.arange(res), indexing="ij")
    for o in range(octaves):
        freq = 2 ** (o + 1)
        amp = 0.55 ** o
        # Generate smooth low-freq periodic grid via random complex harmonics
        grid = np.zeros((freq, freq), dtype=np.float32)
        grid = rng.standard_normal((freq, freq)).astype(np.float32)
        tile = np.asarray(Image.fromarray(grid, mode="F").resize((res, res), Image.BICUBIC))
        # Periodic blend across wrap seam via shifted copy
        acc += amp * (0.5 * tile + 0.5 * np.roll(np.roll(tile, res // 2, axis=0), res // 2, axis=1))
    # Enforce exact periodic continuity using cosine-domain FFT lowpass blend
    spec = np.fft.rfft2(acc)
    fy = np.fft.fftfreq(res)[:, None] * res
    fx = np.fft.rfftfreq(res)[None, :] * res
    r = np.sqrt(fx * fx + fy * fy)
    mask = np.exp(-(r / (res * 0.18)) ** 2)
    smooth = np.fft.irfft2(spec * mask, s=(res, res)).astype(np.float32)
    # Fine grain layer (periodic white noise gently low-passed)
    grain_raw = rng.standard_normal((res, res)).astype(np.float32)
    g_spec = np.fft.rfft2(grain_raw)
    g_mask = np.exp(-(r / (res * 0.35)) ** 2)
    grain = np.fft.irfft2(g_spec * g_mask, s=(res, res)).astype(np.float32)

    smooth = (smooth - smooth.min()) / max(smooth.max() - smooth.min(), 1e-6)
    grain = (grain - grain.min()) / max(grain.max() - grain.min(), 1e-6)
    return np.clip(0.84 * smooth + 0.16 * grain, 0.0, 1.0)


def synthesize_seamless_marble(path: Path, res: int = 1024) -> None:
    """Synthesize a honed rose-plum/obsidian museum limestone slab swatch."""
    y, x = np.meshgrid(
        np.linspace(0, 2 * np.pi, res, endpoint=False, dtype=np.float32),
        np.linspace(0, 2 * np.pi, res, endpoint=False, dtype=np.float32),
        indexing="ij",
    )
    n1 = tileable_fbm(res, seed=1992, octaves=5)
    n2 = tileable_fbm(res, seed=1997, octaves=4)
    # Elegant diagonal periodic mineral veining
    phase = 2.0 * x + 1.0 * y + 5.2 * n1 + 1.8 * n2
    vein = np.abs(np.sin(phase))
    fine_vein = np.power(1.0 - vein, 7.0)
    broad_cloud = 0.5 + 0.5 * np.sin(x - y + 3.5 * n2)

    # Subtle ashlar slab joints (2x2 large museum flagstones, perfectly periodic)
    px = np.arange(res)
    dist_x = np.minimum(px % (res // 2), (res // 2) - (px % (res // 2)))
    dist_y = np.minimum(px % (res // 2), (res // 2) - (px % (res // 2)))
    grout_x = np.exp(-(dist_x / 2.2) ** 2)[None, :]
    grout_y = np.exp(-(dist_y / 2.2) ** 2)[:, None]
    grout = np.clip(np.maximum(grout_x, grout_y), 0.0, 1.0)

    # Rose-plum / deep obsidian palette matching Zippieland's Museum in the Gap
    base_dark = np.array([0.23, 0.16, 0.24], dtype=np.float32)
    base_mid = np.array([0.41, 0.29, 0.37], dtype=np.float32)
    vein_col = np.array([0.66, 0.56, 0.62], dtype=np.float32)
    gold_fleck = np.array([0.74, 0.64, 0.50], dtype=np.float32)
    grout_col = np.array([0.11, 0.08, 0.13], dtype=np.float32)

    mix_t = np.clip(0.55 * n1 + 0.45 * broad_cloud, 0.0, 1.0)[..., None]
    rgb = base_dark * (1.0 - mix_t) + base_mid * mix_t
    rgb = rgb * (1.0 - 0.52 * fine_vein[..., None]) + vein_col * (0.52 * fine_vein[..., None])
    gold_mask = np.clip((n2 - 0.78) * 3.2, 0.0, 1.0) * fine_vein
    rgb = rgb * (1.0 - 0.4 * gold_mask[..., None]) + gold_fleck * (0.4 * gold_mask[..., None])
    # Subtle micro-grain
    rgb += (n2[..., None] - 0.5) * 0.04
    rgb = rgb * (1.0 - 0.72 * grout[..., None]) + grout_col * (0.72 * grout[..., None])
    rgb = np.clip(rgb, 0.0, 1.0)
    Image.fromarray(np.round(rgb * 255).astype(np.uint8), mode="RGB").save(path)


def api_get(endpoint: str):
    with urllib.request.urlopen(API + endpoint, timeout=30) as r:
        return json.load(r)


def find_latest(folder: Path, prefix: str) -> Path:
    hits = sorted(folder.glob(f"{prefix}_*.png"))
    if not hits:
        raise FileNotFoundError(f"Missing Tatami output matching {prefix}_*.png in {folder}")
    return hits[-1]


def to01(path: Path, mode=None) -> np.ndarray:
    im = Image.open(path)
    if mode:
        im = im.convert(mode)
    a = np.asarray(im)
    return a.astype(np.float32) / (65535.0 if a.dtype == np.uint16 else 255.0)


def save01(arr: np.ndarray, path: Path, mode: str = None) -> None:
    arr = np.clip(arr, 0.0, 1.0)
    img = Image.fromarray(np.round(arr * 255).astype(np.uint8), mode=mode)
    img.save(path)


def resize01(arr: np.ndarray, res: int = 1024) -> np.ndarray:
    if arr.shape[0] == res and arr.shape[1] == res:
        return arr
    if arr.ndim == 2:
        return np.asarray(Image.fromarray(arr, mode="F").resize((res, res), Image.LANCZOS))
    return np.dstack([resize01(arr[..., c], res) for c in range(arr.shape[2])])


def remap_band(arr: np.ndarray, lo: float, hi: float) -> np.ndarray:
    p2, p98 = np.percentile(arr, [2, 98])
    t = np.clip((arr - p2) / max(p98 - p2, 1e-4), 0.0, 1.0)
    return lo + t * (hi - lo)


def main() -> int:
    if not COMFY_DIR.exists() or not COMFY_PY.exists() or not WORKFLOW_JSON.exists():
        raise FileNotFoundError(
            f"ComfyUI Tatami prerequisites missing: dir={COMFY_DIR.exists()}, py={COMFY_PY.exists()}, wf={WORKFLOW_JSON.exists()}"
        )

    for d in ("in", "out", "temp", "user"):
        (SCRATCH / d).mkdir(parents=True, exist_ok=True)
    OUT_TEX_DIR.mkdir(parents=True, exist_ok=True)

    models_yaml = SCRATCH / "models.yaml"
    models_yaml.write_text(
        f"""tatami_models:
  base_path: {MODELS_BASE}
  vae: vae
  diffusion_models: diffusion_models
  loras: loras
  embeddings: embeddings
""",
        encoding="utf-8",
    )

    swatch_path = SCRATCH / "in" / f"{TAG}.png"
    synthesize_seamless_marble(swatch_path, res=1024)
    print(f"Synthesized seamless museum limestone swatch: {swatch_path}", flush=True)

    # Prepare Tatami API graph
    g = json.loads(WORKFLOW_JSON.read_text(encoding="utf-8"))
    g["99"]["inputs"]["image"] = f"{TAG}.png"
    for node, kind in (("66", "roughness"), ("69", "basecolor"), ("79", "ao"), ("82", "height"), ("91", "normal")):
        g[node]["inputs"]["filename_prefix"] = f"tatami/{TAG}_{kind}"

    log_path = SCRATCH / "comfy.log"
    log_f = open(log_path, "wb")
    env = dict(os.environ, PYTHONDONTWRITEBYTECODE="1")
    cmd = [
        str(COMFY_PY), "-B", "main.py",
        "--listen", "127.0.0.1",
        "--port", str(PORT),
        "--disable-auto-launch",
        "--disable-all-custom-nodes",
        "--offline",
        "--extra-model-paths-config", str(models_yaml),
        "--output-directory", str(SCRATCH / "out"),
        "--input-directory", str(SCRATCH / "in"),
        "--temp-directory", str(SCRATCH / "temp"),
        "--user-directory", str(SCRATCH / "user"),
        "--database-url", f"sqlite:///{(SCRATCH / 'user').as_posix()}/comfyui.db",
        "--preview-method", "none",
    ]
    proc = subprocess.Popen(cmd, cwd=str(COMFY_DIR), stdout=log_f, stderr=subprocess.STDOUT, env=env)
    try:
        t0 = time.time()
        while True:
            if proc.poll() is not None:
                log_f.close()
                tail = log_path.read_text(encoding="utf-8", errors="replace")[-2500:]
                raise RuntimeError(f"ComfyUI exited early (code {proc.returncode}):\n{tail}")
            try:
                api_get("/system_stats")
                break
            except Exception:
                if time.time() - t0 > 120:
                    raise TimeoutError("ComfyUI startup timed out after 120s")
                time.sleep(1.0)
        print(f"[TATAMI READY] {time.time() - t0:.1f}s on port {PORT}", flush=True)

        req = urllib.request.Request(
            API + "/prompt",
            data=json.dumps({"prompt": g}).encode("utf-8"),
            headers={"Content-Type": "application/json"},
        )
        t1 = time.time()
        try:
            pid = json.load(urllib.request.urlopen(req, timeout=30))["prompt_id"]
        except urllib.error.HTTPError as e:
            raise RuntimeError(f"ComfyUI prompt rejected: {e.read().decode(errors='replace')[:2000]}")
        print(f"[TATAMI SUBMITTED] prompt_id={pid}", flush=True)

        while True:
            h = api_get(f"/history/{pid}")
            if pid in h:
                st = h[pid].get("status", {})
                if st.get("status_str") != "success":
                    raise RuntimeError(f"Tatami failed: {json.dumps(st)[:2000]}")
                print(f"[TATAMI DONE] {time.time() - t1:.1f}s", flush=True)
                break
            if time.time() - t1 > 600:
                raise TimeoutError("Tatami inference timed out after 600s")
            time.sleep(2.0)
    finally:
        kill_proc_tree(proc)
        if not log_f.closed:
            log_f.close()

    # Export clean normalized 1024x1024 PBR maps to runtime/textures/
    tat_dir = SCRATCH / "out" / "tatami"
    base_raw = resize01(to01(find_latest(tat_dir, f"{TAG}_basecolor"), mode="RGB"), 1024)
    norm_raw = resize01(to01(find_latest(tat_dir, f"{TAG}_normal"), mode="RGB"), 1024)
    rough_raw = resize01(to01(find_latest(tat_dir, f"{TAG}_roughness")), 1024)
    ao_raw = resize01(to01(find_latest(tat_dir, f"{TAG}_ao")), 1024)
    if rough_raw.ndim == 3:
        rough_raw = rough_raw[..., 0]
    if ao_raw.ndim == 3:
        ao_raw = ao_raw[..., 0]

    # Blend 55% Tatami albedo with 45% curated swatch hue so palette stays harmoniously rose-plum
    swatch_f = to01(swatch_path, mode="RGB")
    base_final = np.clip(0.55 * base_raw + 0.45 * swatch_f, 0.0, 1.0)

    # Normalize OpenGL tangent-space normal vectors cleanly
    vn = norm_raw * 2.0 - 1.0
    vn[..., 2] = np.abs(vn[..., 2]) + 1e-4
    vn /= np.linalg.norm(vn, axis=-1, keepdims=True) + 1e-6
    norm_final = vn * 0.5 + 0.5

    # Remap roughness into honed museum stone band [0.22, 0.56]
    rough_final = remap_band(rough_raw, 0.22, 0.56)
    ao_final = np.clip(ao_raw, 0.25, 1.0)

    save01(base_final, OUT_TEX_DIR / f"{TAG}_basecolor.png", mode="RGB")
    save01(norm_final, OUT_TEX_DIR / f"{TAG}_normal.png", mode="RGB")
    save01(rough_final, OUT_TEX_DIR / f"{TAG}_roughness.png", mode="L")
    save01(ao_final, OUT_TEX_DIR / f"{TAG}_ao.png", mode="L")

    print(f"Exported 4 Tatami PBR maps to {OUT_TEX_DIR}")
    for name in ("basecolor", "normal", "roughness", "ao"):
        p = OUT_TEX_DIR / f"{TAG}_{name}.png"
        print(f"  {p.name}: {p.stat().st_size} bytes")
    return 0


if __name__ == "__main__":
    sys.exit(main())
