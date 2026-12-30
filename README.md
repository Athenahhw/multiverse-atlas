# Multiverse Atlas | 漫威多元宇宙百科

An unofficial, bilingual fan-built reference for the Marvel multiverse across films, TV series, animation, and comics. The interface takes inspiration from vintage American superhero comic printing: bold ink borders, halftone details, primary colors, and an original cosmic illustration.

這是一個**非官方漫威粉絲百科**，將電影、劇集、What If...? 動畫及漫畫的角色、世界、時間線與設定整理為可檢索的知識庫。介面採繁體中文與英文切換。

## Features

- Character encyclopedia with biographies, abilities, affiliations, aliases, appearances and reading references
- Multiverse atlas with Earth designations and distinct continuities
- Film, television, animated and comic-event timelines
- Interactive character relationship network
- Alternate-universe counterparts, alternate identities, mantles and power states
- Editorial power tiers and side-by-side version comparison
- Cosmic lore, locations, artifacts, organizations and species
- Global search, filters, pagination and browser-local favorites/reading progress
- Traditional Chinese / English language switch, remembered on the current browser
- Responsive, original comic-book-inspired design

## Data coverage

Snapshot exported on **2026-12-30**.

| Collection | Records |
| --- | ---: |
| Character records | 834 |
| Curated character records | 527 |
| Newly expanded bilingual dossiers (included above) | 144 |
| Worlds and realms | 46 |
| Character variants and power states | 146 |
| World lore | 114 |
| Character relationships | 317 |
| Works and comic events | 142 |

The corpus is still incomplete. The observed Marvel official directory contained 2,897 entries; 444 entries have been checked and recorded as verified directory entries. Character dossiers may be summaries or pending research. English translations are not complete for all existing character/work descriptions. Unassessed variants are not assigned arbitrary power tiers.

## Run locally

No package installation, API key, server-side application or database is required. Open `index.html` in a browser, or run a local development server from this directory:

```bash
python3 -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000). Internet access is optional for the core static corpus, but Google Fonts, referenced reading links and other external sites require connectivity. The site uses relative asset paths and hash navigation; it works in a repository subdirectory.

## Deploy to GitHub Pages

1. Create a new **public** repository, e.g. `multiverse-atlas`, on GitHub. If creating it for the first time, do not initialize with a README because this package already contains one.
2. Extract the ZIP, then upload the **contents** of its `multiverse-atlas` directory to the repository root. Make sure `index.html` is directly at the root, rather than in a nested folder. Include hidden files (`.nojekyll`, `.gitignore`) when using Git.
3. Commit the files on the `main` branch.
4. Open the repository's **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/(root)`, then **Save**.
5. After deployment succeeds, GitHub Pages provides the public URL, normally `https://<username>.github.io/multiverse-atlas/`.

Official GitHub documentation: [Configuring a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

### Deploy from the terminal (macOS/Linux)

From inside the extracted `multiverse-atlas` directory:

```bash
git init
git add .
git commit -m "Initial Multiverse Atlas release"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/multiverse-atlas.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username and ensure that the repository already exists. Configure Pages as described above. If uploading to an existing repository, use its existing Git checkout and commit the copied files rather than running `git init` again.

## Project structure

```text
multiverse-atlas/
├── index.html               # application shell and navigation
├── style.css                # comic-inspired responsive design
├── app.js                   # routing, search, filters, detail views
├── data.js                  # foundational characters, worlds, works and variants
├── settings.js              # world lore
├── profiles.js              # expanded character dossiers, variants and relationships
├── translations.js          # English data translations
├── i18n.js                  # bilingual interface and language preference
├── comic-multiverse.webp    # original generated cover illustration
├── .nojekyll                # serve the static site without a Jekyll build
├── .gitignore               # excludes local artifacts and environment files
└── README.md
```

**Stack:** HTML5, CSS3, vanilla JavaScript, Canvas (relationship graph), browser localStorage.

### Maintain the corpus

Keep stable IDs when editing or adding characters, worlds, variants, and works because records link to one another by ID. Distinguish comics and screen continuities; include both language versions where possible. Reference the relevant original comic issue, series or official profile rather than merely listing a name. Check JavaScript syntax after changing files, and review navigation, filtering and the source references in a browser.

## Privacy and deployment

This package contains the standalone public-facing static application only. It excludes the original hosted site's Git metadata, hosting configuration, access credentials and browser-local saved items. Favorites, language choices and watched/read progress are stored on each visitor's device, not on GitHub. The repository's source and site content will be public if you deploy to a public GitHub Pages site.

## Disclaimer and rights

Multiverse Atlas is a non-commercial, unofficial fan reference and is not affiliated with or endorsed by Marvel or Disney. Marvel-related names, characters, stories and trademarks belong to their respective rights holders. The descriptions are editorial summaries, not official canon rulings. The original generated cover illustration is not official Marvel artwork.

No blanket license for third-party intellectual property is granted. Before making the site public, review the source links, applicable rights and any images or content you add. A disclaimer does not itself grant permission to use someone else's content. No commercial use or official endorsement is implied.
