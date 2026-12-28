# Zippieland · QA Review #24
## 🌙 The Midnight Encore — GO

**Sprint 24 earns its place in the museum.** The visitor becomes the composer, and the Curator acknowledges their creation. Exceptional return for zero credits.

| Category | Score | Assessment |
|---|---:|---|
| 20o · Recording | 9.6/10 | Gorgeous magenta impulse and readable timeline. |
| 20p · Replay | 9.4/10 | Gold transition and white-rimmed pips communicate replay beautifully. |
| 01_hub | 9.3/10 | Balanced four-pill passport, albeit tiny at default distance. |
| Interactivity & Delight | 9.8/10 | Recording, harmonization and the ceremonial bow form a satisfying reward loop. |
| Archival Purity | 9.9/10 | Original geometry preserved, diffuse-only Squishee animation respected. |

### Findings

- **Minor bug — Housing state.** `museum-in-the-gap.js:1711` forces housings on without restoring the previous preference. Starting Encore from Artifacts Only can leave the HUD and scene disagreeing.
- **Interaction edge case.** Clicking a reliquary during replay launches its individual demo, cancelling playback and forfeiting the stamp. Ignore relic clicks during replay.
- **QA gap.** The Encore test invokes internal APIs directly, bypassing actual keyboard and pointer wiring. Add one genuine Playwright interaction sequence. The bow is also triggered twice on normal homecoming.

### ⭐ Sprint 25 recommendation — The Maestro’s Constellation

**Cost: 0 cr · Remaining budget: 2,629 cr**

Persist the visitor’s latest composition alongside their stamp. On returning home, transform its colored note sequence into a personal constellation above the Hub. Each star illuminates in recorded rhythm as the Curator conducts the replay.

Click the constellation to hear it again.

**The museum now remembers what you created.**

*Reviewed all four requested source files and three screenshots read-only. Reported automated results were not independently rerun.*