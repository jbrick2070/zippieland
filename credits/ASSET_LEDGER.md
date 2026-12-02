# Zippieland Asset Ledger

**Updated:** 1 December 2026  
**Machine-readable ledger:** [ASSET_LEDGER.csv](ASSET_LEDGER.csv)  
**Extracted license notices:** [notices/](notices/)  
**Policy:** Only assets with clear open-source, public-domain, or explicit author permission are stored in `sources/`. Assets lacking a clear license or restricted against commercial use stay **cataloged only** until permission is granted.

## Storage summary

| Directory | Files | Size | Boundary |
|---|---:|---:|---|
| `sources/rend386/scuba/` | 42 | 100,603 B | Tier A (per brief; awaiting `SCUBA.txt` from `source.zip`) |
| `sources/rend386/figures/` | 68 | 101,559 B | Tier A (keep `.FIG` header notices intact) |
| `sources/rend386/car/` | 28 | 91,939 B | Tier A (explicit modify & upload permission) |
| `sources/rend386/rend386_core/` | 148 | 1,470,488 B | Tier A (freeware w/ attribution + PD `PRISM.C`) |
| `sources/rend386/wld2vrml/` | 37 | 1,522,132 B | Tier A (freeware converter + `SAMPLE.ZIP`) |
| `sources/rend386/ogre/` | 154 | 481,173 B | Tier A (freeware; 22 franchise-IP files excluded) |
| `sources/rend386/avril_gpl/` | 39 | 882,259 B | Quarantined `GPL-2.0` (do not mix into non-GPL code) |
| `sources/web3d_vrml2sourcebook/` | 1171 | 19,045,352 B | Tier A (Web3D BSD-3; review bundled JPG/WAV media) |
| `sources/archival_unaltered_only/` | 5 | 109,261 B | Unaltered redistribution only (do not modify) |
| `credits/notices/` | 12 | 39,328 B | Verbatim license & notice records |
| **Total** | **1704** | **23,844,094 B (22.74 MB)** | |

## 1. Stored & Cleared for v1 / Tooling (Tier A)

| ID | Asset | Creator | License / Terms | SHA-256 (prefix) | Local Path |
|---|---|---|---|---|---|
| `rend386-scuba` | Virtual SCUBA (37 PLG, 3 WLD) | Dennis McKenzie | SCUBA.WLD:304-306: feel free to add/modify; redistribute modified form only with acknowledgement of author (commercial store release unspecified) | `68c875fc7642c089...` | `sources/rend386/scuba/` |
| `rend386-figures` | Figures: 3DMan, Robot, Dragon (51 PLG, 3 FIG, 5 ANI) | Dennis McKenzie | Free to use and distribute provided embedded .FIG copyright notices remain intact | `9b3615820cf60e95...` | `sources/rend386/figures/` |
| `rend386-car` | Car Ride (CAR.WLD, 3 FIG, 22 PLG) | James F. Moon-Dupree | Explicitly permits modification and redistribution (CAR/README.TXT) | `c2997d84584cabed...` | `sources/rend386/car/` |
| `rend386-demo4` | REND386 v4.10 Demo + Format Docs + ROOM5.WLD | Dave Stampe & Bernie Roehl | Freeware w/ attribution (Dave Stampe & Bernie Roehl) | `548cac094e857289...` | `sources/rend386/rend386_core/demo4.zip` |
| `rend386-devel5` | REND386 v5 Source & Docs | Dave Stampe & Bernie Roehl | WPARSE.C/STATMACH.C: public-domain/freeware ok; commercial endeavours MUST contact Bernie Roehl & Dave Stampe | `463dbf01747cbd0a...` | `sources/rend386/rend386_core/devel5.zip` |
| `rend386-prims` | REND386 Geometric Primitives (PRIMS.IRT + 6 PLGs) | Bernie Roehl | Bernie Roehl REND386 distribution | `519d9c9814ca6b86...` | `sources/rend386/rend386_core/prims.zip` |
| `rend386-prism` | PRISM v1.1 Generator + Portico FIG/PLGs | Chris Hand | Public Domain (PRISM.C header, Chris Hand 1992) | `db098d4be32a1095...` | `sources/rend386/rend386_core/prism.zip` |
| `rend386-plgstars` | PLGStars Starfield Generator | Bernie Roehl | Written by Bernie Roehl (REND386 utils) | `f8a8b5375a56d759...` | `sources/rend386/rend386_core/plgstars.zip` |
| `rend386-wld2vrml` | WLD2VRML v1.0 Converter + SAMPLE.ZIP | Bernie Roehl | Freeware ("given away for free", Bernie Roehl Aug 1995) | `0d30e74102cba14f...` | `sources/rend386/wld2vrml/wld2vrml.zip` |
| `rend386-ogre-src` | OGRE 5.0 C++ Source & Docs + COLOR.DOC | David Boeren | Freeware ("OGRE is free, and will stay free forever", David Boeren) | `077cc34c9f52f93a...` | `sources/rend386/ogre/ogr50src.zip` |
| `rend386-avril-gpl` | AVRIL 2.0 Engine Source + SAMPLE/ World | Bernie Roehl (fixes by Devil Master) | GNU GPL v2 (Bernie Roehl March 1999; Devil Master compile fixes) | `d3e9a23b1c541a19...` | `sources/rend386/avril_gpl/avrildevil.zip` |
| `web3d-vrml2sourcebook` | Web3D VRML 2 Sourcebook & SIGGRAPH 98 Course (418 scenes, 213 originals, textures, audio) | David R. Nadeau, Andrea L. Ames, John L. Moreland, Michael M. Heck; trans. Don Brutzman | Web3D Consortium Open-Source License (BSD 3-Clause) | `source_zip_sha25...` | `sources/web3d_vrml2sourcebook/` |
| `local-vr-archaeology-source` | VR Archaeology Unearthed player & licenses (SCUBA.txt, FIGURES.txt, web3d-provenance.json) | Jeffrey (Zippieland) | MIT (app) + bundled notices | `` | `(pending)` |

## 2. Stored Unaltered-Only (Do Not Modify Without Permission)

| ID | Asset | Creator | License / Terms | SHA-256 (prefix) | Local Path |
|---|---|---|---|---|---|
| `rend386-kingme` | King Me (244 files: KINGME.WLD, QUEST/) | Dennis McKenzie | All rights reserved; freely distributable ONLY in unaltered form with README.1ST | `12044cfb68eafd9e...` | `sources/archival_unaltered_only/kingme/kingme.zip` |
| `rend386-chess` | Virtual Chessboard (CHESS.WLD + 7 PLGs) | Todd Porter | Freely distributable ONLY if ident lines remain and it remains unmodified | `ea247ccf5e7407ba...` | `sources/archival_unaltered_only/chess/chess.zip` |

## 3. Cataloged Only — Needs Rights Confirmation (Tier B, NOT in repo)

| ID | Asset | Creator | Status / Reason | Source URL |
|---|---|---|---|---|
| `tierb-dzzyland` | DZZYLAND (AOL Community World #1) | Chris Campbell, Dennis McKenzie, Galba, Jon Neill, Steph46031 | No explicit open license inside zip; Campbell blog marks content All Rights Reserved | https://www.ibiblio.org/pub/academic/computer-science/virtual-reality/rend386/worlds/dzzyland.zip |
| `tierb-octopus-garden` | Octopus Garden + 11 UW HITL VRML 1.0 Worlds | Meredith Bricken / UW HITL | No explicit redistribution/modification license on HITL pages or WRL header | https://www.hitl.washington.edu/vrml/archive/ |
| `tierb-valley` | Rend386 Valley | Dennis McKenzie | No license notice included in archive or wlds.txt | https://www.ibiblio.org/pub/academic/computer-science/virtual-reality/rend386/worlds/valley.zip |
| `tierb-fair` | Buildings at Fairground (MW.WLD) | IMPART | No license statement in MW.WLD | https://www.ibiblio.org/pub/academic/computer-science/virtual-reality/rend386/worlds/fair.zip |
| `tierb-dactyl` | Dactyl Tribute (DACTYL.WLD) | Todd Porter | Header says "May be freely distributed", but depicts Virtuality Dactyl Nightmare IP | https://www.ibiblio.org/pub/academic/computer-science/virtual-reality/rend386/plgfiles/dactyl.zip |
| `tierb-chopper` | Helicopter (CHOPPER.WLD) | Ed Schindler | No license header | https://www.ibiblio.org/pub/academic/computer-science/virtual-reality/rend386/plgfiles/choppe.zip |
| `tierb-multi` | Deck Chairs (L_MULTI.WLD) | Ed Schindler | No license header | https://www.ibiblio.org/pub/academic/computer-science/virtual-reality/rend386/plgfiles/multi.zip |
| `tierb-x29a` | X-29A Jet (X29A.WLD) | Unknown | No license header | https://www.ibiblio.org/pub/academic/computer-science/virtual-reality/rend386/plgfiles/x29plg.zip |
| `tierb-al4bet` | Virtual Alphabet (AKDEMO.WLD) | Andrew Kunze | No explicit license statement in READ.ME | https://www.ibiblio.org/pub/academic/computer-science/virtual-reality/rend386/plgfiles/al4bet.zip |
| `tierb-amn` | Amnesia Building + Checker 1.0 | Todd Porter | No explicit license statement in READ.ME | https://www.ibiblio.org/pub/academic/computer-science/virtual-reality/rend386/plgfiles/amn.zip |
| `tierb-ncad` | NorthCad 3D PLG Objects | Todd Porter | No explicit license statement in NCADREAD.ME | https://www.ibiblio.org/pub/academic/computer-science/virtual-reality/rend386/plgfiles/ncad.zip |
| `tierb-sega3d` | Sega 3D Shutter Circuit VR Model | Todd Porter | No explicit license statement in READ.ME | https://www.ibiblio.org/pub/academic/computer-science/virtual-reality/rend386/plgfiles/sega3d.zip |
| `tierb-2mrobo` | 2Morrow Industrial Robot Sim | Todd Porter & Joe Chicago | Commercial 2Morrow demo; no open redistribution grant | https://www.ibiblio.org/pub/academic/computer-science/virtual-reality/rend386/demos/2mrobo.zip |
| `tierb-mobius` | Mobius Strip Generator | John T. Bell | No explicit license notice in MOBIUS.C/DOC | https://www.ibiblio.org/pub/academic/computer-science/virtual-reality/rend386/utils/mobius.zip |
| `tierb-soccer` | Soccer Ball Generator | John T. Bell | No explicit license notice in SOCCER.C/DOC | https://www.ibiblio.org/pub/academic/computer-science/virtual-reality/rend386/utils/soccer.zip |
| `tierb-formla` | 3D Formula Visualizer (CALC.CPP) | Mark T. Pflaging | Copyright 1992 Mark T. Pflaging; no redistribution license | https://www.ibiblio.org/pub/academic/computer-science/virtual-reality/rend386/utils/formla.zip |
| `tierb-cuttlefish` | Cuttlefish / Nemeton / Sean Clark Megatripolis Ephemera | Sean Clark / mixed | Site notice: "copyright Sean Clark unless otherwise stated; archival materials may be of mixed ownership" | https://cuttlefish.org/archive/seanclark2020/virtual-reality.html |

## 4. Excluded / Do Not Use (Commercial / Non-Commercial / Third-Party IP)

| ID | Asset | Creator | Status / Reason | Source URL |
|---|---|---|---|---|
| `reject-vr386` | VR-386 Engine & Bundle (vr386.zip) | Dave Stampe | COPYRITE.H restricts commercial use ("all commercial endeavours MUST contact Dave Stampe"). Kept out of repo. | https://devilmaster.altervista.org/vr386.zip |
| `reject-r386w` | Devil Master R386 Worlds Bundle (r386w.zip) | Various / Waite Group Press | Contains Copyright 1993 Waite Group Press book worlds (WAITWRLD.WLD, ROIDS.WLD, COURT.WLD, BASE.WLD, POOL.WLD, TTOY.WLD). Rejected. | https://devilmaster.altervista.org/r386w.zip |
| `reject-btmate3` | Beta Test MATE Chess (btmate3.zip) | VRontier Worlds | Expired commercial beta software. Rejected. | https://www.ibiblio.org/pub/academic/computer-science/virtual-reality/rend386/applications/btmate3.zip |
| `reject-vnc` | VNC: Virtual Nightclub (1997 CD-ROM) | Philips / Prospect Project / Olaf Wendt | Commercial release; reference only. Do not extract or ship assets. | https://www.olafwendt.com/portfolio-90s/ |
| `reject-doom-iwad` | Commercial Doom IWAD / unverified Heaven WAD | id Software / Kavanagh & Clint | Never ship id Software IWAD assets; use Freedoom (BSD-3) only if custom cleared WAD is found. | https://archive.org/stream/eu_Wired-1995-1.01-UK_OCR/Wired-1995-1.01-UK_OCR_djvu.txt |
| `reject-ogre-ip` | OGRE 5.0 Franchise Models (10 prefixes) | David Boeren / contributors | Excluded 1701, NCC1701A, KLINGON, LUXO, WILEY, CHESHIRE, MALHAVOK, DACTYL, DACTWLD, VWBUG for third-party IP. | https://www.ibiblio.org/pub/academic/computer-science/virtual-reality/rend386/ogre/ogr50obj.zip |

## 5. Immediate follow-ups from the treasure hunt

1. **Drop `source.zip` from `vr-archaeology-unearthed.flux-us.chatgpt.site` into the workspace** (direct automated HTTP returned `401 Unauthorized`). That gives us your MIT player code, `licenses/SCUBA.txt`, `licenses/FIGURES.txt`, and `assets/web3d-provenance.json`.
2. **Review bundled Web3D media (`fire.jpg`, `stone2.jpg`, `tone1.wav`, etc.)** before reusing them commercially or in *MegaZippieland* (BSD-3 explicitly covers the models and archive; per-file third-party photo/audio origin is not broken out in the archive metadata).
3. **Rights outreach for top Tier B worlds:** Chris Campbell & collaborators (`DZZYLAND`), UW HITL (`Octopus Garden`), Dennis McKenzie (`Valley`, and modification permission for `King Me`), and Sean Clark (`cuttlefish.org` / Nemeton Megatripolis ephemera).
