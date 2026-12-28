# Astra Design Consult #30 — The Symphony of Thirty

**The Hub becomes the instrument.** Thirty gestures of light culminate in a golden coronation.

### 1. Activation
- **Y** — s**Y**mphony. Press again to cancel.
- **VR** — hold both tracked controllers 10 cm above headset height for 0.6 seconds (headset-relative coordinates, since Hub XR rig starts at world `Y = 4.2`). Require lowering before retriggering.

### 2. Performance
`idle → conducting_30 → crown_finale → idle`

- **30 beats**, 90 BPM (`20.0 s` nominal at `1.0x`).
- Thirty instanced golden octahedra, spaced `12°` apart on a horizontal halo (`R = 6.5, y = 11.55, z = -2.2`), illuminating clockwise and remaining lit.
- **↑/↓** or left-controller height controls tempo, clamped to `0.6–1.8×`.
- Mouse / right-controller sweeps queue portal notes for the next beat, accompanied by a perfect fifth. Automatic portal cycling fills silence.
- Exclusive with Orchestra, Duet, Conductor, Maestro, Constellation, and Living Score.

### 3. Procedural 3D Golden Crown
At beat 30, reveal a crown centered at **`(0, 14.5, -2.2)`** directly above the Astrolabe:
- Two gold torus bands (`R = 2.2, tube = 0.09`).
- Ten tapered triangular spires alternating `1.8 / 1.1 m`.
- Ten cyan octahedral jewels + 5 spire tip star sprites.
- 4-second bloom, rotation, Curator bow, synchronized haptics, and graceful fade.
- Dispose all owned geometries, materials, and instances on teardown.

### 4. QA & Screenshot
Assert exactly 30 beats, tempo bounds, cancellation, mutual exclusion, stable GPU counts, and unobstructed Passport/portals.
**`01l_hub_symphony_of_thirty.png`** — beat 30 + `0.8 s`, complete halo, radiant crown, Curator bowing.

### 5. Sprint 31 Seed
**The Eternal Encore** — replay the visitor's thirty-beat performance as a personalized constellation (`0 cr`).

**Budget:** `0` Meshy credits. Hub-only, procedural geometry, archival assets untouched.
