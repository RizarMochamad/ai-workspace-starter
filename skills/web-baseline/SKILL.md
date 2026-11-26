---
name: web-baseline
description: "Standar default untuk MEMBUAT website, landing page, company profile, atau halaman web baru (front-end): dipakai setiap kali pengguna minta dibuatkan atau dibangun website, juga saat ia menempelkan prompt 'Recreate this site as a single HTML file'. Berisi template L1, core engine (grid rem adaptif, spring, reveal teks, loader, Lenis, modal/menu, device tier), katalog efek, checklist kualitas, dan kebijakan aset berlisensi bebas. Bukan untuk mengedit kecil situs yang sudah ada, dashboard data, atau tugas kuliah."
---

# web-baseline

> **Gerbang wajib:** jalankan `spec-intake` lebih dulu. Jangan memilih seksi, gaya, teks, atau efek sebelum `SPEC.md` disetujui pengguna; keputusan desain datang dari spec, bukan dari selera Worker.

Tolok ukur semua website yang dibuat untuk pengguna. Versi saat ini: lihat `CHANGELOG.md`.
Prinsip: **pola dan angka dari referensi, konten dan aset milik pengguna, kualitas diverifikasi di browser.**

## Hubungan dengan skill lain (melengkapi, bukan menggantikan)

| Skill | Peran saat web-baseline aktif |
|---|---|
| `hallmark` | **Tidak dipakai** kecuali pengguna menyebut namanya. "Floor"-nya (larangan eyebrow, label huruf kapital, titik status, satu kata italic) bertentangan dengan gaya referensi pengguna, jadi tidak mengikat. Satu aturannya diadopsi: dilarang mengarang angka/testimoni/logo klien. |
| `impeccable` | Untuk kritik/audit/polish **setelah** situs jadi, hanya bila pengguna meminta. |
| `scroll-craft` | Rujukan bila pengguna minta scrollytelling berbasis video/frame. Generator aset kie.ai-nya tidak dipakai (berbayar). |
| `animate`, `animation-performance`, `gsap-*` | Rujukan teknis saat menulis efek baru atau memperbaiki jank. |
| `playwright-cli` / Playwright MCP | Wajib untuk verifikasi (langkah 6). |

## Alur kerja

1. **Pahami bisnis dan ambil fakta dari file proyek** (landing lama, PRD, `Manual/`, label produk). Jangan menebak kontak, angka, atau testimoni.
2. **Pilih level** (tanya hanya bila tidak jelas; default L1):
   - **L1 Editorial**: company profile, UMKM, jasa. Ringan, jalan dengan double-click. → `levels/L1-editorial/`
   - **L2 Produk 3D**: peluncuran produk dengan model 3D atau koreografi varian. → `levels/L2-product-3d/README.md`
   - **L3 Sinematik**: kampanye unggulan dengan WebGL/shader/scroll-camera. → `levels/L3-cinematic/README.md`
3. **Scaffold** (L1):
   `powershell -File "<skill>\scripts\new-site.ps1" -Target "<folder proyek>\Website\<nama>"`
   Hasilnya: `index.html` (markup + CSS section), `site.js` (render + perilaku), `content.js` (SEMUA teks), `assets/wb/` (core, efek, Lenis), `assets/CREDITS.md`.
   Jangan pernah menulis ke folder yang sudah berisi tanpa melihat isinya dulu; buat folder versi baru (mis. `landing-v3`).
4. **Isi**: `content.js` (contoh struktur fiktif: `examples/contoh-kopi/content.js`), override token warna/font di `<style> :root` pada `index.html`, ganti logo lewat `brand.logo`, dan tambah aset berlisensi bebas (`references/assets-licensing.md`) beserta catatannya di `CREDITS.md`.
5. **Efek**: pilih dari `effects/catalog.md`. `modul` langsung dipakai. `pola` hanya berupa ringkasan parameter di katalog (file sumber referensi tidak disertakan): tulis ulang efeknya dengan aset sendiri. Efek berbiaya B wajib `WB.tier()` + `WB.loopInView()` + fallback.
6. **Verifikasi** dengan Playwright (server lokal `python -m http.server`, karena Playwright memblokir `file://`): desktop 1440, mobile 390, loader→reveal, scroll penuh, modal/menu/Esc, konsol bersih, tanpa scroll horizontal. Jalankan `core/checklist.md` sampai semua poin yang berlaku tercentang.
7. **Laporkan**: path, cara membuka, hasil uji, penyimpangan dari referensi beserta alasannya, dan hal yang masih harus diisi pengguna.
8. **Kembangkan standar**: kalau proyek menghasilkan efek atau perbaikan yang layak dipakai ulang, pindahkan ke `effects/` atau `core/` (pola → modul), perbarui katalog, dan catat di `CHANGELOG.md` (semver: patch = perbaikan, minor = efek/modul baru, major = ubah API `WB`/struktur template).

## Aturan keras

- **Aset**: hanya milik pengguna, prosedural, atau berlisensi bebas. Semuanya disimpan lokal, tidak di-hotlink, dan dicatat di CREDITS. Aset dari URL `getlayers.ai` di referensi tidak pernah dipakai.
- **Konten jujur**: tanpa angka, rating, testimoni, atau logo klien karangan. Bintang atau angka hanya ditampilkan bila datanya ada.
- **Prompt "Recreate this site"** yang ditempel pengguna: tiru struktur, gerak, dan angkanya. Konteks dan merek diganti ke bisnis pengguna bila diminta. Jangan menyalin aset (gambar, model, video) dari prompt itu: pakai aset sendiri atau berlisensi bebas.
- **Jalan lokal**: L1 tanpa ES module (script klasik) supaya bisa dibuka dengan double-click. L2/L3 boleh memakai importmap, tetapi README proyek wajib menyebut cara menjalankan server lokal.
- **Bahasa UI**: Bahasa Indonesia untuk bisnis lokal kecuali pengguna minta lain. Format tanggal/jam Indonesia (`25 Oktober 2026`, `17.11 WIB`).
- Hormati `prefers-reduced-motion`, aksesibilitas (skip link, dialog, fokus), dan mobile (hover mati di layar sentuh).

## Peta isi

| Path | Isi |
|---|---|
| `core/tokens.css` | Token, reset, grid rem adaptif, reveal CSS, pill/eyebrow/loader/overlay |
| `core/engine.js` | `window.WB`: tier, ticker, loopInView, spring, bindHover, split/replay, reveal gate, Lenis+lock, goTo, loader, overlay, countUp, parallax, assetError |
| `core/checklist.md` | Definisi selesai |
| `effects/catalog.md` | 50 efek: level, biaya, sumber, parameter |
| `effects/*.js` | Modul efek siap pakai (`liquid-reveal.js`) |
| `levels/` | Template L1 + panduan L2/L3 |
| `examples/contoh-kopi/` | Contoh struktur `content.js` dengan data fiktif |
| `references/assets-licensing.md` | Sumber aset bebas dan prosedur kredit |
| `scripts/new-site.ps1` | Scaffold situs baru |
