# STACK-TEMPLATES — Kartu Template Stack

Kartu template ditampilkan di awal (Langkah 0) berupa ringkasan 4 slot teknologi. Format kartu dan
daftar kartu siap pakai ada di bawah. Angka versi diambil dari skill terkait (CHANGELOG masing-masing);
jangan mengarang versi.

## Format kartu template

```
[Nama Template] · Versi [x.y.z]
[Badge: Template terpilih | Alternatif]
[Deskripsi satu baris]

Teknologi bawaan
  Frontend   : [teknologi]
  Backend    : [teknologi]
  Database   : [teknologi]
  Deployment : [teknologi]

[Pasang template lewat menu Implementasi. | Catatan khusus kartu ini.]
```

## Kartu siap pakai

### fullstack-baseline Tier A · Versi 1.0.0

Badge: **Template terpilih** (bila proyek = satu aplikasi)

Satu aplikasi React + API Hono dalam satu folder; cocok bila backend sederhana atau Supabase sebagai
backend.

| Slot | Teknologi |
|---|---|
| Frontend | React 19.3 + Vite 8.3 + Tailwind v4 + TanStack Query |
| Backend | Hono 4.13 + zod 4.6 (validasi di shared) |
| Database | Prisma 7.10 + PostgreSQL |
| Deployment | Node build + PostgreSQL terkelola (Docker opsional) |

Catatan: folder internal mengikuti pola `routes/controllers/services/middleware`, `db/`, `shared/`
agar mudah naik ke Tier B. Pasang lewat skill `fullstack-baseline`.

### fullstack-baseline Tier B · Versi 1.0.0

Badge: **Template terpilih — BAWAAN** (default; pilih bila ada web + API, web + admin, bot, atau mobile)

Monorepo pnpm + Turborepo: apps = yang di-deploy, packages = kode bersama (`shared`, `config`, `ui`,
`db`).

| Slot | Teknologi |
|---|---|
| Frontend | React 19.3 + Vite 8.3 + Tailwind v4 + TanStack Query |
| Backend | Hono 4.13 + `@hono/zod-validator` + `@hono/node-server`, build tsup |
| Database | Prisma 7.10 (driver adapter `@prisma/adapter-pg`) + PostgreSQL |
| Deployment | pnpm 12.15 + Turborepo 2.11; Node build + PostgreSQL terkelola (Docker opsional) |

Catatan: DB lokal `pnpm db:dev` (PGlite, tanpa Docker). Pasang lewat skill `fullstack-baseline`.

### web-baseline · Versi 1.1.0

Badge: **Template terpilih** (bila proyek = situs: landing page, company profile, katalog statis)

Situs front-end tanpa backend wajib; konten di `content.js`, efek dari katalog skill.

| Slot | Teknologi |
|---|---|
| Frontend | HTML + CSS + JS mandiri (template L1 editorial; core engine + katalog efek) |
| Backend | Tidak ada (data statis) atau API eksternal bila perlu |
| Database | Tidak ada (opsi: CMS/Google Sheets di luar scope awal) |
| Deployment | Hosting statis apa pun (Vercel, Cloudflare Pages, Nginx) |

Catatan: pilih kartu ini untuk landing page/company profile (keputusan pengguna). Pasang lewat skill
`web-baseline`.

### TanStack Start · Versi (alternatif tanpa versi dipin)

Badge: **ALTERNATIF** — hanya bila pengguna meminta stack berbeda

Starter TanStack Start + Node + PostgreSQL + Docker. Hanya dipakai bila pengguna secara eksplisit memilih;
bukan default.

| Slot | Teknologi |
|---|---|
| Frontend | TanStack Start (React SSR) |
| Backend | Node server (dalam starter) |
| Database | PostgreSQL |
| Deployment | Docker |

Catatan: bila kartu ini yang dipilih, ikuti versi yang dipasang starter saat scaffold — jangan mengarang
angka versi.

## Aturan "Lepas template"

1. Di Langkah 0, kartu terpilih (Tier B bawaan, atau Tier A/web-baseline sesuai jenis proyek)
   ditampilkan dengan tombol **"Lepas template"** ("Ingin memakai teknologi lain? Lepas template untuk
   memilih sendiri").
2. Bila pengguna memilih **stack sendiri** (melepas template), tetap tulis 4 slot Frontend/Backend/Database/
   Deployment sesuai pilihan pengguna, lalu:
   - Catat di **bagian 2 Batasan (Constraints)** bahwa stack dipilih sendiri tanpa template.
   - Tulis **alasan pemilihan** di **bagian 7 Tech Stack** (bagian "Catatan implementasi").
3. Pemilihan stack sendiri tidak membatalkan aturan lain: bagian PRD, peta fitur, dan lampiran tetap
   diisi lengkap mengikuti stack yang dipilih.

## Pemilihan otomatis bila pengguna bilang "terserah"

| Jenis proyek | Kartu |
|---|---|
| Aplikasi dengan login/database, satu app | fullstack-baseline Tier A |
| Web + API, web + admin, bot, atau mobile | fullstack-baseline Tier B (bawaan) |
| Landing page, company profile, situs pemasaran | web-baseline |

Alasan pemilihan tetap ditulis singkat di bagian 7.
