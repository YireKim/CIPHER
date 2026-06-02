# CIPHER

A brutalist editorial Ghost theme for a developer blog.
Visual language drawn from Joseph Cross's creative direction on *Marathon*,
'90s brutalist editorial magazines (Émigré, Ray Gun), and cyberpunk transmission UIs.

```text
 SYS_VER_CIPHER-1.0   ◉ LIVE    TX.0042    KST 14:32:08
 ──────────────────────────────────────────────────────
                          ▣ CIPHER
                          DEV.LOG.
```

## Identity

**ACID palette** — a 60 / 30 / 10 split: cream surface, lime brand, electric-purple point.

| Token      | Light                  | Dark                   |
|------------|------------------------|------------------------|
| `--paper`  | `#FFFBEA` cream        | `#0B0B0B` near-black   |
| `--ink`    | `#141210` near-black   | `#F5F1DC` cream        |
| `--accent` | `#B6F500` lime         | `#B6F500` lime         |
| `--signal` | `#B84AEF` purple       | `#C04FFF` UV purple    |
| `--rule`   | `#141210`              | `#D8D2BE`              |

## Typography

- **Display** — Big Shoulders Display (variable, condensed) — English headlines, H1–H2
- **Body / UI** — Pretendard Variable — 한글 + English at text sizes
- **Mono** — JetBrains Mono — `// LABELS`, code, the sys bar

Loaded from CDN; both families are overridable from Ghost's Design panel.

## Layout modes

Not responsive scaling — each breakpoint is a genuinely different composition.

| Mode       | Width         | Name        | Composition                          |
|------------|---------------|-------------|--------------------------------------|
| MOBILE     | ≤ 768px       | Field Comms | Single column, stacked transmissions |
| COMPACT    | 1024–1439px   | Dossier     | 1 main column + sticky meta          |
| WIDE       | 1440–2559px   | Broadcast   | 2-column with featured hero          |
| ULTRAWIDE  | ≥ 2560px      | Console     | 3-column with live sidebar feed      |

(769–1023px rides COMPACT as a small-tablet transition.)

## Channels

| Path          | Tag        | Template       | Carries                                  |
|---------------|------------|----------------|------------------------------------------|
| `/protocol/`  | `dev`      | `tag-protocol` | engineering notes, writeups, retros      |
| `/log/`       | `essay`    | `tag-log`      | personal essays, journal                 |
| `/frame/`     | `visual`   | `tag-frame`    | photography, visual work                 |
| `/projects/`  | `project`  | `page-projects`| portfolio — active & archived            |

Every post keeps a flat `/{slug}/` permalink and surfaces in the home feed;
channels are filtered *views* of that single stream. Tags resolve at `/tx/{slug}/`,
authors at `/op/{slug}/`. See [routes.yaml](routes.yaml).

## Development

```bash
npm install
npm run dev     # gulp: build + livereload + watch
npm run build   # one-off build → assets/built/
npm test        # zip, then gscan validation
npm run zip     # dist/cipher.zip for upload
```

Edit `assets/css/screen.css` — the single entry point that imports every layer.
Gulp watches and rebuilds `assets/built/cipher.min.{css,js}`.

## Architecture

```text
.
├── *.hbs                routes   · index · post · page · tag · author · error
│                        channels · tag-protocol · tag-log · tag-frame
│                        pages    · page-archive · page-projects · page-colophon
│                        custom   · custom-essay · custom-visual  (picked per-post in editor)
├── partials/
│   ├── components/      masthead, footer, post-row, post-card, newsletter, search-modal, …
│   ├── decorative/      barcode
│   └── icons/           inline SVG
├── assets/
│   ├── css/             screen.css → 00-tokens · 01-base · 02-layouts · 03-components · 04-utilities · 99-theme
│   └── js/              main.js + modules/ (theme-toggle, search, live-time, copy-code,
│                        lightbox, nav-overlay, view-transitions, newsletter-memory)
├── locales/             ko.json · en.json   (via the {{t}} helper)
├── routes.yaml          channels + permalinks — upload through Ghost Labs
└── gulpfile.js · package.json
```

The CSS is layered low → high: design tokens, base resets, page layouts,
components, utilities, then the dark-mode overrides.

## License

MIT — see [LICENSE](LICENSE).
