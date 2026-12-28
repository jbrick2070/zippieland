# Codex Astra — QA Review #23

## 🟢 Verdict — GO with minor fixes

| Category | Score |
|---|---:|
| 20m — Cathedral Crescendo | **9.5/10** |
| 20n — Archival Silence | **9.2/10** |
| Choreography & Emotion | **9.3/10** |
| Archival Purity | **9.7/10** |

The illuminated cathedral dissolving into four fragile, decades-old artifacts is genuinely moving. Metalman's raised arm gives the finale a wonderfully human quality. The shortened dock fits beautifully at 1440px.

The QA report confirms `midnight_performance_proven`, zero console/page errors, and zero sampled Squishee emissivity.

## 🔍 Findings

- **Restoration bug** — At `museum-in-the-gap.js:2182`, `applyHousingAlpha()` restores materials without updating `housingFade.alpha`. Expect a potential brightness flash followed by continued fading. Synchronize both values. QA samples too late to catch this.
- **Rhythm accuracy** — Act IV's car bounce and whale swim retain independent frequencies. Derive their crescendo motion from the shared Heartbeat phase for genuine synchronization.
- **Hotkey edge case** — Holding B repeatedly restarts the performance. Guard against `e.repeat`.
- **Finale framing** — 20n is beautiful, although the whale almost disappears. A gentle camera push-in would help. Also, QA explicitly enables chrome-free Photo Mode, so ordinary playback won't automatically reproduce this composition.

## 🌟 Sprint 24 — “The Midnight Encore”

**Cost: 0 Meshy credits.**

Let visitors conduct their own cathedral orchestra.

After the finale, pressing B again unlocks an interactive encore. Each relic responds to a numbered key or VR selection with its signature movement, spatial chime and colored floor ripple. Record eight seconds of visitor gestures, then have the cathedral replay their composition in harmony.

Award a **MIDNIGHT MAESTRO** passport stamp and have the Hub curator bow upon their return.

Give visitors the joy of becoming part of the museum's history.

**Budget preserved — 2,629 credits remaining.**