# Bank pertanyaan spec-intake

Pakai "Inti" untuk semua jenis, lalu bank jenisnya. Lewati butir yang sudah terjawab di konteks. Ubah butir
menjadi pertanyaan dengan opsi/angka bila memungkinkan. Satu ronde ≈ 6 pertanyaan.

## Inti (Ronde A, semua jenis)
1. Apa persisnya yang mau dibuat? (satu kalimat + contoh hasil jadi yang kamu bayangkan)
2. Untuk apa dan siapa yang memakai/melihat? (audiens, level pengetahuan, jumlah)
3. Setelah selesai, apa tanda ini berhasil? (angka/uji/perilaku yang diharapkan)
4. Apa yang WAJIB ada? Apa yang TIDAK boleh ada atau tidak perlu?
5. Konten, fakta, angka, nama, logo, data: siapa yang menyediakan dan di mana berkasnya?
6. Referensi: contoh yang kamu suka/benci (tautan, gambar, berkas) dan apa yang diambil dari masing-masing.
7. Batasan: tenggat, anggaran, alat/bahasa/platform wajib atau terlarang, format khusus (dosen/instansi/klien).
8. Bentuk hasil akhir: format berkas, ukuran/durasi/halaman, nama, lokasi simpan.
9. Siapa yang menyetujui hasil, dan boleh ada berapa putaran revisi?
10. Hal yang boleh Worker putuskan sendiri (sebutkan per butir) dan yang harus selalu ditanyakan.

## Website / landing page / company profile
Tujuan halaman (leads, jual, informasi) dan aksi utama (CTA); daftar halaman/seksi berurutan; teks tiap seksi
(sumber); bahasa; merek (warna hex, font, logo, nada); gaya (3 referensi + yang diambil); foto/ilustrasi/video
(milik siapa, lisensi); fitur (formulir, WhatsApp, peta, blog, multibahasa, analitik); perangkat target dan
breakpoint; SEO (kata kunci, domain, meta); performa (target skor); hosting/domain; animasi (level, mana yang
tidak boleh); aksesibilitas; konten dinamis atau statis; siapa yang mengedit konten nanti.

## Aplikasi fullstack / sistem / API
Masalah yang diselesaikan dan siapa penggunanya (peran + izin per peran); alur pengguna utama langkah demi
langkah; daftar fitur wajib vs nanti; entitas data dan relasinya (atau data contoh); login dan metode
(email, Google, nomor HP); integrasi pihak ketiga (pembayaran, WA, email, peta); aturan bisnis dan perhitungan
(beri contoh angka); volume pengguna/data; perangkat (web/mobile); bahasa antarmuka; laporan/ekspor;
notifikasi; keamanan/privasi/regulasi (mis. data pasien); tempat deploy dan anggaran; migrasi data lama;
stack yang diwajibkan atau dilarang; kriteria uji tiap fitur; yang sengaja DITUNDA.

## Aplikasi mobile
Platform (iOS/Android/keduanya), offline atau online, izin perangkat (kamera, lokasi, notifikasi), alur
layar demi layar, akun, distribusi (store/APK), bahasa, aksesibilitas, tema gelap.

## Skrip / otomasi / bot / ekstensi
Pemicu dan frekuensi; masukan (format, contoh nyata) dan keluaran; sistem yang disentuh dan izin yang boleh;
penanganan error dan notifikasi; di mana berjalan (PC, VPS, cloud); kredensial disimpan di mana (jangan dikirim
di chat); batas aman (dry-run, batas laju, tindakan yang tidak boleh otomatis); log; cara menghentikan.

## Video / animasi / motion graphics
Pesan utama dan tindakan yang diinginkan penonton; platform dan rasio (16:9, 9:16, 1:1, 4:5); durasi persis;
gaya (satu nama gaya + referensi); aset (logo SVG, footage, tangkapan layar produk, data, font, warna hex);
teks/copy per adegan (sumber); suara: tanpa audio, musik (BPM/berkas/lisensi), narasi (siapa, bahasa);
subtitle; daftar adegan atau izinkan storyboard untuk disetujui dulu; CTA akhir; hal terlarang (efek, warna,
klaim); resolusi/fps/format ekspor; versi turunan (Reel, loop, GIF).

## Gambar / logo / desain visual / banner / thumbnail
Fungsi dan tempat tampil; ukuran piksel/rasio dan resolusi cetak; teks yang harus tertulis persis; elemen
wajib dipertahankan (logo, karakter); palet dan font; suasana (cerah/gelap, glow, partikel); referensi dan yang
dihindari; jumlah varian; latar transparan atau tidak; format berkas; hak pakai aset.

## Dokumen / makalah / laporan / tugas kuliah
Mata kuliah, topik, dan konteks (bila Cloud System tanpa topik lain: HIS di GCP); aturan dosen persis (format,
penomoran, huruf/spasi/margin, sitasi gaya apa, jumlah halaman/kata, struktur bab); tujuan penilaian/rubrik;
sumber wajib dan batas tahun; data/studi kasus dari pengguna; gaya bahasa dan sudut pandang; apa yang boleh
dan tidak boleh dibantu AI menurut dosen; tenggat; format penyerahan (docx/pdf); daftar pustaka di akhir;
bagian yang sudah dikerjakan dan harus dipertahankan.

## Presentasi / slide
Durasi bicara dan jumlah slide; audiens; alur argumen; data/grafik (sumber); template/merek; catatan pembicara;
gaya visual; format (PPTX/HTML/PDF); bahasa.

## Spreadsheet / Excel / dashboard
Tujuan dan keputusan yang dibantu; berkas sumber dan struktur sheet yang harus dipertahankan; kolom, tipe, dan
aturan validasi; rumus/aturan perhitungan dengan contoh angka; periode data; saldo awal dan sumber rekonsiliasi;
ringkasan/grafik yang diminta; siapa yang mengisi dan kapan; proteksi sel; format tanggal/mata uang.

## Diagram (UML / DFD / arsitektur)
Jenis diagram dan notasi wajib (StarUML/PlantUML/draw.io), topik dan batas sistem, aktor/entitas, alur/proses,
level (DFD 0/1/2), aturan penamaan dosen, bentuk keluaran (gambar/teks/kode). Bila pengguna berkata "jangan
gambar": berikan struktur teks, bukan gambar.

## Konten sosial / skrip / caption (video pendek, Reels)
Platform, durasi, tujuan (hook, retensi, jualan), persona dan nada, topik dan fakta yang benar, struktur
(hook 3 detik, isi, CTA), penanda [CUT]/[ZOOM] diperlukan atau tidak, hashtag, bahasa/dialek, hal terlarang.

## Copywriting / email / pesan penjualan
Penawaran persis dan harga, audiens dan masalahnya, bukti (testimoni/angka dari pengguna), nada, panjang,
CTA tunggal, kanal, kepatuhan/klaim terlarang, jumlah varian untuk uji.

## Analisis data / riset / rencana trading
Pertanyaan keputusan yang dijawab; data sumber dan periodenya; metode/indikator yang dipakai; keluaran
(tabel/grafik/rekomendasi); batas risiko dan aturan terbaru pengguna (mis. risiko per trade); pembedaan
analisis vs kepastian. Jangan menjanjikan hasil pasar.

## Skill / agen / prompt / konfigurasi AI
Tugas berulang yang diotomasi; pemicu penggunaan; masukan/keluaran; alat yang boleh dipakai; batasan izin;
contoh percakapan baik dan buruk; di AI mana dipakai; cara menguji.

## Pertanyaan penutup (semua jenis, sebelum menulis spec)
- Ada hal lain yang belum kutanya tetapi penting bagimu?
- Ada hal yang sudah pernah kamu coba dan gagal/tidak disukai?
- Dari semua tadi, mana 3 hal terpenting bila waktu terbatas?
