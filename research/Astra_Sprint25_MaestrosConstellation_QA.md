# QA Review #25 — The Maestro’s Constellation

## 🟢 Verdict — GO

| Category | Score |
|---|---:|
| 01g — Active Constellation | **9.5/10** |
| 01_hub — Resting Composition | **9.2/10** |
| Emotional Arc & Polish | **9.7/10** |
| Archival Purity | **10/10** |

The visitor now leaves a personal signature in the museum’s sky. The magenta crescendo in 01g is particularly beautiful. Relocating the caption beneath the Passport was the right decision, although its lettering remains small at 1440×900.

## Findings

- **Timing bug** — `festival-hub.js:1797–1802` moves the golden spark uniformly by note index, while chimes and flares follow recorded timestamps. With irregular rhythms, the spark visibly trails or anticipates the music. Interpolate between adjacent note timestamps instead.
- **Resource leak** — `syncMaestroSong()` removes previous stars without disposing their geometries and materials. Repeated Hub visits can accumulate GPU resources. Preserve the shared `sparkTex`.
- **QA gap** — The replay assertion calls `triggerMaestroReplay()` directly. Add actual Playwright clicks on both the constellation and caption, and assert all four notes plus the mid-replay wave.

None warrants blocking release. I reviewed the four source files and supplied screenshots read-only. Test results are user-reported.

## 🌠 Sprint 26 — “The Curator’s Duet”

**My #1 recommendation — 0 Meshy credits.**

After the visitor’s constellation finishes, the Curator raises a hand and answers their melody with a second, golden constellation. The visitor can respond using keys 1–4, creating a playful musical conversation across the Hub sky.

Finish with both constellations intertwining, the orbital rings pulsing together, and a synchronized bow.

Keep the duet explicitly contemporary and preserve the original composition untouched.

**Budget remains 371/3,000 credits spent, with 2,629 available.**