# PRD — Project Requirements Document

<!--
PANDUAN: Hapus semua komentar `<!-- ... -->` sebelum menulis PRD final.
Urutan dan judul 7 bagian JANGAN diubah (judul bagian memang berbahasa Inggris, isinya bahasa Indonesia).
Gaya: nama proyek ditebalkan, frasa kunci ditebalkan, nada berorientasi manfaat, kalimat pendek.
Benang merah wajib: setiap Fitur/Sub-fitur di bagian 3 muncul (ditebalkan) di User Flow bagian 4,
punya tabel pendukung di bagian 6, dan setiap Persyaratan Fungsional di bagian 2 tertutup oleh minimal satu Sub-fitur.
Peta fitur (tabel + Mermaid di bagian 3) wajib sama isinya dengan PRD-feature-map.html.
Lampiran A–F setelah bagian 7 bersifat penunjang — bukan bagian ke-8; aturan 7 bagian tetap.
-->

## 1. Overview

<!-- Satu paragraf: [Nama Proyek] adalah [jenis produk] yang dibangun untuk [tujuan].
Masalah sekarang dalam bahasa manusia, lalu apa yang berubah setelah produk ini ada. -->

**[Nama Proyek]** adalah [jenis produk, mis: toko online berbasis web / aplikasi kasir / bot Telegram] yang dibangun untuk [tujuan inti]. Selama ini [masalah manual/inefisien yang terjadi]. Dengan aplikasi ini, [proses apa saja] bisa dilakukan [lebih baik bagaimana].

**Kemenangan pertama yang ditargetkan:** [satu milestone konkret versi pertama, mis: "pembeli bisa langsung **checkout barang** dengan lancar."]

**Tujuan utama aplikasi:**

- Memberi [persona 1] [manfaat spesifik]: [rangkaian aksi singkat].
- Memberi [persona 2] [alat bantu] untuk [tugas] supaya [hasil].
- Memberi [persona 3] **[manfaat kunci]** lewat [mekanisme], sehingga [keputusan/hasil jadi lebih mudah].

**Manfaat yang diharapkan (kenapa pengguna balik lagi):** [1–2 manfaat paling kuat].

---

## 2. Requirements

### Persyaratan Fungsional

<!-- Satu kalimat per kebutuhan, SELALU diawali aktor: "Pengunjung bisa ...", "Pembeli bisa ...",
"Staf bisa ...", "Pemilik bisa ...", "Sistem/Notifikasi ...". Biasanya 6–12 butir. -->

- [Aktor] bisa [aksi], [aksi], dan [aksi].
- [Aktor] bisa [aksi].
- [Sistem] otomatis [aksi] saat [pemicu].

### Persyaratan Non-Fungsional

<!-- Kualitas: platform/akses, pemisahan peran, keamanan data, kemudahan deploy, UX. -->

- Aplikasi [platform], bisa diakses dari [perangkat].
- Peran pengguna dipisahkan jelas: **[Peran 1]**, **[Peran 2]**, dan **[Peran 3]**.
- [Data penting] tersimpan aman di database.
- [Kemudahan menjalankan/deploy, mis: bisa dijalankan dengan mudah lewat Docker].
- Tampilan [responsif / mudah dipahami orang non-teknis].

### Batasan (Constraints)

<!-- Hal yang SUDAH DIKUNCI dan tidak boleh diubah oleh AI/developer: stack, template awal,
anggaran, tenggat, integrasi wajib, batasan hukum/data. Tulis "Tidak ada batasan khusus" bila memang tidak ada. -->

- Tech stack sudah dikunci: [frontend], [backend], [database], [deployment].
- Proyek dibangun di atas template **"[nama template]"** [versi]. <!-- hapus bila tidak ada -->
- [Batasan lain: tenggat, anggaran, integrasi wajib].

---

## 3. Core Features

**Peta fitur** — ringkasan semua fitur sebelum rincian per fase. Kolom Status memakai salah satu nilai:
`direncanakan`, `dikerjakan`, `selesai`.

<!-- Isi tabel dari kerangka fitur. Sub-fitur dipisah titik koma. Sinkron dengan diagram dan
PRD-feature-map.html: tabel = Mermaid = HTML (Langkah 5 memeriksanya). -->

| Fitur | Fase | Status | Sub-fitur |
|---|---|---|---|
| [Fitur 1] | Fase 1 | direncanakan | [Sub-fitur a]; [Sub-fitur b] |
| [Fitur 2] | Fase 2 | direncanakan | [Sub-fitur c]; [Sub-fitur d] |

<!-- Diagram peta fitur (Mermaid flowchart LR): akar (nama proyek) -> fitur -> sub-fitur.
Label fitur memakai pola "Nama · F1" dan SEMUA label dikutip "..." (aman untuk tanda kurung/spasi). -->

```mermaid
flowchart LR
    A["[Nama Proyek]"]
    A --> F1["[Fitur 1] · F1"]
    A --> F2["[Fitur 2] · F2"]
    F1 --> S1["[Sub-fitur a]"]
    F1 --> S2["[Sub-fitur b]"]
    F2 --> S3["[Sub-fitur c]"]
```

Rincian fitur per fase:

Fitur disusun mengikuti roadmap, dikelompokkan per fase.

<!--
Struktur 3 tingkat: Fase -> Fitur -> Sub-fitur.
- 2–4 fase. Fase 1 = versi pertama yang benar-benar bisa dipakai (berisi "kemenangan pertama").
- Tag prioritas di setiap fase: `[high]` / `[medium]` / `[low]`.
  Fitur boleh punya tag sendiri bila beda dari fasenya (mis: fitur `[low]` di dalam fase `[medium]`).
- Setiap Fitur = satu modul yang bisa dikerjakan terpisah (nanti jadi 1 node roadmap).
- Setiap Sub-fitur = **Nama** — satu kalimat apa yang bisa dilakukan pengguna. 2–5 sub-fitur per fitur.
- Bila satu fase hanya berisi satu fitur, nama fase = nama fitur dan sub-fitur langsung ditulis di bawahnya.
- Target ukuran wajar: 5–10 fitur, 20–35 sub-fitur.
-->

### Fase 1 — [Nama Fase] `[high]`

- **[Sub-fitur]** — [apa yang bisa dilakukan].
- **[Sub-fitur]** — [apa yang bisa dilakukan].
- **[Sub-fitur]** — [apa yang bisa dilakukan].

### Fase 2 — [Nama Fase] `[high]`

- **[Fitur A]**
  - **[Sub-fitur]** — [deskripsi].
  - **[Sub-fitur]** — [deskripsi].
- **[Fitur B]**
  - **[Sub-fitur]** — [deskripsi].
  - **[Sub-fitur]** — [deskripsi].

### Fase 3 — [Nama Fase] `[medium]`

- **[Fitur C]**
  - **[Sub-fitur]** — [deskripsi].
- **[Fitur D]** `[low]`
  - **[Sub-fitur]** — [deskripsi].

### Fase 4 — [Nama Fase] `[low]`

- **[Sub-fitur]** — [deskripsi].

---

## 4. User Flow

<!--
Satu alur per tujuan pengguna (bukan per halaman), diberi huruf A, B, C, ...
Format judul: "[Huruf]. Alur [Persona] — [Tujuan] (Fase X → Y)".
Langkah bernomor, kalimat pendek, dan nama Fitur/Sub-fitur dari bagian 3 DITEBALKAN
supaya terlihat jelas fitur mana yang dipakai di tiap langkah. 3–6 langkah per alur.
Tutup alur dengan efek sistem bila ada (mis: notifikasi terkirim, stok berkurang).
-->

### A. Alur [Persona 1] — [Tujuan] (Fase 1 → 2)

1. [Persona] membuka [halaman] dan melihat **[Sub-fitur]**.
2. [Persona] **[aksi]** sesuai kebutuhan.
3. [Persona] [aksi] lewat **[Sub-fitur]**.
4. [Efek sistem].

### B. Alur [Persona 2] — [Tujuan] (Fase 2)

1. [Langkah]
2. [Langkah]
3. [Langkah]

### C. Alur [Persona 3] — [Tujuan] (Fase 3)

1. [Langkah]
2. [Langkah]

---

## 5. Architecture

<!-- Satu paragraf: pola arsitektur + peran tiap lapisan + cara dikemas/di-deploy. -->

**[Nama Proyek]** memakai arsitektur [pola, mis: web full stack sederhana]: [frontend] yang menyajikan halaman ke [persona], memanggil [backend] untuk logika bisnis, dan menyimpan data di [database]. [Cara dikemas/deploy].

<!-- Diagram urutan (Mermaid) untuk alur inti dari bagian 4: aktor -> frontend -> backend -> database,
termasuk efek samping (update stok, notifikasi). Cukup 1 diagram, 10–25 pesan. -->

```mermaid
sequenceDiagram
    actor U as [Persona 1]
    participant W as Web ([frontend])
    participant A as API ([backend])
    participant D as [database]
    actor S as [Persona 2]

    U->>W: [aksi pertama]
    W->>A: [request]
    A->>D: [query]
    D-->>A: [data]
    A-->>W: [respons]
    W-->>U: [tampilan]
    Note over A,S: [efek samping, mis: notifikasi ke Persona 2]
```

**Lapisan utama:**

| Lapisan | Peran |
|---|---|
| Frontend ([teknologi]) | [apa yang ditangani] |
| Backend ([teknologi]) | [logika apa saja] |
| Database ([teknologi]) | [data apa saja] |
| Deployment ([teknologi]) | [cara menjalankan] |

Sistem membedakan **[jumlah] peran** ([daftar peran]) dengan hak akses berbeda [pada halaman yang sama / pada area terpisah].

---

## 6. Database Schema

Berikut tabel-tabel utama yang dibutuhkan **[Nama Proyek]**.

<!--
Tiap tabel: `nama_tabel` — fungsi tabel, lalu satu bullet per kolom:
`kolom` (tipe, PK / FK → tabel.id / unique / nullable) — arti kolom.
Kolom status/role WAJIB menyebut nilai yang diizinkan, mis: `baru`, `dikemas`, `dikirim`.
Simpan harga saat transaksi di tabel detail (bukan merujuk harga produk terkini).
Biasanya 5–10 tabel. Tutup dengan ERD Mermaid.
-->

`[tabel_1]` — [fungsi tabel]

- `id` (uuid, PK) — identitas unik
- `[kolom]` ([tipe], unique) — [arti]
- `[kolom]` ([tipe]) — [arti]: `[nilai1]`, `[nilai2]`
- `created_at` (timestamp) — [arti]

`[tabel_2]` — [fungsi tabel]

- `id` (uuid, PK)
- `[tabel_1]_id` (uuid, FK → [tabel_1].id)
- `[kolom]` ([tipe], nullable) — [arti]
- `created_at`, `updated_at` (timestamp)

```mermaid
erDiagram
    TABEL_1 ||--o{ TABEL_2 : "[relasi]"
    TABEL_1 {
        uuid id PK
        text kolom
    }
    TABEL_2 {
        uuid id PK
        uuid tabel_1_id FK
    }
```

---

## 7. Tech Stack

<!-- Buka dengan kartu template (format dari assets/STACK-TEMPLATES.md). Salin kartu yang dipilih:
nama + versi (angka versi diambil dari CHANGELOG skill terkait — jangan mengarang), badge, dan 4 slot.
Bila pengguna melepas template (stack sendiri), tulis kartu versi "Pilihan sendiri" tanpa versi, lalu
alasan pemilihan di Catatan implementasi. -->

**[Nama Template] · Versi [x.y.z]** — Template terpilih (bawaan / Tier A / situs / alternatif)

[Deskripsi satu baris tentang template.]

| Slot | Teknologi |
|---|---|
| Frontend | [teknologi] |
| Backend | [teknologi] |
| Database | [teknologi] |
| Deployment | [teknologi] |

Pasang template lewat menu Implementasi.

<!-- Lalu jelaskan apa yang sudah tersedia (framework, koneksi DB, auth) sehingga implementasi tinggal
menambah fitur. Bila tanpa template, tulis alasan pemilihan stack. -->

Proyek ini dibangun di atas template **"[nama template]"** [versi] — [apa saja yang sudah tersedia], sehingga implementasi tinggal **menambah fitur di atasnya** tanpa membangun pondasi dari nol.

Stack ini **dikunci** dan tidak diubah:

| Bagian | Teknologi | Peran |
|---|---|---|
| Frontend | [teknologi] | [peran di proyek ini] |
| Backend | [teknologi] | [peran di proyek ini] |
| Database | [teknologi] | [data yang disimpan] |
| Deployment | [teknologi] | [cara menjalankan] |

**Catatan implementasi:**

- [Fokus pengembangan, mis: karena template sudah menyediakan framework, database, dan auth, langsung kerjakan fitur sesuai roadmap].
- [Database dipakai untuk semua tabel di bagian Database Schema].
- [Catatan deploy/lingkungan].

---

# LAMPIRAN

<!-- Lampiran = penunjang, BUKAN bagian ke-8. Aturan "7 bagian" tetap; lampiran diisi bila relevan.
Hapus komentar, isi sesuai proyek. -->

## Lampiran A — Backend (Endpoint)

<!-- Satu baris per endpoint. Validasi zod ditulis singkat (field + tipe + batas). -->

| Method | Path | Peran | Validasi zod | Respons / Error |
|---|---|---|---|---|
| POST | `/api/[fitur]` | [peran pengguna] | `title: z.string().min(1).max(120)` | 200 [bentuk respons]; 400 [galat validasi] |
| GET | `/api/[fitur]` | [peran pengguna] | — (param: `id: z.string().uuid()`) | 200 [bentuk respons]; 404 [tidak ditemukan] |

## Lampiran B — Frontend (Layar)

| Layar | Sub-fitur | State / Query | Komponen utama |
|---|---|---|---|
| [Nama layar] | [Sub-fitur dari bagian 3] | `useQuery(['[fitur]'], …)` / [form state] | [komponen daftar], [komponen form] |

## Lampiran C — Struktur Folder

<!-- Pohon mengikuti tier fullstack-baseline yang dipilih (lihat skill fullstack-baseline). -->

```
[nama-proyek]/
├── apps/
│   ├── web/                # React + Vite + Tailwind (layar di Lampiran B)
│   └── api/                # Hono + zod (endpoint di Lampiran A)
│       └── src/            # routes / controllers / services / middleware
└── packages/
    ├── shared/             # skema zod + tipe dipakai web dan api
    ├── config/             # validasi env
    ├── ui/                 # komponen bersama
    └── db/                 # Prisma + PostgreSQL
```

<!-- Tier A: satu app tanpa apps/packages — tulis pohon satu folder dengan pola
routes/controllers/services/middleware, db/, shared/. -->

## Lampiran D — Diagram

- **Arsitektur:** `flowchart LR` antarmuka → API → database (satu diagram kecil).
- **State:** `stateDiagram-v2` untuk alur dengan status penting (mis: pesanan: baru → dikemas → dikirim).
- **Wireframe teks** per layar inti: daftar bagian halaman dari atas ke bawah beserta isi singkatnya.

## Lampiran E — Migrasi & Seed

- Urutan migrasi database: `pnpm db:migrate --name [nama]` untuk tiap perubahan skema di bagian 6.
- Data seed untuk demo/uji: [tabel apa, isi apa, untuk alur mana].

## Lampiran F — Risiko

| Risiko | Dampak | Mitigasi |
|---|---|---|
| [risiko] | [dampak bila terjadi] | [langkah pencegahan/pemulihan] |

---

# CONTOH TERISI SINGKAT (referensi gaya — jangan disalin mentah)

## 1. Overview

**iut Shop** adalah toko online berbasis web yang menggantikan jualan manual atau lewat pihak ketiga. Selama ini proses jualan ribet dan laporan penjualan sulit dipantau. Dengan aplikasi ini, semua proses — dari pembeli melihat barang, checkout, sampai staf mengatur stok — dilakukan di satu tempat.

**Kemenangan pertama yang ditargetkan:** pembeli bisa langsung **checkout barang** dengan lancar.

## 2. Requirements (potongan)

### Persyaratan Fungsional

- Pengunjung bisa melihat katalog, mencari, dan menyaring barang.
- Staf bisa melihat pesanan masuk, mengubah statusnya, dan mencetak nota.
- Notifikasi otomatis dikirim saat ada pesanan baru atau status berubah.

### Batasan (Constraints)

- Tech stack sudah dikunci: Next.js (frontend), Node.js (backend), PostgreSQL (database), Docker (deployment).

## 3. Core Features (potongan)

**Peta fitur**

| Fitur | Fase | Status | Sub-fitur |
|---|---|---|---|
| Katalog Produk | Fase 1 | direncanakan | Lihat barang; Cari & saring barang |
| Keranjang Belanja | Fase 1 | direncanakan | Kumpulkan barang; Ubah jumlah |
| Checkout & Pembayaran | Fase 1 | direncanakan | Isi alamat kirim; Selesaikan pembayaran |
| Kelola Pesanan | Fase 2 | direncanakan | Daftar pesanan masuk; Ubah status pesanan |

```mermaid
flowchart LR
    A["iut Shop"]
    A --> F1["Katalog Produk · F1"]
    A --> F2["Checkout & Pembayaran · F1"]
    F1 --> S1["Lihat barang"]
    F1 --> S2["Cari & saring barang"]
    F2 --> S3["Isi alamat kirim"]
```

### Fase 1 — Belanja & Checkout `[high]`

- **Katalog Produk** — melihat semua barang beserta foto dan harga.
- **Keranjang Belanja** — mengumpulkan barang pilihan dan mengubah jumlahnya.
- **Checkout & Pembayaran** — mengisi alamat kirim lalu menyelesaikan pembayaran.

### Fase 2 — Operasional Toko `[high]`

- **Kelola Pesanan**
  - **Daftar Pesanan Masuk** — staf melihat pesanan baru yang perlu diproses.
  - **Ubah Status Pesanan** — menandai pesanan dikemas, dikirim, atau selesai.
- **Atur Stok Barang**
  - **Peringatan Stok Menipis** — tanda saat stok suatu barang hampir habis.

### Fase 3 — Akun & Pengaturan `[medium]`

- **Pengaturan Toko** `[low]`
  - **Ongkos Kirim** — mengatur tarif dan wilayah pengiriman.

## 4. User Flow (potongan)

### C. Alur Staf — Mengatur Stok (Fase 2)

1. Staf membuka **Daftar Stok** untuk melihat jumlah semua barang.
2. Sistem memberi **Peringatan Stok Menipis** bila stok hampir habis.
3. Setiap perubahan tercatat di **Catatan Stok Masuk & Keluar**.

## 6. Database Schema (potongan)

`orders` — pesanan pembeli

- `id` (uuid, PK)
- `user_id` (uuid, FK → users.id)
- `status` (text) — `baru`, `dikemas`, `dikirim`, `selesai`, `dibatalkan`
- `total_amount` (numeric) — total belanja
- `shipping_receipt` (text, nullable) — nomor resi
