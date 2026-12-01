# Image sources

Files published under `public/images/` are runtime assets; source photography retained in the
project is listed below. The eight pizza, six sushi, and two dessert card photos are user-supplied
replacements, as are the Pishloqli Lavash, Chizburger, and beverage photos. Some original image
files are not retained in `assets-source/`.

## Published menu/video images — `public/images/menu/`

Published menu images have 640×640 and 320×320 WebP variants (quality 85/80). Original files are
retained in `assets-source/` where available; `real-*` files are in-store photos.

| Runtime image base | Source | Note |
| --- | --- | --- |
| `mixx-pizza-new` | `user-pizza-photos/mixx-pizza-new.jpg` | user-supplied replacement |
| `super-mixx-pizza` | `user-pizza-photos/super-mixx-pizza.jpg` | user-supplied replacement |
| `pepperoni-pizza` | `user-pizza-photos/pepperoni-pizza.jpg` | user-supplied replacement |
| `smash-pizza` | `user-pizza-photos/smash-pizza.jpg` | user-supplied replacement |
| `margarita-pizza` | `user-pizza-photos/margarita-pizza.jpg` | user-supplied replacement |
| `ijjon-pizza` | `user-pizza-photos/ijjon-pizza.jpg` | user-supplied replacement |
| `sezar-pizza` | `user-pizza-photos/sezar-pizza.jpg` | user-supplied replacement |
| `tovuqli-pizza` | `user-pizza-photos/tovuqli-pizza.png` | user-supplied chicken pizza photo |
| `waffle-ice-cream` | `user-dessert-photos/vaflimorojenoy.jpg` | user-supplied replacement |
| `lavash` | `real-photos/real-10.jpg` | in-store photo, centre square crop |
| `tandir-lavash` | `real-photos/real-12.jpg` | in-store photo |
| `sirli-lavash` | `user-lavash-photos/pishloqlilavash.jpg` | user-supplied replacement |
| `chizburger` | `real-photos/real-07.jpg` | in-store photo |
| `chizzburger` | user-supplied photo | Chizburger replacement; original upload not retained in `assets-source/` |
| `hot-dog` | user-supplied attached photo | new Hot-dog card photo |
| `ijjon-hot-dog` | `real-photos/real-09.jpg` | previous Hot-dog photo reassigned to Ijjon Hot-dog |
| `fri` | `real-photos/real-04.jpg` | in-store photo |
| `hotdog-img_1982` | source not retained | previous Donar card image, replaced |
| `hotdog-img_1990`, `hotdog-img_1991` | source not retained | other hot-dog menu images |
| `tempura-roll` | `user-sushi-photos/zapechonniyrolitempura.HEIC` | user-supplied replacement |
| `baked-philadelphia-roll` | `user-sushi-photos/zapechenniyrolfiladelfiya.HEIC` | user-supplied replacement |
| `baked-salmon-cheese-roll` | `user-sushi-photos/lososisir.HEIC` | user-supplied replacement |
| `baked-chicken-roll` | `user-sushi-photos/rolliikuritsi.HEIC` | user-supplied replacement |
| `eel-philadelphia-roll` | `user-sushi-photos/filadelfiysugrem.HEIC` | user-supplied replacement |
| `california-chicken` | `user-sushi-photos/kaliforikulitsiy.HEIC` | user-supplied replacement |
| `baked-eel-roll` | `real-photos/real-18.jpg` | in-store photo, shared roll shot |
| `banana-waffle` | `real-photos/real-02.jpg` | in-store photo |
| `fruit-waffle` | `user-dessert-photos/mevali-vafli-new.png` | latest user-supplied Mevali vafli replacement |
| `donar` | `user-lavash-photos/donar.jpg` | user-supplied replacement |
| `donar-pizza` | `user-pizza-photos/donar-pizza.png` | user-supplied pizza Donar photo; separate from Lavash Donar |
| `milk-shake-banana` | `Downloads/milkshake/bananmilkshake.HEIC` | first image in the milkshake photo rotation |
| `milk-shake-oreo` | `Downloads/milkshake/oreomilkshake.HEIC` | second image in the milkshake photo rotation |
| `milk-shake-strawberry` | `Downloads/milkshake/qulupnaymilkshake.HEIC` | third image in the milkshake photo rotation |
| `moxito` | `Downloads/smashichimliklar/moxito.HEIC` | user-supplied beverage photo |
| `kofe` | `Downloads/smashichimliklar/kofe.HEIC` | user-supplied beverage photo |
| `limon-choy` | `Downloads/smashichimliklar/limon choy.JPG` | user-supplied beverage photo |
| `sutli-choy` | `Downloads/choylar/sutlichoy.jpg` | user-supplied beverage photo |
| `mevali-choy` | `Downloads/choylar/mevalichoy.jpg` | user-supplied beverage photo |

The drinks category video is `public/videos/ichimliklar.mp4`, supplied as `Downloads/ichimliklar.mp4`.

Examples of retained source photos not used on the page: `real-03` (milkshake), `real-08` (strawberry waffle),
`real-14` and `real-15` (burgers), and `real-17` (cheeseburger). `real-05` is used for the social
cover. Legacy card-image variants with no runtime references have been removed from the public
image directory.

## Other published images

- `smash-burger-logo.webp` — optimized restaurant logo, supplied by the restaurant.
- `favicon-192.png`, `apple-touch-icon.png` — generated from the logo.
- `og-cover.webp` — 1200×630 crop of `real-photos/real-05.jpg` for social previews.
- `loading-desktop-poster.webp`, `loading-mobile-poster.webp` — optimized loading-video posters.
- `video-posters/*.webp` — optimized stills used as category-video posters.

## Not published

`assets-source/` keeps retained source files out of the production bundle:

- `user-pizza-photos/` — the eight replacement pizza photos supplied for the menu cards.
- `user-sushi-photos/` — the six replacement sushi photos supplied for the menu cards.
- `user-dessert-photos/` — the two replacement dessert photos supplied for the menu cards.
- `user-drinks-photos/` — the two replacement tea photos supplied for the menu cards.
- `real-photos/` — in-store photography (`real-01.jpg` … `real-18.jpg`).
- `hero-burger.jpg` — 1400 px Unsplash photo, currently unused. Source:
  https://images.unsplash.com/photo-1568901346375-23c9450c58cd — Unsplash License
  (https://unsplash.com/license).

## Licensing

Some original restaurant photo files used to create menu artwork are no longer retained in this
project. The restaurant-provided `real-photos/` and logo have no written licence statement in the
project; confirm ownership and usage rights with the restaurant before public deployment.
