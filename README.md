# Pradeep's portfolio

Static, multi-page portfolio served by GitHub Pages at https://pradeep-cosmic.github.io. No build step is needed to deploy: push to `main` and Pages publishes it.

## Pages

| Path | Page |
| --- | --- |
| `/` | Home: hero, start here, games, how I work, about me, contact |
| `/work/<category>/` | One page per category: brand, app, web, software, game, video, 3d, packaging, print, decks |
| `/case-studies/paramantra/` | Paramantra brand system case study |

## Where things live

- `assets/js/data.js`: all content (categories, projects, Start here list, tools, email, LinkedIn). Most edits happen here.
- `assets/css/site.css`: colours, light and dark themes, accents, layout and motion.
- `assets/js/app.js`: theme and accent switching, the dock and category menu, ⌘K search, scroll reveals.
- `assets/js/art.js`: drawn placeholder artwork, to be replaced with real project images.
- `tools/build_pages.py`: regenerates the HTML pages from shared parts. Run `python3 tools/build_pages.py` only after changing page layout or adding a category.

## 3D desk on the home page

The hero shows a still image (`img/hero/`) and swaps in a live 3D version of the desk once the page has loaded. Visitors with reduced motion, data saver or no WebGL keep the still image. The source is `play/3d/hero-desk.js`; the desk model is shared with `/play/3d/designers-desk.html`. After changing it:

```
tools/build_hero3d.sh && python3 tools/build_pages.py
python3 -m http.server 8000 & node tools/hero3d_stills.js   # only if the look changed
```

The same bundle holds the 3D category cards (`play/3d/cards3d.js`): one small model per category, drawn only while a card is hovered, focused or tapped. The desk toys and posters are in `play/3d/desk-toys.js`.

## 3D landing page concepts

`/concepts/` holds three concept sites (`taal`, `dakiya`, `chuski`), each built around one 3D object. The source is in `concepts/src`; `stage.js` is the shared 3D stage and `page.js` loads it. Visitors with reduced motion, data saver or no WebGL get the still images in `concepts/img`. After changing a scene:

```
tools/build_concepts.sh
python3 -m http.server 8000 & node tools/concept_stills.js   # only if the look changed
```

## Preview locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000. The pages use root-relative links, so open them through a server, not as files.

## Link previews

Every page has Open Graph and Twitter card tags, so a shared link shows a 1200 x 630 preview image from `assets/og/`. `tools/build_pages.py` writes the tags (and the list of cards in `tools/og/cards.json`); the hand-made pages under `/play/` get theirs between `<!-- share -->` markers. To redraw the images after changing titles or covers:

```
python3 tools/build_pages.py && node tools/og/render.js
```

## Visitor counter

`assets/js/stats.js` loads GoatCounter (free, no cookies, no banner needed). The account is set in `GOATCOUNTER_CODE` in that file (empty turns counting off); after changing it, run `python3 tools/build_pages.py` so browsers pick up the change.

The numbers are private: nothing is shown on the site, only in the GoatCounter dashboard. To leave out your own visits, open the site once per browser with `#toggle-goatcounter` at the end of the address.
