<div align="center">

<img src="public/icon.svg" width="92" alt="Shinobi Codex emblem">

# Shinobi Codex

### A field guide to the shinobi world

Explore characters, clans, and story eras across *Naruto*, *Naruto Shippūden*, and *Boruto*.

[![Open the live app](https://img.shields.io/badge/LIVE%20APP-OPEN-ff9d3d?style=for-the-badge)](https://shinobicodex.pages.dev/)
[![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=20232a)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7-646cff?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)

[Features](#features) · [Quick start](#quick-start) · [Data and credits](#data-and-credits)

</div>

---

## Overview

Shinobi Codex is an unofficial, browser-based character databook for *Naruto*, *Naruto Shippūden*, *Boruto: Naruto Next Generations*, and *Boruto: Two Blue Vortex*. Search the archive, open detailed profiles, and follow characters through their story eras.

## Features

| Explore | Compare and discover |
| --- | --- |
| **Searchable roster** — Find characters by name, village, clan, rank, team, status, nature type, kekkei genkai, or affiliation. Press `/` to focus search. | **Era timelines** — Compare character histories, forms, notes, and power progression. |
| **Character profiles** — Browse jutsu, tools, family links, voice cast, and image galleries. | **Databook statistics** — View printed stat tables and their source book when available. |
| **World index** — Explore clans, villages, teams, tailed beasts, Akatsuki, Kara, and the Shinju. | **Chakra Index** — Compare characters with a project-calculated score based on recorded abilities and classifications. |

> **Note:** The Chakra Index is a custom comparison metric, not an official or canon statistic.

## Quick start

### Requirements

- Node.js `20.19+` or `22.12+`
- npm

### Run the development server

```bash
git clone https://github.com/jakariatanjim-svg/shinobi-codex.git
cd shinobi-codex
npm ci
npm run dev
```

Vite prints the local URL in the terminal.

### Project commands

| Command | Purpose |
| --- | --- |
| `npm run typecheck` | Check TypeScript types |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally; run `npm run build` first |

## Data and credits

- **Character archive:** [Dattebayo API](https://dattebayo-api.onrender.com), supplemented by curated project data. Boruto and *Two Blue Vortex* additions and timelines are maintained in `src/lib/tbvData.ts` and `src/lib/versions.ts`.
- **Databook statistics:** Retrieved from Naruto Wiki pages on Fandom, which transcribe figures from Shueisha’s *Rin no Sho*, *Tō no Sho*, and *Sha no Sho*. Shinobi Codex does not fetch these figures directly from Shueisha.
- **Artwork:** Public image sources include Fandom MediaWiki and AniList.

Character data is cached in IndexedDB; databook statistics are cached in local storage. An internet connection is needed to sync public data and load remote artwork.

## Disclaimer

Shinobi Codex is an unofficial, non-commercial fan project. It is not affiliated with or endorsed by Shueisha, TV Tokyo, Studio Pierrot, Masashi Kishimoto, Mikio Ikemoto, or other rights holders. *Naruto* and *Boruto* and their characters remain the property of their respective owners.

Have a correction or suggestion? [Open an issue](https://github.com/jakariatanjim-svg/shinobi-codex/issues).
