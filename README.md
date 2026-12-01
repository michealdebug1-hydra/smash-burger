# Smash Burger — menu page

Single-page restaurant menu built with Vite and vanilla JavaScript. Dishes can be browsed by
category and searched by name in Uzbek Latin and Uzbek Cyrillic. Russian and Turkish are not
currently available.

## Scripts

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Structure

```
index.html              page shell, meta/OG tags, JSON-LD
src/main.js             menu data, translations, rendering, filtering, animation
src/style.css           layout, tokens, responsive rules
public/images/menu/     optimised card photos (320 px and 640 px, square)
public/images/          logo, favicons, social cover
assets-source/          original photography, not published (see IMAGE_SOURCES.md)
```

## Editing the menu

Dishes live in `products` in `src/main.js`:

```js
{ name: "Lavash", category: "lavash", image: "lavash", prices: [38000] }
```

- `name` is the key used by `productNames` when a translated spelling is available. Uzbek Latin
  spellings are converted to Cyrillic automatically; unmapped names remain unchanged.
- `category` must be one of the ids in `categories` (`pizza`, `hotdogs`, `burgers`, `lavash`,
  `sushi`, `dessert`, `drinks`). A dish can use an array when it belongs to multiple categories.
- `prices` are plain numbers in so‘m; they are formatted with a space as thousands separator and
  the currency label comes from the active language. Pizza products also use `sizes` in the same
  order as their prices (for example, `[35, 40]` displays each price with its diameter in cm).
- `image` is a file name inside `public/images/menu/`; the renderer appends `-320.webp`/`-640.webp`.

To add a new photo, put square WebP images in `public/images/menu/` at 640×640 (quality ~85) and
a half-size 320×320 copy (quality ~80), then reference the shared base name in `image`.

Category videos use one shared player. Only the active category video is loaded, and only while
its hero is visible; category changes release the previous source. Optimized category poster
images are stored in `public/images/video-posters/`.

## Behaviour notes

- The grid is built once per language; filtering only toggles card visibility, so typing or
  switching category never re-downloads or re-animates the whole grid.
- Search matches source dish names, available translated names, and category names in both Uzbek
  scripts.
- The chosen language is stored in `localStorage` (`smash-burger:language`).
- `prefers-reduced-motion` disables the intro, card reveals and filter fade.
- The Milk shake card crossfades through its three photos every seven seconds while visible;
  rotation pauses when the card leaves the viewport, the tab is hidden, or reduced motion is enabled.
- Prices, categories and count text are translated; copy for static sections lives in the same
  `translations` object.

## Known follow-ups

- Hot-dog price variants have no size labels because the source menu does not describe them.
- No address, opening hours or map yet; only phone and Instagram are listed.
- `assets-source/hero-burger.jpg` is unused and kept for future artwork.
