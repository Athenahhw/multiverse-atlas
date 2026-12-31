# Multiverse Atlas | 漫威多元宇宙百科

An unofficial, bilingual knowledge atlas for exploring the Marvel multiverse across films, television, animation, and comics. Built as a responsive static web application with a curated knowledge base and a GitHub Actions pipeline for daily discovery and deployment.

**[Live website](https://athenahhw.github.io/multiverse-atlas/)** · **[Daily updates](https://athenahhw.github.io/multiverse-atlas/#updates)** · **[Workflow runs](https://github.com/Athenahhw/multiverse-atlas/actions)**

![Original comic-inspired multiverse illustration](comic-multiverse.webp)

Multiverse Atlas brings fragmented information about characters, alternate realities, timelines, and cosmic lore into one searchable reference. Its visual identity draws on vintage American superhero comic printing, with bold ink borders, halftone details, and an original cosmic illustration.

本專案為非官方漫威粉絲百科，整合電影、劇集、What If...? 動畫與漫畫的角色、宇宙、時間線、變體、戰力和世界觀，支援繁體中文及英文切換。每日資料探索流程可追蹤新公告與資料變動，並透過 GitHub Actions 部署網站。

## Features

- **Character encyclopedia** — biographies, abilities, aliases, affiliations, appearances, and reading references.
- **Multiverse atlas** — numbered Earths, alternate realities, realms, and distinct continuities.
- **Timelines** — films, television, animated stories, and major comic events.
- **Character relationships** — interactive relationship network.
- **Variants and comparisons** — alternate identities, counterparts, mantles, and power states.
- **Power tiers** — editorial rankings and side-by-side comparisons, with unassessed versions kept separate.
- **Worldbuilding** — cosmic entities, organizations, species, artifacts, and locations.
- **Daily discovery** — source-linked updates for films, television, comics, characters, and official announcements.
- **Bilingual interface** — Traditional Chinese and English, with remembered language preferences.
- **Search and personalization** — filtering, pagination, favorites, and local reading/viewing progress.

## Data coverage

The curated corpus was exported on **2026-12-30**. These are baseline counts, not live totals.

| Collection | Records |
| --- | ---: |
| Character records | 834 |
| Curated character records (subset) | 527 |
| Expanded bilingual dossiers (subset) | 144 |
| Worlds and realms | 46 |
| Variants and power states | 146 |
| World lore entries | 114 |
| Character relationships | 317 |
| Works and comic events | 142 |

The dataset is still growing. The observed official Marvel directory contained 2,897 entries; 444 directory entries had been checked and recorded as verified at the time of the export. This is **not** a complete catalog of every Marvel character, comic issue, or alternate universe. Some descriptions and English translations remain incomplete.

## Architecture

```mermaid
flowchart TD
    A[Scheduled run or main-branch push or manual trigger] --> B[GitHub Actions]
    B --> C[Python unit tests]
    C --> D[Daily source synchronization]
    E[Marvel RSS] --> D
    F[Wikidata SPARQL] --> D
    G[Previous discovery snapshot] --> D
    D --> H[Versioned JSON and JavaScript snapshot]
    H --> I[Commit generated changes to main]
    I --> J[Build static Pages artifact]
    K[Curated encyclopedia and bilingual frontend] --> J
    J --> L[GitHub Pages]
    L --> M[Browser: atlas and daily updates]
```

The application has two distinct data layers:

| Layer | Purpose |
| --- | --- |
| Curated encyclopedia | Editorially curated character dossiers, timelines, universe classifications, relations, lore, and editorial power tiers. |
| Discovery index | Automatically collected, source-linked candidate records and announcements for further research. |

The discovery index does not overwrite the curated encyclopedia or automatically infer canonical biographies, relationships, or rankings.

## Technology stack

| Component | Technology |
| --- | --- |
| Frontend | HTML5, CSS3, vanilla JavaScript |
| Visualization | Canvas-based relationship graph |
| Client-side storage | Browser localStorage |
| Knowledge representation | Structured JavaScript datasets, stable record IDs |
| Discovery sources | Marvel RSS, Wikidata Query Service (SPARQL) |
| Data pipeline | Python 3.12, standard library |
| Automated tests | Python unittest |
| CI/CD and scheduling | GitHub Actions |
| Hosting | GitHub Pages |

No application backend, database server, paid API, or API key is required for the current implementation.

## Daily update pipeline

The workflow is configured in [`marvel-daily.yml`](.github/workflows/marvel-daily.yml).

| Trigger | Behavior |
| --- | --- |
| Daily schedule | 00:17 UTC / 08:17 Taipei time |
| Push to `main` | Synchronize sources, test, and publish |
| Manual dispatch | Run the same workflow on demand |

Each run is designed to:

1. Check out the latest main-branch source and run unit tests.
2. Retrieve official RSS announcements and scoped Wikidata records.
3. Compare incoming records against the previous discovery snapshot using source-specific stable identifiers.
4. Mark new or changed records without classifying the initial baseline as newly released content.
5. Preserve previous records if a source fails, and record source coverage/status.
6. Generate JSON and JavaScript snapshots and commit changes when necessary.
7. Build an allowlisted static website artifact and deploy it directly through GitHub Pages.

### Data sources

| Source | Information used | Scope and limitations |
| --- | --- | --- |
| [Marvel RSS](https://www.marvel.com/rss/feed) | Announcement headlines, dates, and links | Only items available through the feed; not full articles. |
| [Wikidata Query Service](https://query.wikidata.org/) | Movies, television series, comics, and fictional-character metadata | Scoped queries, source identifiers, multilingual labels, short descriptions, and available dates. Not a complete official catalog. |
| [Marvel character directory](https://www.marvel.com/characters) | Reference for editorial research and profile verification | Used for curated research; not exhaustively synchronized by the daily workflow. |

Records retain source links for verification. A discovered or updated record does not necessarily represent a new release: changes can also come from revised metadata, newly indexed older works, or community edits. Source dates are not automatically treated as in-universe chronology or official release dates.

External service interruptions, incomplete records, query limits, and scheduling delays can affect the daily results. Check the workflow logs and individual source statuses before treating the absence of updates as evidence that nothing new was announced.

## Run locally

### Prerequisites

- Git
- Python 3 (Python 3.12 recommended to match the CI environment)
- A modern web browser

Clone the repository and start a local static server:

```bash
git clone https://github.com/Athenahhw/multiverse-atlas.git
cd multiverse-atlas
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in your browser. The daily discovery page is at [http://localhost:8000/#updates](http://localhost:8000/#updates).

The static encyclopedia can run without network access. Fonts, external reading links, and live data synchronization require an internet connection.

### Tests and manual data synchronization

Run the updater's unit tests:

```bash
python3 -m unittest discover -s scripts -p 'test_*.py' -v
```

Run a live synchronization locally when source access is available:

```bash
python3 scripts/sync_marvel.py
```

Build the static deployment artifact:

```bash
python3 scripts/build_pages.py
```

The build creates `_site/`. If it already exists, review and remove only that generated directory before rebuilding. Do not commit it to the repository.

## Deployment

The automation release uses **GitHub Actions** as the GitHub Pages publishing source, rather than direct branch-based publishing.

1. Ensure that the project files and automation workflow are committed to `main`.
2. In the repository, go to **Settings → Pages → Build and deployment**.
3. Set **Source** to **GitHub Actions**.
4. Open **Actions → Marvel daily updates and Pages**.
5. Choose **Run workflow**, select `main`, and start a run.
6. Confirm that both the update and deploy jobs succeeded. Visit the public site and check its daily-update view.

The workflow can also be triggered and monitored using the GitHub CLI from the local repository:

```bash
gh workflow run marvel-daily.yml --ref main
gh run list --workflow marvel-daily.yml --limit 5
gh run watch
```

The workflow uses job-level permissions for repository writes and Pages deployment. Generated data is deployed within the same workflow rather than relying on a bot commit to trigger another workflow. Protected-branch rules or organization policies may require additional configuration.

See the [automation guide](README-AUTOMATION.md) for installation steps and troubleshooting, and the [GitHub Pages custom workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Project structure

```text
multiverse-atlas/
├── .github/
│   └── workflows/
│       └── marvel-daily.yml     # Scheduled synchronization and deployment
├── scripts/
│   ├── sync_marvel.py           # Source retrieval, normalization, and change detection
│   ├── test_sync.py             # Unit tests for the discovery pipeline
│   └── build_pages.py           # Static deployment artifact
├── generated/
│   ├── atlas-updates.json       # Versioned discovery snapshot
│   └── atlas-updates.js         # Browser-readable snapshot
├── index.html                  # Application shell
├── style.css                   # Comic-inspired responsive layout
├── app.js                      # Routing, search, filtering, detail views
├── data.js                     # Core encyclopedia dataset
├── profiles.js                 # Expanded dossiers, variants, and relations
├── settings.js                 # World lore
├── translations.js             # English data translations
├── i18n.js                      # Language switching and interface translations
├── live-updates.js             # Daily discovery view
├── live-updates.css            # Daily discovery styling
├── comic-multiverse.webp       # Original generated cover illustration
├── .nojekyll                   # Static Pages configuration
├── .gitignore
├── README-AUTOMATION.md
└── README.md
```

## Maintain the knowledge base

The project's automated commits may advance the remote `main` branch. Before editing the project, check for local changes, save them as needed, and synchronize a clean checkout:

```bash
git status
git pull --ff-only origin main
```

When adding or reviewing encyclopedia records:

- Keep stable IDs so references between entities remain valid.
- Distinguish comics, screen continuities, alternate realities, and individual variants.
- Cite the relevant original issue, work, or official profile.
- Add both Chinese and English descriptions where possible.
- Treat power rankings as editorial interpretations, not official universal measurements.
- Verify JavaScript syntax, search and filters, references, and navigation before committing.

## Implementation status and roadmap

The static encyclopedia and automation code are implemented. The updater's unit tests and static artifact build were checked locally during packaging; successful live source synchronization and deployment must be confirmed in the repository's Actions runs.

Planned improvements:

- Expand coverage of lesser-known comic characters, cosmic entities, and alternate versions.
- Complete missing bilingual descriptions and strengthen issue-level citations.
- Review automatically discovered records before incorporating them into the curated corpus.
- Improve continuity-aware timelines and relationship references.
- Extend automated validation for record integrity and broken references.

## Privacy and rights

Favorites, language preferences, and reading/viewing progress are stored locally in the visitor's browser. There is no project-specific user account or server-side storage. The repository and deployment content are publicly visible; credentials and environment files should never be committed. External links and fonts may connect users to third-party services.

Multiverse Atlas is a non-commercial, unofficial fan project and is not affiliated with or endorsed by Marvel or Disney. All Marvel-related characters, names, stories, and trademarks belong to their respective rights holders. Editorial summaries and power tiers are not official canon rulings. The original generated cover illustration is not official Marvel artwork.

No blanket license for third-party intellectual property is granted. Source attribution does not replace any required permission for reuse.

## Author

[Athenahhw](https://github.com/Athenahhw)
