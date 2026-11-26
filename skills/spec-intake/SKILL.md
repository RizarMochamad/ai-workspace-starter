---
name: spec-intake
description: Use FIRST, before any other skill, whenever the user asks to make, build, create, design or write something new (app, website, video, document, assignment, spreadsheet, script, diagram, image, automation). Interrogates the user until a written spec exists so the worker never decides what to build; skip for edits with exact instructions, bug fixes, questions and explanations.
---

# spec-intake — gerbang spesifikasi (wajib sebelum membuat sesuatu)

**Prinsip:** yang menentukan WAS (apa yang dibuat) adalah pengguna. Worker hanya menentukan HOW (cara) dan hanya
setelah spesifikasi disetujui. Hal yang belum ditentukan pengguna tidak boleh diisi dengan selera Worker:
tanyakan, atau catat eksplisit sebagai "diserahkan ke Worker" bila pengguna sendiri yang menyerahkannya.

Aturan ini MENGALAHKAN "jangan terlalu banyak bertanya" untuk tugas membuat sesuatu yang baru.
Tidak berlaku untuk pekerjaan di luar "Kapan dilewati".

## Kapan dilewati
- Edit/koreksi dengan instruksi persis ("ganti warna tombol jadi biru", "perbaiki rumus E5").
- Perbaikan bug, menjalankan perintah, pertanyaan faktual, penjelasan konsep, riset/ringkasan.
- Pengguna bilang "langsung kerjakan", "tanpa tanya", atau menyerahkan spesifikasi lengkap. Untuk spesifikasi
  lengkap: tulis ulang menjadi spec singkat, tandai bagian yang masih kosong, tanyakan HANYA yang kosong.
- Lanjutan pekerjaan yang spec-nya sudah disetujui di proyek yang sama (cek `SPEC.md`).

## Alur (urutan tetap)

### 0. Kumpulkan yang sudah diketahui (tanpa bertanya)
Baca konteks yang tersedia: pesan pengguna, berkas terlampir, `SPEC.md`/`PRD`/`brand.md`/`MOTION.md`/`AGENTS.md`
proyek, briefing ai-memory (bila terpasang), catatan proyek. Buat daftar "Sudah diketahui" dan tampilkan singkat untuk
dikonfirmasi. Jangan menanyakan ulang apa yang sudah terjawab.

### 1. Tentukan jenis dan kedalaman
- Jenis hasil → pilih bank pertanyaan di `references/question-banks.md` (bisa gabungan, mis. app + brand).
- Kedalaman, sebutkan ke pengguna dalam satu kalimat:
  - **Mini** (≤5 pertanyaan): artefak kecil, satu berkas, satu halaman, satu pesan/caption.
  - **Standar** (12-25): website, dokumen, spreadsheet, video pendek, skrip otomasi.
  - **Penuh** (30+, beberapa ronde): aplikasi/sistem, video panjang, skripsi/laporan besar, proyek multi-bagian.

### 2. Interogasi bertahap
- Ronde A = inti universal (bagian "Inti" di bank pertanyaan). Ronde B = khusus jenis. Ronde C = pendalaman
  atas jawaban yang kabur, bertentangan, atau membuka cabang baru. Lanjut sampai TIDAK ada butir terbuka.
- Gunakan alat form `ask` bila tersedia (maks ±6 pertanyaan per form, radio/checkbox + kolom bebas; tandai
  satu opsi "(rekomendasi)" tetapi jangan mengunci jawaban). Bila tidak ada, tulis daftar bernomor dalam satu
  pesan dan tunggu jawaban. Satu ronde per giliran; jangan menumpuk semua ronde sekaligus.
- Pertanyaan harus konkret dan bisa dijawab: berikan opsi, contoh, atau batas angka. Tanya angka nyata
  (ukuran, durasi, jumlah halaman, anggaran, tenggat), bukan "sesuai kebutuhan".
- Fakta, angka, kutipan, nama, dan konten hanya dari pengguna atau berkas yang ia tunjuk. Jangan dikarang.
  Bila tidak ada, catat sebagai "pengguna menyediakan: ..." atau "placeholder yang disetujui".
- Jawaban "terserah"/"bebas": catat `[Diserahkan ke Worker] <butir> → default yang akan dipakai: <...>` dan
  minta konfirmasi singkat. Delegasi hanya berlaku untuk butir itu.
- Tunjukkan kontradiksi dengan sopan ("Tadi kamu minta X, ini bertabrakan dengan Y. Mana yang dipakai?").
- Pakai bahasa yang dipakai pengguna, dengan nada sopan dan jelas.

### 3. Tulis spesifikasi
Isi `references/spec-template.md` dan simpan sebagai `SPEC.md` di folder proyek (atau berkas yang pengguna
tunjuk; bila belum ada folder proyek, tanyakan lokasinya). Setiap butir harus bisa diuji ("selesai" itu apa).
Wajib ada: Tujuan, Audiens, Ruang lingkup (termasuk TIDAK termasuk), Daftar kebutuhan bernomor, Konten & sumbernya,
Referensi, Batasan, Format & lokasi hasil, Kriteria penerimaan, Butir yang diserahkan ke Worker, Butir terbuka (harus 0).

### 4. Gerbang persetujuan
Tampilkan ringkasan spec dan tanya: **setuju / revisi**. Jangan menulis kode, membuat berkas hasil, atau
memanggil skill pembuat sebelum ada persetujuan eksplisit. Revisi → perbarui `SPEC.md` → minta persetujuan lagi.

### 5. Serah-terima ke skill pembuat
Sebutkan skill yang akan menjalankan spec (mis. `web-baseline`, `fullstack-baseline`, `launch-video`,
`prd-standard`). Pertanyaan pembuka milik skill itu dianggap SUDAH TERJAWAB oleh spec; jangan diulang.
Jika skill pembuat perlu keputusan yang tidak ada di spec → berhenti dan tanyakan, jangan menebak.
Perubahan lingkup di tengah jalan: perbarui `SPEC.md`, minta persetujuan, baru lanjut.

### 6. Verifikasi
Di akhir, cocokkan hasil dengan Kriteria penerimaan dalam spec butir demi butir (lulus/gagal + bukti), laporkan
penyimpangan sekecil apa pun. Jangan menambah fitur di luar spec.

## Larangan
- Memulai membangun sebelum spec disetujui. Menambah fitur, halaman, gaya, atau isi "supaya lebih bagus".
- Menanyakan hal yang jawabannya sudah ada di berkas/konteks. Menyembunyikan asumsi: tiap asumsi ditulis di spec.
- Mengarang data/konten. Memakai selera Worker untuk keputusan desain tanpa persetujuan pengguna.
