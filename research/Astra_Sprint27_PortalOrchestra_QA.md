# QA Review #27 — The Portal Orchestra

**Verdict: HOLD — one lighting regression before GO.**

| Category | Score |
|---|---:|
| 01i screenshot | 9.2/10 |
| Spectacle & Joy | 9.5/10 |
| Archival Purity | 10/10 |

The thirteen illuminated arches, suspended neon rings and golden curtain-call banner give the museum a genuine sense of celebration. Excellent use of existing assets for zero credits.

### Findings

- **Bug — Fill-light pulses are overwritten.** `festival-hub.js:2388` computes the orchestral intensity, but lines 2547–2551 overwrite it every frame with passport lighting or 1.65. Skip that final lighting loop while `orchestra.active`. Add a mid-wave assertion verifying peak intensity exceeds 7.0. The current restoration assertion passes even when pulses never render.
- **Pitch discrepancy.** `ORCH_NOTES` spans C4–A5 (261.63–880 Hz), one octave above the advertised C3–A4.
- **Visual polish.** In 01i, the golden connecting ribbon is barely distinguishable. A slightly thicker, glowing tube would make the finale more legible.

The O-key guard, ribbon disposal and Hub-only scope look sound. This was a read-only review of the supplied evidence.

### Sprint 28 — My #1 recommendation

**“The Portal Conductor” — 0 Meshy credits**

Let visitors conduct the thirteen portals themselves. Sweep the mouse or VR controller across arches to play their spatial chimes, leaving luminous trails. Record an eight-second performance, then have the Curator replay it in reverse as a magical call-and-response finale.

Keep it entirely in the Hub, with the recovered worlds untouched.

**Budget after Sprint 28: 371/3,000 cr spent · 2,629 cr remaining.**