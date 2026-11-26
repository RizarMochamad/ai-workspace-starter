# Kebijakan aset: hanya yang berlisensi bebas

Tata cara dari referensi boleh ditiru, tetapi **aset selalu dicari dari sumber berlisensi bebas**.
Aset pihak ketiga yang ada di prompt referensi tidak pernah dipakai.

## Urutan prioritas

1. **Aset milik sendiri** (foto produk, logo, foto lokasi).
2. **Prosedural** (gradien, canvas, shader, SVG buatan sendiri). Bebas lisensi dan paling ringan. Lihat gravity/flowstate.
3. **Sumber bebas** di tabel di bawah.
4. Tidak ada yang cocok → pakai placeholder netral dan **tanyakan pengguna**. Jangan pakai aset berbayar
   atau API generator berbayar.

## Sumber yang boleh

| Jenis | Sumber | Lisensi (cek ulang di halaman aset) | Atribusi |
|---|---|---|---|
| Foto | Unsplash (unsplash.com) | Unsplash License: boleh komersial dan diubah; dilarang menjual foto apa adanya atau membuat layanan pesaing | Tidak wajib, dianjurkan |
| Foto & video | Pexels (pexels.com) | Pexels License: boleh komersial; orang yang dapat dikenali tidak boleh dipakai seolah-olah mendukung produk | Tidak wajib |
| Foto, video, ilustrasi | Pixabay (pixabay.com) | Pixabay Content License, mirip Pexels | Tidak wajib |
| Video pendek | Mixkit (mixkit.co) | Mixkit Free License (cek kategori; ada aset "restricted") | Tidak wajib |
| HDRI, tekstur, model 3D | Poly Haven (polyhaven.com) | CC0 | Tidak wajib |
| Model 3D low-poly, ikon | Kenney (kenney.nl) | CC0 | Tidak wajib |
| Model 3D | Sketchfab (filter "Downloadable" + lisensi) | Per model: CC0 aman; **CC-BY wajib atribusi**; hindari NC/ND untuk bisnis | Sesuai lisensi |
| Model 3D sampel | KhronosGroup glTF-Sample-Assets | Per model (banyak CC0/CC-BY) | Sesuai lisensi |
| Font | Google Fonts | SIL OFL / Apache | Tidak wajib |
| Font | Fontshare (fontshare.com) | ITF Free Font License, boleh komersial | Tidak wajib |
| Ikon | Lucide (ISC), Heroicons (MIT), Tabler (MIT) | Permisif | Simpan teks lisensi di kode |

## Prosedur wajib

1. **Unduh ke `assets/` proyek**, jangan hotlink. Situs harus jalan lokal dan tidak bergantung pada server orang lain.
2. **Kompres sebelum dipakai**: lebar maksimal 2400px untuk hero, kualitas sekitar 70 (JPG/WebP), dan video di bawah 8 MB.
3. **Catat di `assets/CREDITS.md`** setiap aset: nama file, URL halaman sumber, pembuat, lisensi, tanggal unduh.
4. Untuk model 3D, cek ukuran (≤ 3 MB idealnya) dan apakah memakai Draco. Kalau ya, decoder harus dari CDN three.js versi yang sama.
5. Orang dalam foto: hindari wajah yang dapat dikenali kalau foto dipakai untuk mengiklankan produk.
6. Gagal memuat aset harus terlihat (`WB.assetError`), bukan layar kosong.

## Contoh catatan CREDITS

| File | Sumber | Lisensi |
|---|---|---|
| `assets/hero/contoh.jpg` | Halaman foto di Unsplash | Unsplash License |
| `assets/vendor/lenis.min.js` | unpkg lenis@1.3.23 | MIT |
