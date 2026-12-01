# Production asset optimization report

All sizes use binary MiB (1 MiB = 1,048,576 bytes), except detailed file manifests, which show exact bytes. Baseline project totals are from the pre-optimization inventory. Verified original files remain in `assets-source/` and in the session backup.

## Results

| Measure | Before | After | Saved |
| --- | ---: | ---: | ---: |
| Project working tree (excluding `node_modules`) | 70.38 MiB | 43.27 MiB | 27.11 MiB (38.5%) |
| Full workspace (including `node_modules`) | 98.49 MiB | 71.39 MiB | 27.10 MiB (27.5%) |
| Published images and video (`public/`) | 22.97 MiB | 9.41 MiB | 13.56 MiB (59.0%) |
| Published images (including icons and category posters) | 4.82 MiB | 3.66 MiB | 1.16 MiB (24.0%) |
| Published video | 18.15 MiB | 5.74 MiB | 12.40 MiB (68.4%) |

Original published images: 5,054,721 bytes. Optimized published images: 3,842,067 bytes. Original video: 19,029,455 bytes. Optimized video: 6,022,390 bytes. Current working tree: 43.27 MiB without dependencies or 71.39 MiB including dependencies.

## Audit findings

- `public/images/` originally contained 86 JPEG files, including paired 320x320 and 640x640 menu images, loading posters, plus two PNG icons. Photographic assets and posters were converted to WebP; dimensions and aspect ratios were retained. PNG icons remain PNG; no SVG assets were altered.
- `public/videos/` contains 10 MP4 files: eight category clips (Barchasi, pizza, hot dog, burger, lavash, sushi, desserts, drinks) and two loading clips (landscape desktop and portrait mobile). No separate Wok or main-dishes clip exists in this project.
- All videos were already H.264. Optimized encodes retain source dimensions, 24 fps and decoded frame counts, use H.264 CRF 23-24 with fast-start MP4 layout, and omit audio. Representative original/optimized frames were visually compared.
- Eight 640px WebP poster stills were generated for category videos. The single category player loads only the active clip once its hero is visible, uses metadata preloading and a poster, pauses offscreen/when the tab is hidden, and clears its source on category change. The loading video uses metadata preloading, a WebP poster, and releases its source when dismissed. Only one category video player is used.
- Four unused generated menu-image pairs were confirmed unreferenced and removed from `public/images/menu/`: `hotdog-img_1982`, `hotdog-img_1990`, `sirli-lavash`, and `super-mixx-pizza`. Other original source photos are retained.
- There are no bundled font files. Google Fonts are remote; the request was narrowed to weights/styles used in the CSS (DM Sans 400/500/600/700, Oswald 600, italic Playfair Display 600).
- `gsap` is used for existing UI animations and remains necessary. Vite is a development/build dependency. No other direct dependency or import was found to be removable safely. Production JS is 35.35 KiB gzip and CSS 3.77 KiB gzip.
- SHA-256 inspection found no byte-identical source/public media duplicates. `dist/` is the normal generated build copy of public assets, not an independent asset source.
- All original public images/videos were copied to session backup before replacement. The 42 original source assets in `assets-source/` remain unchanged. No format had to be left as JPEG; PNG icons and source HEIC files remain unchanged.

## Original published image and video file sizes

Original bytes are from the verified pre-replacement backup. "After" is the optimized file size or removal status. Image dimensions were retained; generated category poster stills are additional assets.

| Original path | Original format / dimensions | Original bytes | After |
| --- | --- | ---: | --- |
| `public/images/apple-touch-icon.png` | PNG, 180x180 | 55,319 | 55,319 B (unchanged PNG) |
| `public/images/favicon-192.png` | PNG, 192x192 | 61,628 | 61,628 B (unchanged PNG) |
| `public/images/loading-desktop-poster.jpg` | JPEG, 960x540 | 31,092 | 28,330 B WebP |
| `public/images/loading-mobile-poster.jpg` | JPEG, 720x1280 | 84,734 | 75,154 B WebP |
| `public/images/menu/baked-chicken-roll-320.jpg` | JPEG, 320x320 | 25,720 | 18,088 B WebP |
| `public/images/menu/baked-chicken-roll-640.jpg` | JPEG, 640x640 | 82,404 | 59,562 B WebP |
| `public/images/menu/baked-eel-roll-320.jpg` | JPEG, 320x320 | 24,751 | 17,694 B WebP |
| `public/images/menu/baked-eel-roll-640.jpg` | JPEG, 640x640 | 80,634 | 61,826 B WebP |
| `public/images/menu/baked-philadelphia-roll-320.jpg` | JPEG, 320x320 | 22,805 | 15,816 B WebP |
| `public/images/menu/baked-philadelphia-roll-640.jpg` | JPEG, 640x640 | 69,889 | 47,290 B WebP |
| `public/images/menu/baked-salmon-cheese-roll-320.jpg` | JPEG, 320x320 | 23,357 | 16,146 B WebP |
| `public/images/menu/baked-salmon-cheese-roll-640.jpg` | JPEG, 640x640 | 74,282 | 52,936 B WebP |
| `public/images/menu/banana-waffle-320.jpg` | JPEG, 320x320 | 29,737 | 24,728 B WebP |
| `public/images/menu/banana-waffle-640.jpg` | JPEG, 640x640 | 103,869 | 90,750 B WebP |
| `public/images/menu/bardaq-chay-320.jpg` | JPEG, 320x320 | 20,231 | 10,704 B WebP |
| `public/images/menu/bardaq-chay-640.jpg` | JPEG, 640x640 | 68,150 | 35,770 B WebP |
| `public/images/menu/california-chicken-320.jpg` | JPEG, 320x320 | 20,884 | 14,150 B WebP |
| `public/images/menu/california-chicken-640.jpg` | JPEG, 640x640 | 69,903 | 49,378 B WebP |
| `public/images/menu/chicken-320.jpg` | JPEG, 320x320 | 25,889 | 15,080 B WebP |
| `public/images/menu/chicken-640.jpg` | JPEG, 640x640 | 86,301 | 51,150 B WebP |
| `public/images/menu/chizburger-320.jpg` | JPEG, 320x320 | 25,398 | 18,924 B WebP |
| `public/images/menu/chizburger-640.jpg` | JPEG, 640x640 | 89,610 | 74,836 B WebP |
| `public/images/menu/chizzburger-320.jpg` | JPEG, 320x320 | 16,428 | 6,102 B WebP |
| `public/images/menu/chizzburger-640.jpg` | JPEG, 640x640 | 49,095 | 21,436 B WebP |
| `public/images/menu/donar-320.jpg` | JPEG, 320x320 | 26,232 | 19,604 B WebP |
| `public/images/menu/donar-640.jpg` | JPEG, 640x640 | 82,740 | 62,334 B WebP |
| `public/images/menu/donar-pizza-320.jpg` | JPEG, 320x320 | 33,959 | 28,540 B WebP |
| `public/images/menu/donar-pizza-640.jpg` | JPEG, 640x640 | 128,920 | 120,858 B WebP |
| `public/images/menu/eel-philadelphia-roll-320.jpg` | JPEG, 320x320 | 23,307 | 16,178 B WebP |
| `public/images/menu/eel-philadelphia-roll-640.jpg` | JPEG, 640x640 | 76,113 | 55,236 B WebP |
| `public/images/menu/fri-320.jpg` | JPEG, 320x320 | 27,138 | 21,034 B WebP |
| `public/images/menu/fri-640.jpg` | JPEG, 640x640 | 95,241 | 80,446 B WebP |
| `public/images/menu/fruit-waffle-320.jpg` | JPEG, 320x320 | 33,894 | 29,354 B WebP |
| `public/images/menu/fruit-waffle-640.jpg` | JPEG, 640x640 | 103,885 | 85,918 B WebP |
| `public/images/menu/hot-dog-320.jpg` | JPEG, 320x320 | 17,289 | 11,082 B WebP |
| `public/images/menu/hot-dog-640.jpg` | JPEG, 640x640 | 59,704 | 41,726 B WebP |
| `public/images/menu/hotdog-img_1982-320.jpg` | JPEG, 320x320 | 20,163 | Retired: unused menu variant |
| `public/images/menu/hotdog-img_1982-640.jpg` | JPEG, 640x640 | 59,324 | Retired: unused menu variant |
| `public/images/menu/hotdog-img_1990-320.jpg` | JPEG, 320x320 | 18,434 | Retired: unused menu variant |
| `public/images/menu/hotdog-img_1990-640.jpg` | JPEG, 640x640 | 55,077 | Retired: unused menu variant |
| `public/images/menu/hotdog-img_1991-320.jpg` | JPEG, 320x320 | 22,575 | 11,592 B WebP |
| `public/images/menu/hotdog-img_1991-640.jpg` | JPEG, 640x640 | 69,891 | 40,566 B WebP |
| `public/images/menu/ijjon-hot-dog-320.jpg` | JPEG, 320x320 | 23,395 | 13,692 B WebP |
| `public/images/menu/ijjon-hot-dog-640.jpg` | JPEG, 640x640 | 72,590 | 46,790 B WebP |
| `public/images/menu/ijjon-pizza-320.jpg` | JPEG, 320x320 | 36,344 | 33,394 B WebP |
| `public/images/menu/ijjon-pizza-640.jpg` | JPEG, 640x640 | 137,872 | 138,894 B WebP |
| `public/images/menu/kofe-320.jpg` | JPEG, 320x320 | 17,524 | 9,940 B WebP |
| `public/images/menu/kofe-640.jpg` | JPEG, 640x640 | 65,924 | 47,290 B WebP |
| `public/images/menu/lavash-320.jpg` | JPEG, 320x320 | 25,003 | 18,154 B WebP |
| `public/images/menu/lavash-640.jpg` | JPEG, 640x640 | 81,269 | 62,244 B WebP |
| `public/images/menu/limon-choy-320.jpg` | JPEG, 320x320 | 7,922 | 3,480 B WebP |
| `public/images/menu/limon-choy-640.jpg` | JPEG, 640x640 | 22,591 | 11,168 B WebP |
| `public/images/menu/margarita-pizza-320.jpg` | JPEG, 320x320 | 30,807 | 27,140 B WebP |
| `public/images/menu/margarita-pizza-640.jpg` | JPEG, 640x640 | 123,204 | 125,000 B WebP |
| `public/images/menu/mevali-choy-320.jpg` | JPEG, 320x320 | 22,273 | 15,958 B WebP |
| `public/images/menu/mevali-choy-640.jpg` | JPEG, 640x640 | 78,404 | 60,672 B WebP |
| `public/images/menu/milk-shake-banana-320.jpg` | JPEG, 320x320 | 14,804 | 8,294 B WebP |
| `public/images/menu/milk-shake-banana-640.jpg` | JPEG, 640x640 | 49,051 | 28,058 B WebP |
| `public/images/menu/milk-shake-oreo-320.jpg` | JPEG, 320x320 | 16,313 | 9,690 B WebP |
| `public/images/menu/milk-shake-oreo-640.jpg` | JPEG, 640x640 | 52,841 | 31,854 B WebP |
| `public/images/menu/milk-shake-strawberry-320.jpg` | JPEG, 320x320 | 15,319 | 8,770 B WebP |
| `public/images/menu/milk-shake-strawberry-640.jpg` | JPEG, 640x640 | 49,193 | 28,334 B WebP |
| `public/images/menu/mixx-pizza-new-320.jpg` | JPEG, 320x320 | 48,455 | 31,146 B WebP |
| `public/images/menu/mixx-pizza-new-640.jpg` | JPEG, 640x640 | 170,323 | 126,796 B WebP |
| `public/images/menu/moxito-320.jpg` | JPEG, 320x320 | 26,834 | 21,962 B WebP |
| `public/images/menu/moxito-640.jpg` | JPEG, 640x640 | 94,165 | 83,006 B WebP |
| `public/images/menu/pepperoni-pizza-320.jpg` | JPEG, 320x320 | 33,004 | 29,960 B WebP |
| `public/images/menu/pepperoni-pizza-640.jpg` | JPEG, 640x640 | 132,715 | 137,602 B WebP |
| `public/images/menu/sezar-pizza-320.jpg` | JPEG, 320x320 | 32,711 | 28,796 B WebP |
| `public/images/menu/sezar-pizza-640.jpg` | JPEG, 640x640 | 126,696 | 126,958 B WebP |
| `public/images/menu/sirli-lavash-320.jpg` | JPEG, 320x320 | 28,251 | Retired: unused menu variant |
| `public/images/menu/sirli-lavash-640.jpg` | JPEG, 640x640 | 81,463 | Retired: unused menu variant |
| `public/images/menu/smash-pizza-320.jpg` | JPEG, 320x320 | 35,163 | 32,486 B WebP |
| `public/images/menu/smash-pizza-640.jpg` | JPEG, 640x640 | 136,779 | 141,470 B WebP |
| `public/images/menu/super-mixx-pizza-320.jpg` | JPEG, 320x320 | 32,714 | Retired: unused menu variant |
| `public/images/menu/super-mixx-pizza-640.jpg` | JPEG, 640x640 | 131,490 | Retired: unused menu variant |
| `public/images/menu/sutli-choy-320.jpg` | JPEG, 320x320 | 22,811 | 16,240 B WebP |
| `public/images/menu/sutli-choy-640.jpg` | JPEG, 640x640 | 85,178 | 67,068 B WebP |
| `public/images/menu/tandir-lavash-320.jpg` | JPEG, 320x320 | 20,492 | 14,144 B WebP |
| `public/images/menu/tandir-lavash-640.jpg` | JPEG, 640x640 | 65,384 | 47,530 B WebP |
| `public/images/menu/tempura-roll-320.jpg` | JPEG, 320x320 | 24,069 | 16,740 B WebP |
| `public/images/menu/tempura-roll-640.jpg` | JPEG, 640x640 | 78,166 | 57,416 B WebP |
| `public/images/menu/tovuqli-pizza-320.jpg` | JPEG, 320x320 | 33,942 | 30,992 B WebP |
| `public/images/menu/tovuqli-pizza-640.jpg` | JPEG, 640x640 | 123,002 | 120,042 B WebP |
| `public/images/menu/waffle-ice-cream-320.jpg` | JPEG, 320x320 | 27,108 | 20,584 B WebP |
| `public/images/menu/waffle-ice-cream-640.jpg` | JPEG, 640x640 | 85,474 | 65,352 B WebP |
| `public/images/og-cover.jpg` | JPEG, 1200x630 | 137,571 | 125,062 B WebP |
| `public/images/smash-burger-logo.jpg` | JPEG, 768x768 | 102,122 | 52,202 B WebP |
| `public/videos/burger.mp4` | 640x360, 24 fps, 00:00:07.04 | 1,840,486 | 307,897 B MP4, H.264, no audio |
| `public/videos/hot-dog.mp4` | 640x360, 24 fps, 00:00:07.04 | 840,009 | 319,390 B MP4, H.264, no audio |
| `public/videos/ichimliklar.mp4` | 640x360, 24 fps, 00:00:07.04 | 1,253,952 | 468,587 B MP4, H.264, no audio |
| `public/videos/lavash.mp4` | 640x360, 24 fps, 00:00:07.04 | 2,037,859 | 412,492 B MP4, H.264, no audio |
| `public/videos/loading-video.mp4` | 1280x720, 24 fps, 00:00:05.03 | 1,334,903 | 608,671 B MP4, H.264, no audio |
| `public/videos/mobile-loading-video.mp4` | 720x1280, 24 fps, 00:00:05.03 | 1,793,596 | 834,019 B MP4, H.264, no audio |
| `public/videos/pitsalar.mp4` | 1280x720, 24 fps, 00:00:07.04 | 4,629,350 | 1,525,384 B MP4, H.264, no audio |
| `public/videos/shirinliklr.mp4` | 640x360, 24 fps, 00:00:06.04 | 884,602 | 347,026 B MP4, H.264, no audio |
| `public/videos/smashallcategoryvid.mp4` | 852x480, 24 fps, 00:00:07.06 | 2,275,362 | 737,466 B MP4, H.264, no audio |
| `public/videos/sushi.mp4` | 640x360, 24 fps, 00:00:07.04 | 2,139,336 | 461,458 B MP4, H.264, no audio |

## Source-photo archive sizes

These original files remain unchanged in `assets-source/`; they are not shipped as runtime assets.

| Source path | Format / dimensions | Bytes |
| --- | --- | ---: |
| `assets-source/hero-burger.jpg` | JPEG, 1400x1163 | 210,783 |
| `assets-source/real-photos/real-01.jpg` | JPEG, 1920x2560 | 387,083 |
| `assets-source/real-photos/real-02.jpg` | JPEG, 1920x2560 | 594,308 |
| `assets-source/real-photos/real-03.jpg` | JPEG, 1920x2560 | 182,936 |
| `assets-source/real-photos/real-04.jpg` | JPEG, 1920x2560 | 502,682 |
| `assets-source/real-photos/real-05.jpg` | JPEG, 1920x2560 | 454,917 |
| `assets-source/real-photos/real-06.jpg` | JPEG, 1920x2560 | 688,410 |
| `assets-source/real-photos/real-07.jpg` | JPEG, 1920x2560 | 528,283 |
| `assets-source/real-photos/real-08.jpg` | JPEG, 1920x2560 | 629,338 |
| `assets-source/real-photos/real-09.jpg` | JPEG, 1920x2560 | 329,121 |
| `assets-source/real-photos/real-10.jpg` | JPEG, 1920x2560 | 388,141 |
| `assets-source/real-photos/real-11.jpg` | JPEG, 1920x2560 | 372,253 |
| `assets-source/real-photos/real-12.jpg` | JPEG, 1920x2560 | 330,167 |
| `assets-source/real-photos/real-13.jpg` | JPEG, 1920x2560 | 310,905 |
| `assets-source/real-photos/real-14.jpg` | JPEG, 1920x2560 | 392,577 |
| `assets-source/real-photos/real-15.jpg` | JPEG, 1920x2560 | 407,512 |
| `assets-source/real-photos/real-16.jpg` | JPEG, 1920x2560 | 289,985 |
| `assets-source/real-photos/real-17.jpg` | JPEG, 1920x2560 | 246,196 |
| `assets-source/real-photos/real-18.jpg` | JPEG, 1920x2560 | 404,951 |
| `assets-source/user-dessert-photos/mevali-vafli-new.png` | PNG, 768x1008 | 1,442,102 |
| `assets-source/user-dessert-photos/vaflifruktoviy.jpg` | JPEG, 1200x896 | 167,879 |
| `assets-source/user-dessert-photos/vaflimorojenoy.jpg` | JPEG, 714x1280 | 142,517 |
| `assets-source/user-drinks-photos/mevalichoy.jpg` | JPEG, 1200x896 | 152,182 |
| `assets-source/user-drinks-photos/sutlichoy.jpg` | JPEG, 1024x1024 | 164,718 |
| `assets-source/user-lavash-photos/donar.jpg` | JPEG, 599x943 | 97,631 |
| `assets-source/user-lavash-photos/pishloqlilavash.jpg` | PNG, 768x1024 | 1,246,776 |
| `assets-source/user-pizza-photos/donar-pizza.png` | PNG, 768x768 | 1,497,290 |
| `assets-source/user-pizza-photos/ijjon-pizza.jpg` | JPEG, 1024x1024 | 357,800 |
| `assets-source/user-pizza-photos/margarita-pizza.jpg` | JPEG, 1024x1024 | 320,989 |
| `assets-source/user-pizza-photos/mixx-pizza-new.jpg` | PNG, 768x768 | 1,570,453 |
| `assets-source/user-pizza-photos/mixx-pizza.jpg` | JPEG, 1024x1024 | 347,630 |
| `assets-source/user-pizza-photos/pepperoni-pizza.jpg` | JPEG, 1024x1024 | 359,776 |
| `assets-source/user-pizza-photos/sezar-pizza.jpg` | JPEG, 1024x1024 | 326,934 |
| `assets-source/user-pizza-photos/smash-pizza.jpg` | JPEG, 1024x1024 | 367,045 |
| `assets-source/user-pizza-photos/super-mixx-pizza.jpg` | JPEG, 1024x1024 | 350,326 |
| `assets-source/user-pizza-photos/tovuqli-pizza.png` | PNG, 768x768 | 1,334,643 |
| `assets-source/user-sushi-photos/filadelfiysugrem.HEIC` | HEIC | 1,244,244 |
| `assets-source/user-sushi-photos/kaliforikulitsiy.HEIC` | HEIC | 1,273,682 |
| `assets-source/user-sushi-photos/lososisir.HEIC` | HEIC | 1,259,017 |
| `assets-source/user-sushi-photos/rolliikuritsi.HEIC` | HEIC | 1,294,244 |
| `assets-source/user-sushi-photos/zapechenniyrolfiladelfiya.HEIC` | HEIC | 1,162,084 |
| `assets-source/user-sushi-photos/zapechonniyrolitempura.HEIC` | HEIC | 1,271,167 |

## Verification

- `npm run build` passes.
- All 37 product image bases resolve to both 320px and 640px WebP variants; all referenced static WebP/PNG images, video posters, and 10 MP4s exist.
- Production preview exercised all eight category selections and confirmed playback/posters. No requested image/video requests failed.
- Mobile viewport tested at 390x844: the two-column grid remains within the viewport, with no horizontal document overflow; no loaded card image was broken.
- Video frame counts, dimensions, and frame rates match the original files; optimized videos have no audio streams.
- Representative image and video frames were compared before/after. No cropping, resizing of menu images, or video aspect-ratio changes were introduced.
