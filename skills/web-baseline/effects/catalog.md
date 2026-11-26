# Katalog efek web-baseline

Setiap efek berdiri sendiri: bisa dipasang, dicopot, atau diganti tanpa membongkar bagian lain.
**Status:** `modul` = sudah ada file JS siap pakai di `effects/` atau `core/engine.js`; `pola` = hanya ringkasan
parameter di tabel (file sumber referensi tidak disertakan di kit ini; tulis ulang dengan aset sendiri). Saat sebuah
`pola` dipakai di proyek nyata, angkat jadi `modul` di folder ini dan catat di `CHANGELOG.md`.

**Level minimal:** L1 editorial (DOM/CSS/canvas 2D) · L2 produk 3D (model 3D/GSAP) · L3 sinematik (three.js shader, scroll-camera).
**Biaya:** R ringan · S sedang · B berat (wajib device tier + loop-in-view + fallback).

## Fondasi (dipakai hampir semua situs)

| ID | Efek | Status | Sumber | Parameter kunci | Catatan |
|---|---|---|---|---|---|
| adaptive-grid | Root font-size ikut viewport (1rem = 1 px desain) | modul `tokens.css`+`engine.js` | lumora, baseline, marcus-vane, flowstate, kai-nomura | 1920/1440/1024/640 → .833333/1.111111/1.5625/4.444444vw; scale-up coef .6666 | Varian `cqw` per section: kimi §Timeline (px(v)=v/1440·100 cqw) untuk blok berbingkai 1440 |
| spring | Spring {tension, friction} vanilla | modul `WB.spring` | semua | hover {320,18}, reveal {200,24}, lift {260,22} | Tabel spring→durasi: marcus-vane §Motion system |
| lenis | Smooth scroll + kunci scroll | modul `WB.initScroll/lock/unlock` | lumora, baseline, ascend | `smoothWheel:true`; Ascend `duration:1.15, touchMultiplier:1.5` | Gravity: smooth-scroll lerp .09 buatan sendiri |
| tier | Device tier & anggaran efek | modul `WB.tier` | kimi §tier module | mobile/tablet/desktop, maxDpr 1/1.25/1.5, frameInterval 60fps-2ms | WAJIB untuk efek B |
| ticker | Satu rAF bersama + loop hanya saat terlihat | modul `WB.subscribe/loopInView` | kimi §motion engine | +10 frame grace setelah keluar layar | |
| asset-error | Banner saat aset gagal | modul `WB.assetError/watchImages` | kimi §Assets | — | Jangan biarkan gagal diam-diam |

## Teks

| ID | Efek | Lvl | Status | Sumber | Parameter kunci |
|---|---|---|---|---|---|
| line-reveal | Baris naik dari klip | L1 R | modul `.split.lines` | lumora, kai-nomura, marcus-vane | 900–1000ms easeOutCubic/Expo, stagger 90–140ms, translateY 105–110% |
| word-reveal | Kata naik + fade | L1 R | modul `.split.words` | lumora §About, flowstate, kai-nomura | stagger 10–85ms, 600–720ms easeOutQuart, y 14–26px |
| letter-reveal | Huruf per huruf | L1 R | modul `.split.letters` | marcus-vane §Hero, kimi | stagger 22–52ms, 900ms easeOutExpo |
| blur-reveal | Huruf/kata naik + blur→tajam | L1 R | modul `.split.blur` (+lines/letters) | laocoon §slides, loopstack | blur 12–20px, stagger .035–.1s, `cubic-bezier(.05,.9,.1,1)` |
| slide-x-letters | Wordmark raksasa huruf masuk dari kiri | L1 R | pola | loopstack §Big wordmark | translateX(-105%), 1.2s, stagger .09s |
| replay-on-change | Reveal diputar ulang saat konten berganti | L1 R | modul `WB.replay` | baseline §Trust, marcus-vane §Voices | — |
| ghost-words | Kata raksasa abu-abu + parallax X berlawanan | L1 R | pola | baseline §Trust | 8.2vw, x ±2–4% per kata |
| marquee | Ticker tak berujung | L1 R | pola | marcus-vane §Marquee, gravity §Footer | 22–26s linear, konten digandakan, translateX(-50%) |

## Hero & latar

| ID | Efek | Lvl | Status | Sumber | Parameter kunci |
|---|---|---|---|---|---|
| liquid-reveal | Kursor melukis gambar kedua (canvas 2D) | L1 S | **modul** `effects/liquid-reveal.js` | lumora §Hero A | brushRadius 143, decay .016, fadeFrames 120 |
| parallax-plate | Foto hero oversize bergeser saat scroll | L1 R | modul `WB.parallax` | baseline §Hero | top -16%, height 132%, translateY 0→12% |
| video-bg | Video loop + gradien penyatu | L1 S | pola | loopstack §Background video | container 90vh, video 110%, gradien atas -30vh |
| liquid-image | Distorsi SVG feTurbulence saat hover | L1 S | pola | marcus-vane §LiquidImage | baseFrequency .009→.022, scale 1→22–30, spring {140,13} |
| contour-field | Garis kontur bergerak (marching squares 2D) | L1 S | pola | kimi §5 contour backdrop | 96 sel, LINE_SCALE 3.8, 2.5 band, redraw 24ms |
| chequer-dissolve | Sambungan section papan catur terurai | L1 S | pola | kimi §3 chequered dissolve | CELL 24, SOLID_UNTIL .16, LIFT 2 |
| halftone-reticle | Peta titik halftone + reticle kursor | L2 B | pola | kimi §halftone | 8.004 titik, threshold .34 |
| fluid-ink | Simulasi fluida WebGL (tinta) | L3 B | pola (MIT, Pavel Dobryakov) | flowstate §WebGL | SIM 200, DYE 512, CURL 42, auto-cursor orbit |
| wave-shader | Latar shader gelombang logam | L3 S | pola | laocoon §Background shader | time×.08, freq 2.4/3.2/4.0, palet berubah per scroll |
| sparks | Partikel api additive | L3 S | pola | laocoon §Forge sparks | 450 titik, size .025 |
| bubbles | Gelembung PNG naik | L2 R | pola | soda §Bubbles | tiap 400ms, 10–30px, 4–10s |
| starfield | Bintang berkedip | L3 S | pola | ascend §Starfield | 1400 titik r=90 |

## 3D & scroll sinematik

| ID | Efek | Lvl | Status | Sumber | Parameter kunci |
|---|---|---|---|---|---|
| model-cursor-tilt | Model 3D condong ke kursor | L2 S | pola | soda §animate (model-viewer) | orbit x·40°, y·20°, lerp .05 |
| variant-switch | Ganti varian: bg morph + spin 720° + tekstur | L2 S | pola | soda §switchFlavor | 0.6s power2.in → 1.5s back.out(.7) |
| orbit-particles | Objek 3D melayang, ditolak kursor | L2 B | pola | soda §berries, gravity §physics | radius 400px, force -80; gravity: repel 4.4, 96/54 bola |
| physics-field | Bola fisika Verlet: jatuh, membentuk logo/hati | L3 B | pola | gravity §loop | 4 sub-step, restitution .3–.65 |
| scroll-orbit | Kamera mengitari model 360° mengikuti scroll | L3 B | pola | laocoon §animate | phi = scroll·2π, lerp .025, body 900vh |
| planet-scroll | Globe shader dengan keyframe posisi per scroll | L3 B | pola | ascend §Scroll storytelling | STOPS_X/Y/S, damping dt·3.2 |
| depth-portrait | Foto + depth/normal map + helm terbakar | L3 B | pola | kimi §2 hero scene | burn 4s, trail capsule mask |
| sticky-stack | Section menumpuk, yang tertutup mengecil + gelap | L1 S | pola | kimi §sticky stack | scale .9, shade .55 |
| circuit-trace | Garis menelusuri jalur SVG/canvas dengan kepala panas | L2 S | pola | kimi §The lap | 6s, CORNER_BRAKE 9 |
| scroll-count | Angka naik sesuai posisi scroll | L1 R | modul `WB.countUp` | lumora §Stats | top-bottom → center-center, throttle 30ms |

## Interaksi & UI

| ID | Efek | Lvl | Status | Sumber | Parameter kunci |
|---|---|---|---|---|---|
| loader-counter | Panel gelap hitung 000→100 lalu naik | L1 R | modul `WB.loader` | lumora §PageLoader, marcus-vane | 1300–2000ms easeInOutCubic; tidak boleh 100 sebelum aset siap |
| loader-curtain | Tirai wordmark + bar tipis | L1 R | pola | baseline §loader | MIN 1400 / MAX 2600 / EXIT 850 |
| loader-veil | Veil siluet terisi, naik saat scene siap | L3 R | pola | kimi §loading veil, gravity §loader | merayap ke .7/.92, selesai saat `ready` |
| hover-spring | Hover pegas deklaratif `data-hs` | L1 R | modul `WB.bindHover` | lumora §Shared recipes | nonaktif di layar sentuh |
| row-fill | Baris list terisi warna saat hover | L1 R | modul `WB.hoverSpring` | lumora §Services | {240,26} |
| custom-cursor | Cincin + pill kaca yang tertinggal | L1 R | pola | loopstack §cursor, laocoon §cursor | lerp .08 / .2, sembunyi di tombol |
| status-dot | Titik neon berdenyut | L1 R | pola | loopstack §blinking dot | 2s pulse + wave 0.6→2.3 |
| overlay-menu | Menu layar penuh, item stagger | L1 R | modul `WB.overlay` | lumora §NavMenu, kai-nomura §Modal | delay index·45+80ms; panel scaleY dari atas (kai-nomura) |
| request-modal | Modal form (stub) | L1 R | modul `WB.overlay` | lumora §RequestModal, baseline | submit tanpa jaringan sampai backend ada |
| carousel-card | Kartu berganti + titik | L1 R | pola | lumora §HeroCard, baseline §Collection | autoplay 3800ms, crossfade {210,24} |
| accordion | FAQ tinggi terukur + "+" berputar 45° | L1 R | pola | kai-nomura §FAQ | {240,32} / {300,22} |
| zigzag-gallery | Galeri asimetris 7/12 kolom + parallax | L1 R | pola | kai-nomura §Featured Works | odd col-start 6 + mt 6rem, ±2.5rem |
| palette-drawer | Drawer pengganti palet live | L2 R | pola | gravity §Studio Controls | — |
| timeline-rail | Rel progres + marker berputar | L1 S | pola | kimi §4 timeline | 5 putaran sepanjang rel |

## Gaya visual (pilih satu dominan per situs)

| ID | Gaya | Status | Sumber | Inti |
|---|---|---|---|---|
| style-glass | Glassmorphism | pola | ui-design-styles | blur 20px + putih 12% + border 25%; fallback `@supports` |
| style-neu | Neumorphism | pola | ui-design-styles | bayangan ganda terang/gelap, inset saat pressed; aksen wajib untuk kontras |
| style-brutal | Neobrutalism | pola | ui-design-styles | border 2–3px hitam, bayangan keras 4px, warna jenuh datar |
| style-flat | Flat Design | pola | ui-design-styles | pastel per area, chip pil, tanpa bayangan/gradien |
| style-minimal | Minimalism | pola | ui-design-styles | monokrom + 1 aksen, tipografi raksasa, whitespace lebar |
