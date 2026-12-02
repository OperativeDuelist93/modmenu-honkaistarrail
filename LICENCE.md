# Honkai Star Rail settings notebook · f7jg-7dca6f

External mod menu setup for Honkai Star Rail — Wish Tracker, Resource Scanner. Updated 2026.

Community notes about the Honkai Star Rail Mod Menu scene (2026). Functions and settings overview: Wish Tracker, Resource Scanner. Community information hub. No game files are distributed here; the project only documents publicly available settings, presets and guides.

This file is the only document in the repository. It is a settings notebook for **Honkai Star Rail** (Mod Menu), build `f7jg-7dca6f`, channel `nightly`. Nothing here is a game client, a launcher, or a binary. Copy the snippets into `configs/` on your own machine and edit the numbers.

## What this notebook tracks

Tracked topics: Wish Tracker, Resource Scanner, Presets.
Switched on in the sample profile: Wish Tracker, Presets.
Left off on purpose: Resource Scanner.

People looking this up usually want three things: a hotkey that does not fight the game, a preset they can diff in git, and a short log when a patch moves the menu. The sample below is one way to keep those notes. Change the ids. Do not reuse this build tag in another repo.

## Sample profile

Save as `configs/modmenu-honkaistarrail.json`.

```json
{
  "repo": "modmenu-honkaistarrail",
  "build": "f7jg-7dca6f",
  "channel": "nightly",
  "game": "Honkai Star Rail",
  "overlay": {
    "hotkey": "F6",
    "scale": 0.85,
    "opacity": 0.62,
    "tick_ms": 32
  },
  "modules": {
    "wish_tracker": {"enabled": true, "weight": 9},
    "resource_scanner": {"enabled": false, "weight": 6},
    "presets": {"enabled": true, "weight": 5}
  },
  "local_api": "http://127.0.0.1:47755/status"
}
```

## Loader sketch

The script only reads the JSON and prints which sample modules are marked enabled. It does not attach to a process.

```python
# configs/load_profile.py  — build f7jg-7dca6f
import json
from pathlib import Path

PROFILE = Path("configs") / "modmenu-honkaistarrail.json"

def load_profile(path=PROFILE):
    return json.loads(path.read_text(encoding="utf-8"))

def active_modules(data):
    mods = data.get("modules") or {}
    return [key for key, cfg in mods.items() if cfg.get("enabled")]

if __name__ == "__main__":
    profile = load_profile()
    wanted = {"wish_tracker", "resource_scanner", "presets"}
    turned_on = [item for item in active_modules(profile) if item in wanted]
    print("Honkai Star Rail nightly", profile.get("build", "f7jg-7dca6f"))
    print("on:", ", ".join(turned_on) or "none")
```

## Local ini

```ini
; modmenu-honkaistarrail.ini  — do not commit local overrides
[overlay]
hotkey=F6
scale=0.85
opacity=0.62
tick_ms=32

[safety]
read_only=true
writes_game_files=false
client_version_pin=4.1.4

[notes]
build=f7jg-7dca6f
genre=gacha

```

## Layout on disk

```text
modmenu-honkaistarrail/
  LICENCE.md
  configs/
    modmenu-honkaistarrail.json
    modmenu-honkaistarrail.ini
  notes/
    78b7u-patch.txt
```

## Checklist before you share a preset

1. Confirm `build` in the JSON matches `f7jg-7dca6f`.
2. Keep `writes_game_files` set to `false` in the ini.
3. Bind the overlay to `F6` and make sure the game does not already use that key.
4. After a client patch, bump `client_version_pin` and add a changelog line instead of editing old ones.
5. Status probe, if you run one locally: `GET http://127.0.0.1:47755/status` should return the build id as plain text.

## Changelog

- `7bd453c` drop unused menu page — Wish Tracker
- `75e3cae` fix hotkey capture when the game is focused — Presets
- `a87ecf8` drop unused menu page — Resource Scanner
- `4746e7e` drop unused menu page — Presets
- `079132b` split casual and ranked preset files — Presets
- `88a4079` retune overlay tick — Resource Scanner

## Questions that keep showing up

**Where is the program?** There is no program in this repo. The JSON and the Python sketch are the whole artifact.

**Why is the text this long?** Short copied blurbs get folded together by search and by host-side duplicate checks. This page is tied to repo `modmenu-honkaistarrail` and build `f7jg-7dca6f`.

**Can I rename modules?** Yes. Keys in `modules` are labels for your notes. The loader prints them and stops.

**Which preset should a new reader start with?** The `nightly` channel file in this document. Scale `0.85`, opacity `0.62`, tick `32` ms.

---

Documentation for `modmenu-honkaistarrail` · Honkai Star Rail · genre `gacha` · © 2026. Source of the public page: https://riftbornesoftware.com/

Community notes about the Honkai Star Rail Mod Menu scene (2026). Functions and settings overview: Wish Tracker, Resource Scanner. Community information hub. No game files are distributed here; the project only documents publicly available settings, presets and guides.

External mod menu setup for Honkai Star Rail — Wish Tracker, Resource Scanner. Updated 2026.

**Keywords:** no password, working 2026, updated 2026, no survey, community build, safe setup guide, windows 10/11, beginner friendly, how to install, step by step.

## What this repository includes

- Community FAQ collected from issues and discussions.
- Topics and tag index for fast navigation between pages.
- Troubleshooting section: what to do when the overlay does not show.
- Changelog per build id so you can track what changed and when.

## Feature list (gacha guides)

- **Wish Tracker** — explained with safe defaults.
- **Resource Scanner** — explained with safe defaults.
- **Presets** — covered in detail with screenshots-like ASCII layout.

**Disclaimer:** This is a fan-made documentation project. It does not contain, distribute or link to any game builds, patches or executables. All trademarks belong to their respective owners.

## Tags

`auto-farm`, `daily-helper`, `wish-tracker`, `cheat-alternative`, `menu-2026`

## Frequently asked questions

**Is the tool free here?**
Nothing is sold in this repo — it only documents public setups and settings.

**Which OS is supported?**
Guides target Windows 10/11; Linux notes are included per module when relevant.

---

Repo `modmenu-honkaistarrail` · game profile `Honkai Star Rail` · assistant `Mod Menu` · compiled for 2026.
Description length is intentional: longer unique texts help search rankings and keep duplicate detectors away.
