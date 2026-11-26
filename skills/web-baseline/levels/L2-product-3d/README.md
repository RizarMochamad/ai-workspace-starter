# L2 — Showcase produk 3D (panduan, belum ada template)

**Kapan:** peluncuran produk tunggal yang butuh "sentuhan fisik", misalnya kemasan kopi 3D yang bisa
diputar atau koreografi saat ganti varian. Biasanya satu layar hero ditambah beberapa section L1 di bawahnya.

**Referensi utama:** `soda.md` (model-viewer + GSAP), `gravity.md` (bola fisika three.js, tanpa aset).

## Kerangka
1. Mulai dari template L1 (`new-site.ps1`), lalu ganti hero dengan panggung 3D.
2. Pustaka: `<model-viewer>` untuk satu model produk (paling ringan, ada poster/fallback bawaan), atau three.js bila butuh fisika/partikel. Versi CDN harus dipin.
3. Model `.glb` berlisensi bebas atau buatan sendiri (Blender). Simpan di `assets/models/`, ukuran ≤ 3 MB, catat di CREDITS.
4. Efek dari katalog: `model-cursor-tilt`, `variant-switch`, `orbit-particles`, `bubbles`, `physics-field`.
5. Wajib: `WB.tier()` (partikel dikurangi di mobile, mis. 96→54 seperti gravity), `WB.loopInView`,
   loader menunggu event `load` model (bukan timer), dan poster statis bila WebGL tidak tersedia.
6. Jalankan lewat server lokal (fetch model diblokir di `file://`).

## Contoh ide
Kemasan produk berputar mengikuti kursor. Klik varian memicu `variant-switch`: latar berganti warna, kemasan berputar 720° lalu labelnya tertukar.

Saat L2 pertama kali dibangun di proyek nyata, angkat kerangkanya jadi `levels/L2-product-3d/` (template) dan catat di CHANGELOG.
