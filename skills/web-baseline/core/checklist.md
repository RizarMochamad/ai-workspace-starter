# Checklist wajib web-baseline

Situs dianggap selesai hanya bila semua poin yang berlaku dicentang **dan diverifikasi di browser**
(Playwright), bukan hanya dibaca kodenya.

## A. Konten & kejujuran
- [ ] Semua copy sesuai bisnis pengguna; tidak ada sisa teks contoh atau referensi.
- [ ] **Tidak ada angka, testimoni, logo klien, atau rating karangan.** Pakai data dari file proyek; kalau belum ada, gunakan fakta yang bisa dibuktikan (tahun berdiri, sertifikat, jumlah varian) atau tanyakan.
- [ ] Bahasa sesuai audiens (default Bahasa Indonesia untuk bisnis lokal), `<html lang>` benar.
- [ ] Link kontak/sosial nyata atau ditandai jelas sebagai placeholder di laporan akhir.

## B. Aset
- [ ] Semua aset lokal di `assets/`, berlisensi bebas, tercatat di `assets/CREDITS.md`.
- [ ] Tidak ada hotlink ke `getlayers.ai` atau aset referensi lain.
- [ ] Gambar dikompres; `fetchpriority="high"` hanya untuk gambar LCP; sisanya `loading="lazy"`.
- [ ] Kegagalan aset terlihat (`WB.watchImages()` / `WB.assetError`).

## C. Gerak & performa
- [ ] Efek berat (biaya B di katalog) memakai `WB.tier()`: DPR dibatasi, versi ringan atau mati di mobile.
- [ ] Animasi kanvas/WebGL berjalan lewat `WB.loopInView` (berhenti saat tidak terlihat).
- [ ] Loader tidak mencapai 100% sebelum aset kritis benar-benar siap.
- [ ] `prefers-reduced-motion`: tidak ada animasi, semua konten langsung terlihat.
- [ ] Hover spring hanya untuk pointer halus; tidak ada efek hover "lengket" di layar sentuh.
- [ ] Hanya `transform`/`opacity`/`filter` yang dianimasikan untuk gerak (kecuali tinggi accordion terukur).

## D. Aksesibilitas
- [ ] Satu `<h1>`; tiap section punya heading; skip link ke `#main`.
- [ ] Teks terpecah (split) punya `aria-label` utuh; potongan span `aria-hidden`.
- [ ] Menu dan modal: `role="dialog"`, `aria-modal`, Esc menutup, fokus dipindah dan dikembalikan.
- [ ] Semua elemen interaktif bisa difokus dan punya `:focus-visible`.
- [ ] Kontras teks di atas foto/video cukup (scrim/vignette bila perlu).

## E. Responsif
- [ ] Diuji di 390, 768, 1024, 1440, dan 1920 lebar: tidak ada scroll horizontal, tidak ada teks terpotong.
- [ ] Watermark/judul raksasa dibatasi di mobile (mis. `5.5rem` di bawah 640px).
- [ ] Target sentuh ≥ 44px di mobile.

## F. Jalan lokal
- [ ] Level L1 bisa dibuka dengan double-click `index.html` (script klasik, tanpa ES module).
- [ ] Level L2/L3 (memuat model/HDR): sertakan cara menjalankan server lokal di README proyek
      (`python -m http.server 5173`), karena `file://` memblokir fetch model.
- [ ] Konsol bersih (selain favicon kalau belum dibuat).

## G. Laporan ke pengguna
- [ ] Sebut path file, cara membuka, apa yang diuji, apa yang menyimpang dari referensi dan alasannya, dan apa yang masih perlu diisi pengguna.
