# L3 — Sinematik / WebGL (panduan, belum ada template)

**Kapan:** kampanye unggulan, peluncuran besar, atau portofolio yang memang harus "wah". Biayanya paling tinggi,
baik waktu kerja maupun performa. Jangan dipakai untuk company profile biasa.

**Referensi:** `kimi.md` (standar rekayasa terlengkap), `laocoon.md` (orbit kamera per scroll),
`ascend.md` (planet + keyframe scroll), `flowstate.md` (fluida, tanpa aset, MIT), `gravity.md` (fisika, tanpa aset).

## Aturan rekayasa (dari kimi, wajib)
1. **Device tier** (`WB.tier()`): DPR 1/1.25/1.5, tanpa antialias di mobile, efek mahal dimatikan di mobile, `freeze` saat reduced-motion atau perangkat hemat daya.
2. **Satu ticker** (`WB.subscribe`), render hanya saat kanvas terlihat (`WB.loopInView`) dan tab aktif.
3. **Loader menunggu `ready` nyata**: tekstur di-upload, shader dikompilasi (`renderer.compileAsync`), lalu satu frame dirender.
4. **Kegagalan aset terlihat** (`WB.assetError`); sediakan fallback tanpa WebGL (gambar statis + loader langsung terangkat).
5. Pin versi three.js. Shader yang menyuntik chunk (`onBeforeCompile`) terikat versi tertentu (ascend memakai r143).
6. Hanya `transform` dan uniform yang dianimasikan; tidak ada alokasi objek di loop render.

## Kerangka
1. Mulai dari template L1. Canvas WebGL `position:fixed` di belakang, konten L1 di atasnya (pola ascend/gravity).
2. Pilih satu "momen khas" saja dari katalog: `scroll-orbit`, `planet-scroll`, `physics-field`, `fluid-ink`, `wave-shader`, atau `depth-portrait`. Jangan ditumpuk.
3. Bila memakai aset (model/HDR): Poly Haven (CC0) untuk HDR, model CC0/CC-BY dengan atribusi.
4. Uji khusus: FPS di 1440 (DevTools Performance), mobile 390 (tier mobile aktif), reduced-motion, dan WebGL dimatikan.

## Contoh ide
`fluid-ink` dengan palet hangat sebagai "kopi diaduk", atau `physics-field` dengan partikel yang jatuh lalu membentuk logo.
Keduanya tanpa aset pihak ketiga.
