# Pradeep's portfolio

Static, multi-page portfolio served by GitHub Pages at https://pradeep-cosmic.github.io. No build step is needed to deploy: push to `main` and Pages publishes it.

## Pages

| Path | Page |
| --- | --- |
| `/` | Home: hero, featured projects, about me, contact |
| `/work/<category>/` | One page per category: brand, app, web, software, game, video, 3d, packaging, print, decks |
| `/case-studies/paramantra/` | Paramantra brand system case study |

## Where things live

- `assets/js/data.js`: all content (categories, projects, featured list, tools, email, LinkedIn). Most edits happen here.
- `assets/css/site.css`: colours, light and dark themes, accents, layout and motion.
- `assets/js/app.js`: theme and accent switching, the dock and category menu, ⌘K search, custom cursors, scroll reveals.
- `assets/js/art.js`: drawn placeholder artwork, to be replaced with real project images.
- `tools/build_pages.py`: regenerates the HTML pages from shared parts. Run `python3 tools/build_pages.py` only after changing page layout or adding a category.

## Preview locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000. The pages use root-relative links, so open them through a server, not as files.
