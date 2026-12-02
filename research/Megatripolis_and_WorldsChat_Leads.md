# Megatripolis & Worlds Chat Archival Hunt Findings

**Date:** 1 December 2026  
**Status:** No original Megatripolis 3D nightclub file or Worlds Chat Megatripolis room has surfaced in public archives. Both stay in **Tier C (Research Leads)** and **are not stored in `sources/`**.

---

## 1. *Wired UK* 1.01 (1995) — Full "Doom without Death" Excerpt Verified

Reading the contiguous OCR text from the Internet Archive scan (`eu_Wired-1995-1.01-UK_OCR`, lines 3449–3503) resolves the ambiguity flagged in *Early VR Megatripolis Software Traces*:

- **What it was:** A networked **Doom WAD** built by **Martin Kavanagh** and **Adrian Clint** replicating **Megatripolis at London's Heaven**, including the **VirtualiTea Room** with a virtual computer screen running Doom inside Doom.
- **Details reported by James Bloom:** Ambiguous words floated in front of club doorways, invisible barriers sat on the dancefloor, the chainsaw was replaced with a spliff, and visitors could bounce around behind invisible barriers on networked PCs.
- **Newly recovered breadcrumb (from lines 3499–3502):**
  - URL printed in the 1995 article: `http://www.demon.co.uk/drd/shamen/vtroom/vtroom.html` *(OCR: `h ttp:f/ww w, demon. co. uk/drd/sh a men/vtroom/vtroomMmL`)*
  - Email printed in the 1995 article: `mark@cogsci.demon.co.uk` *(OCR: `To offer a wad, e-mail mank@cogcenAemon xo.uk — James Bloom`)*

### Checks run (all returned 0 Megatripolis/VirtualiTea files)
- **Doomworld `/idgames` API:** queried `megatripolis` and `kavanagh` (`0` results).
- **Internet Archive search:** queried `(megatripolis OR virtualitea OR "martin kavanagh" OR "adrian clint") AND wad` (`0` results), and `vtroom OR virtualitea` (`0` club matches).
- **ibiblio REND386 `list-archive` (1.8 MB):** `0` hits for `Megatripolis`, `VirtualiTea`, `Kavanagh`, `Adrian Clint`, `nightclub`, `Sean Clark`, or `Zippie`.
- **Cuttlefish (`hci93vr`, `nemeton`):** no downloadable `.wld`/`.wrl`/`.wad` club files linked from the preserved root pages.

---

## 2. Worlds Chat / WorldsPlayer (`files.worlio.com` & Internet Archive)

- **What exists online:**
  - `https://files.worlio.com/archives/worldschat/software/` preserves Worlds Inc. client builds (`WCHAT06C.EXE`, `WCHAT07C.EXE`, `WChat0.8b.exe`, `WChat0.9.iso`, `WChatGold1.1b.iso`, etc.) and `extras/` (`AvatarViewer/`, `WChat-src.zip`, etc.).
  - `https://files.worlio.com/archives/worldsplayer/worlds/` preserves `114` world directories (including `Club/`, `RedClub/`, `WorldsChat/`, `GroundZero/`). `Metap/` is empty. None of the directory names is `Megatripolis` or `VirtualiTea`.
  - Per Worlds Chat fandom/wiki sources, *Club Kiwi* was built later (2016–2018 by Crowsmold) as a reconstruction of *Ground Zero*.
- **Why Worlds Chat files are NOT stored in this repo:**
  - Worlds Chat / WorldsPlayer installers, `WChat-src.zip`, and world packs are **closed-source proprietary Worlds Inc. / third-party files** without an open-source redistribution license, so storing them in a public MIT GitHub repo is not fair game.
  - Under [Zippieland_Scoping_Spec.md](../Zippieland_Scoping_Spec.md) §8.3, Jeffrey's rainbow tie-dye T-shirt memory is reserved as a `NEW` homage avatar rather than claimed as a recovered file unless dated evidence surfaces.

---

## 3. Next High-Value Leads (Human / Offline Archives)

1. Check Wayback Machine manually in a browser for `demon.co.uk/drd/shamen/vtroom/vtroom.html` and `oneworldnet.co.uk` (automated CDX probes timed out on `demon.co.uk`).
2. Reach out to **Sean Clark** (`cuttlefish.org`), **Martin Kavanagh / Adrian Clint**, and **Mark** (`cogsci.demon.co.uk` era) for any surviving local backups of the VirtualiTea Doom WAD.
3. Ask the **Worlio / `r/worldsonline`** community directly whether any 1995–1996 UK club room or rainbow tie-dye avatar exists in private client caches.
