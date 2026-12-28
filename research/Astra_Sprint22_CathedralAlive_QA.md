# Codex Astra · QA Review #22
**Sprint 22 — Bring the Cathedral to Life**

## Verdict — 🟡 HOLD

**Visually GO. One reproducible interaction bug prevents full sign-off.** The cathedral has developed a distinctive identity, and the juxtaposition of early polygonal artifacts with elaborate contemporary reliquaries works beautifully.

| Shot | Score | Assessment |
|---|---:|---|
| **20i** Cathedral of Motion | 9.3/10 | Excellent symmetry, architectural rhythm and reflected accent lighting. |
| **20j** Wing 2 Close-Up | 9.5/10 | Reframing succeeds. Both exhibits and plaques breathe comfortably. |
| **20k** The First Body | 9.2/10 | The salute gives this primitive figure remarkable personality. |
| **20l** The Heartbeat | 9.7/10 | Standout shot. The ruby housing and compressed pink center feel made for each other. |
| **20e** Archival Revelation | 9.8/10 | Beautiful restraint. Chrome-free presentation delivers the intended emotional contrast. |
| **Motion & Craft** | **8.5/10** | Creative choreography compromised by gaze retriggering. |
| **Archival Purity** | **9.8/10** | Strong separation of contemporary illumination, housings and archival geometry. |

## Release blocker

**Continuous gaze repeatedly restarts all four demos.**

In `museum-in-the-gap.js:1643–1658`, gaze processing lacks an active-demo guard. Each subsequent dwell resets `w2Demo.elapsed` through `triggerWing2Demo()` at line 1452.

I reproduced this using the actual handler and camera coordinates in an isolated 60 FPS simulation. All four demos restarted at **1.53, 3.05, 4.57 and 6.08 seconds**, never reaching their intended completion.

- Suppress gaze activation during playback and require gaze exit before rearming.
- Add a seven-second continuous-gaze regression test. Current capture assertions at `capture_screenshots.py:521–566` establish movement but miss completion.

## Minor polish

- **20i:** Fit the cathedral title within its cyan border using `measureText()` in `makePlaqueCanvas()`.
- **20j:** METALMAN remains rather dark at its captured idle angle. Bias its resting rotation toward the more expressive demo orientation.
- **20k:** Slightly offset the dedicated camera to prevent the background column intersecting the figure’s silhouette. Lift the lower plaque clear of the toolbar.

## Sprint 23 — *The Midnight Performance*

**My #1 recommendation — 0 Meshy credits.**

Give visitors a conductor’s baton. Trigger a synchronized 24-second cathedral performance using the existing exhibits. The whale sends out a sonar pulse, the roadster answers with headlights, METALMAN marches and salutes, and the Heartbeat brings everything into rhythm. Finish with the entire cathedral dissolving into archival darkness.

Let visitors conduct history.

**Budget:** 371/3,000 spent · **2,629 remaining**.

*Read-only review completed. I inspected all three requested files and five screenshots, and independently reproduced the gaze issue. I did not rerun the full QA suite.*