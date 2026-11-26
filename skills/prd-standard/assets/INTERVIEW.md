# INTERVIEW — Wawancara 5 Pertanyaan Baku

Wawancara hanya SATU putaran. Semua pertanyaan ditanyakan bersamaan (lihat "Cara menanyakan" di bawah),
jawaban langsung dipakai mengisi PRD — tidak ada putaran tanya-jawab lanjutan. Pertanyaan memakai teks
persis di bawah ini (santai, boleh menyesuaikan kata pengganti dalam kurung siku dengan konteks proyek).

## Daftar pertanyaan

### Q1 — Siapa penggunanya (teks bebas)

> Ceritakan satu orang yang bakal butuh aplikasi ini. Sekarang dia ngapain buat ngurus [topik utama
> proyek]? (boleh sebut pekerjaan atau kebiasaannya)

- Tipe jawaban: **teks bebas** (1–3 kalimat).
- Dipakai untuk: **bagian 1 Overview** (persona, "Tujuan utama aplikasi" per persona) dan aktor di
  **bagian 2 Persyaratan Fungsional**.

### Q2 — Kemenangan pertama (pilih SATU)

> Pas pertama kali buka aplikasi, satu hal apa yang harus langsung beres biar dia merasa 'oh ini
> berguna'?

- Tipe jawaban: **pilih satu chip**.
- Dipakai untuk: **"Kemenangan pertama yang ditargetkan" di bagian 1** dan **inti Fase 1 di bagian 3**.

### Q3 — Fitur wajib (pilih beberapa)

> Dari fitur-fitur ini, mana 3 yang paling wajib ada duluan?

- Tipe jawaban: **pilih beberapa chip** (usahakan 3; boleh lebih bila user memaksa).
- Dipakai untuk: **fitur Fase 1–2 di bagian 3** (fitur terpilih masuk Fase 1 atau 2 sesuai urutan penting).

### Q4 — Pembeda (pilih beberapa)

> Apa yang bikin aplikasi ini lebih enak dibanding cara dia sekarang (buku catatan, notes HP,
> spreadsheet)?

- Tipe jawaban: **pilih beberapa chip**.
- Chip bawaan: **Semua di satu tempat**, **Dibantu AI**, **Tampilan rapi**, **Cepat dicari**,
  **Gampang dipakai**.
- Dipakai untuk: **"Manfaat yang diharapkan" di bagian 1** dan **Persyaratan Non-Fungsional di bagian 2**.

### Q5 — Alasan balik lagi (pilih beberapa)

> Apa yang bikin dia balik buka aplikasi ini tiap hari, bukan cuma sekali coba?

- Tipe jawaban: **pilih beberapa chip**.
- Chip bawaan: **Kebiasaan harian**, **Ingat tugas**, **Lihat uang keluar**, **Curhat ke AI**,
  **Progres kelihatan**.
- Dipakai untuk: **fitur retensi** (pengingat, riwayat, progres — masuk Fase 2–3 di bagian 3) dan
  **Persyaratan Non-Fungsional di bagian 2**.

## Cara membuat chip dari konteks proyek

1. Baca semua yang sudah user berikan (ide, contoh alat, file proyek, PRD lama).
2. Buat **4–6 chip** per pertanyaan yang paling relevan dengan konteks itu — bukan pertanyaan umum.
   Di Claude Code cukup **maksimal 4 chip** (batas opsi AskUserQuestion; kelebihan jawaban user tulis
   lewat Other).
   Contoh: untuk aplikasi catatan harian, Q3 diisi chip seperti "Tulis catatan cepat", "Cari catatan",
   "Tugas harian", "Catatan uang", "Pengingat", "Ringkasan AI".
3. Di **agen lain** (daftar bernomor), akhiri tiap kelompok chip dengan **"+ Lainnya"** — pilihan ini
   membuka isian teks bebas milik user (jawaban apa pun yang tidak tercakup chip tetap diterima dan
   dipakai). Di **Claude Code jangan menulis "+ Lainnya" sebagai opsi** — "Other" bawaan AskUserQuestion
   sudah berperan sebagai itu.
4. Chip Q4 dan Q5 memakai chip bawaan di atas; tambahkan 1–2 chip kustom bila konteks proyek
   jelas membutuhkannya.

## Aturan Lewati

Setiap pertanyaan boleh **dilewati** (user menjawab "lewati"; di Claude Code lewat Other, bukan sebagai
opsi tersendiri). Bila satu pertanyaan dilewati:

1. AI mengisi jawaban terbaik dari konteks yang ada dan menandainya di PRD dengan prefiks **"Asumsi:"**
   (di bagian yang menerima jawaban itu; bila ragu, tulis di bagian 1 Overview dan bagian 7 Catatan).
2. Tidak ada pertanyaan pengganti. Wawancara tetap satu putaran.

## Cara menanyakan

### Claude Code (pakai AskUserQuestion)

AskUserQuestion hanya menerima **2–4 opsi pilihan per pertanyaan** (isian teks bebas "Other" selalu
tersedia otomatis). Karena itu:

- **Q1 (teks bebas):** tanyakan sebagai **teks biasa di pesan yang sama** sebelum memanggil
  AskUserQuestion — ATAU jadikan satu pertanyaan AskUserQuestion berisi **2–4 contoh persona** hasil
  olahan konteks proyek (pengguna menulis jawabannya sendiri lewat Other).
- **Q2–Q5 dalam SATU panggilan AskUserQuestion** (4 pertanyaan sekaligus; Q3, Q4, dan Q5 memakai
  `multiSelect: true`).
- **Chip maksimal 4 per pertanyaan.** Jangan menulis "+ Lainnya" sebagai opsi — "Other" bawaan sudah
  berperan sebagai itu. Jangan menulis "Lewati" sebagai opsi — cukup tulis di pesan pembuka:
  "Boleh jawab 'lewati' lewat Other untuk melewatkan satu pertanyaan."
- Pesan pembuka juga menyebut bahwa jawaban apa pun di luar chip bisa ditulis lewat Other.

### Agen lain (tanpa AskUserQuestion)

Tulis kelima pertanyaan sebagai **daftar bernomor dalam SATU pesan**; pengguna menjawab sekaligus.
Tiap pertanyaan diberi **4–6 chip** contoh jawaban dan akhiran **"+ Lainnya"**, plus catatan bahwa tiap
butir boleh dilewati.

## Pemetaan jawaban ke bagian PRD

| Jawaban | Bagian PRD |
|---|---|
| Q1 Siapa penggunanya | Bagian 1 Overview (persona, tujuan per persona) |
| Q2 Kemenangan pertama | Bagian 1 (Kemenangan pertama) + inti Fase 1 di bagian 3 |
| Q3 Fitur wajib | Bagian 3 — fitur Fase 1–2 |
| Q4 Pembeda | Bagian 1 (Manfaat yang diharapkan) + bagian 2 (Non-fungsional) |
| Q5 Alasan balik lagi | Bagian 3 (fitur retensi Fase 2–3) + bagian 2 (Non-fungsional) |
