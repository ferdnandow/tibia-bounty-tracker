# Tibia Bounty Tracker

Free, fan-made tracker for Tibia Bounty Tasks: points, Elite points / Dust, loot, supplies and profit, plus a chart of which creatures are worth it. Tasks are saved only in the visitor's browser.

- `index.html` — the tracker (home page)
- `apoiar.html` — optional donations and full supporters ranking (archived, see below)
- `sobre.html` — about, credits and contact
- `data/donors.json` — supporters list
- `img/c/` — creature images from [TibiaWiki](https://tibia.fandom.com), © CipSoft GmbH

Tibia is a game by [CipSoft GmbH](https://www.cipsoft.com). This site is not official.

## Archived features

Kept in the code, switched off. Change `false` to `true` to bring them back:

- `DONATIONS_ON` in `assets/common.js`: Support page (also remove its `noindex` tag), supporters ranking and donation texts
- `HA_FILES_ON` in `index.html`: reading the Hunt Analyser from the exported `.txt` and `.json` files

## Adding a supporter

Add an entry to `data/donors.json` (the same character can appear more than once; amounts are added up):

```json
{ "updated": "2026-12-19", "donors": [
  { "character": "Character Name", "coins": 250, "date": "2026-12-19" }
] }
```

## Site settings

Fill in `data/site.json` to show the donation options and contact details:

```json
{ "tibiaCharacter": "Character that receives Tibia Coins", "creatorName": "Your name or nickname", "contactEmail": "site email" }
```

Empty fields are hidden on the site.
