<div align="center">

# Shinobi Codex

A searchable character databook for the *Naruto* universe.

[Open the live app](https://shinobicodex.pages.dev/)

</div>

---

## Overview

Shinobi Codex is an unofficial, browser-based reference for *Naruto*, *Naruto Shippūden*, *Boruto: Naruto Next Generations*, and *Boruto: Two Blue Vortex*. Search the character archive, explore clans and factions, and follow characters across their story eras.

## Features

- **Search and filter:** Find characters by name, village, clan, rank, team, status, nature type, kekkei genkai, and affiliation.
- **Character profiles:** Review personal details, jutsu, tools, family links, voice cast, and image galleries.
- **Era timelines:** Compare character histories, forms, notes, and power progression across the series.
- **World index:** Browse clans, villages, teams, tailed beasts, Akatsuki, Kara, and the Shinju.
- **Databook statistics:** View printed stat tables and their source book when available.
- **Chakra Index:** Compare characters using a project-calculated score based on recorded abilities and classifications. It is not an official or canon statistic.
- **Local data cache:** Archive data is cached in your browser for faster repeat visits. An internet connection is needed to sync public data and load remote artwork.

## Run locally

### Requirements

- Node.js `20.19+` or `22.12+`
- npm

### Start the development server

```bash
git clone https://github.com/jakariatanjim-svg/shinobi-codex.git
cd shinobi-codex
npm ci
npm run dev
```

Vite prints the local development URL in the terminal.

### Other commands

```bash
npm run typecheck  # Check TypeScript
npm run build      # Create a production build in dist/
npm run preview    # Preview the production build locally
```

Run `npm run build` before `npm run preview`.

## Data and attribution

- **Character archive:** [Dattebayo API](https://dattebayo-api.onrender.com), supplemented with curated project data.
- **Databook statistics:** Retrieved from Naruto Wiki pages on Fandom, which transcribe figures from Shueisha’s *Rin no Sho*, *Tō no Sho*, and *Sha no Sho*. Shinobi Codex does not fetch these figures directly from Shueisha.
- **Artwork:** Public image sources include Fandom MediaWiki and AniList.

The archive cache is stored locally in IndexedDB; databook-stat cache is stored in the browser’s local storage. The app requests data or images from the public sources above as needed.

## Disclaimer

Shinobi Codex is an unofficial, non-commercial fan project. It is not affiliated with or endorsed by Shueisha, TV Tokyo, Studio Pierrot, Masashi Kishimoto, Mikio Ikemoto, or other rights holders. *Naruto* and *Boruto* and their characters remain the property of their respective owners.

For corrections or suggestions, [open an issue](https://github.com/jakariatanjim-svg/shinobi-codex/issues).
