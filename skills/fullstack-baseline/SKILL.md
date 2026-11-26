---
name: fullstack-baseline
description: "Standar default untuk MEMBUAT aplikasi fullstack baru (frontend + backend + database): dipakai setiap kali pengguna minta dibuatkan aplikasi web fullstack, sistem, dashboard dengan backend, REST API + frontend, atau aplikasi dengan login/database. Menentukan Tier A (satu app) atau Tier B (monorepo pnpm + Turborepo), lalu scaffold dari template teruji: React Vite + Tailwind + TanStack Query, API Hono + zod, Prisma 7 + PostgreSQL, packages shared/config/ui/db. Bukan untuk landing page atau company profile (pakai web-baseline), edit kecil di proyek yang sudah ada, atau tugas kuliah yang menentukan stack sendiri."
---

# fullstack-baseline

> **Gerbang wajib:** jalankan `spec-intake` lebih dulu. Fitur, peran, entitas data, dan Tier ditentukan dari `SPEC.md` yang disetujui pengguna, bukan ditebak Worker.

Tolok ukur semua aplikasi fullstack yang dibuat untuk pengguna. Versi: lihat `CHANGELOG.md`.
Prinsip: **apps = yang dijalankan/di-deploy, packages = kode yang dipakai bersama.**

## Hubungan dengan skill lain

| Kebutuhan | Skill |
|---|---|
| Landing page, company profile, situs pemasaran | `web-baseline` (bukan skill ini) |
| Tampilan/UI di `apps/web` | `ui-ux-pro-max`, `design-dna`; `impeccable` untuk kritik/polish bila diminta |
| Animasi di `apps/web` | `animate`, `gsap-*` |
| Bug sulit / fitur besar | Superpowers (`systematic-debugging`, `writing-plans`) |
| Dokumen kebutuhan sebelum membangun | `prd-standard` |

## 1. Pilih tier

| Kondisi | Tier |
|---|---|
| Satu aplikasi saja; backend sederhana atau Supabase sebagai backend | **A**: satu app biasa (Vite + React). Folder internal tetap mengikuti pola di bawah (`routes/controllers/services/middleware`, `db/`, `shared/`) agar mudah naik ke B |
| ≥2 yang di-deploy (web + api, web + admin, bot, mobile) **atau** ada kode yang dipakai bersama | **B**: monorepo dari `template/` |
| Halaman publik butuh SEO dengan data dinamis per halaman (katalog produk terindeks) | Pengecualian: Next.js. Catat alasannya di README proyek |

Ragu antara A dan B: pilih B bila API akan dipakai lebih dari satu klien (web, bot, mobile).

## 2. Stack default (Tier B)

| Lapisan | Pilihan | Versi teruji |
|---|---|---|
| Monorepo | pnpm workspace + Turborepo | pnpm 12.15, turbo 2.11 |
| Bahasa | TypeScript strict | 6.0 (typescript-eslint belum mendukung 7) |
| Web | React + Vite + Tailwind v4 + TanStack Query | react 19.3, vite 8.3 |
| API | Hono + `@hono/zod-validator` + `@hono/node-server`; build `tsup` | hono 4.13 |
| Validasi | zod (skema di `packages/shared`, dipakai web dan api) | zod 4.6 |
| Database | Prisma 7 (driver adapter `@prisma/adapter-pg`) + PostgreSQL | prisma 7.10 (8.x masih RC) |
| DB lokal | `@prisma/dev` (PGlite di proses Node, tanpa Docker) via `pnpm db:dev` | 0.25 |
| Test | Vitest (api, tanpa DB lewat repository palsu) | vitest 5.0 |

Express boleh menggantikan Hono bila tugas/klien mewajibkannya; struktur folder tetap sama.

## 3. Alur kerja

1. **Scaffold:** `powershell -File "<skill>\scripts\new-app.ps1" -Name <nama-kebab> -Destination "<folder induk>"`. Script menyalin template, mengganti nama, membuat `.env`, lalu menjalankan `pnpm install` dan `db:generate`. Jangan menjalankan `prisma init` (ia memasang skill agent ke folder proyek).
2. **Model data:** ubah `packages/db/prisma/schema.prisma`, lalu jalankan `pnpm db:dev` (terminal terpisah) dan `pnpm db:migrate --name <perubahan>`.
3. **Kontrak:** skema zod + tipe di `packages/shared/src`.
4. **API per fitur:** `services/<fitur>.service.ts` (logika + interface repository), `services/<fitur>.repository.ts` (Prisma), `controllers/<fitur>.controller.ts`, `routes/<fitur>.routes.ts`, lalu daftarkan di `app.ts` dengan `.route()` **berantai** (agar tipe RPC sampai ke web). Tulis test di `src/*.test.ts` dengan repository memori.
5. **Web:** panggil API lewat `api` (`apps/web/src/lib/api.ts`, `hono/client`) di dalam `useQuery`/`useMutation`. Validasi form memakai skema yang sama dari `@app/shared`.
6. **Verifikasi** (wajib sebelum melapor selesai): `pnpm typecheck && pnpm lint && pnpm test && pnpm build`, lalu jalankan `pnpm dev` dan uji alur utama di browser (Playwright): buat, baca, ubah, hapus, serta pesan error saat API mati. Jalankan `checklist.md`.
7. **Laporkan:** path, cara menjalankan, hasil tiap perintah verifikasi, dan apa yang masih harus diisi pengguna (env produksi, domain).

## Aturan keras

- **Satu `.env` di root**, tidak pernah di-commit. Setiap variabel baru: tambahkan ke `.env.example`, ke skema di `packages/config`, dan ke `env` di `turbo.json` bila memengaruhi build/test. Hanya `VITE_*` yang boleh terlihat di browser; jangan menaruh rahasia di sana.
- **Layer tidak boleh dilompati:** route tidak memanggil Prisma, controller tidak berisi logika bisnis, web tidak mengimpor `@app/db`.
- **App dibuat dari dependensi** (`createApp({ ... })`), bukan import global, agar bisa dites tanpa database.
- **pnpm ketat:** dependensi yang di-import saat runtime oleh `apps/api/dist` harus ada di `apps/api/package.json` (contoh: `@prisma/adapter-pg`, `@prisma/client`). Paket CommonJS (`pg`, prisma, hono) dibiarkan eksternal di `tsup.config.ts`; membundelnya membuat server crash (`Dynamic require ... not supported`).
- **Install script:** pnpm 12 memblokirnya. Izinkan hanya yang perlu lewat `pnpm approve-builds <pkg>` (tercatat di `allowBuilds` pada `pnpm-workspace.yaml`). Template sudah mengizinkan `@prisma/engines`, `prisma`, `esbuild`.
- **Versi dipin persis** (tanpa `^`). Naikkan versi dengan sengaja, verifikasi ulang, lalu catat di `CHANGELOG.md` skill ini.
- **Path pendek di Windows:** folder proyek ≤ ~90 karakter. pnpm menulis file berhash panjang di `node_modules`, dan path yang lebih panjang melewati batas 260 karakter (`os error 3`). Jangan scaffold di folder Temp/scratchpad yang dalam.
- **Bahasa UI:** Bahasa Indonesia untuk bisnis lokal kecuali diminta lain.

## Deploy (ringkas)

- Web: build statis `apps/web/dist` (Nginx di VPS, Vercel, atau Cloudflare Pages); `VITE_API_URL` diset saat build.
- API: `pnpm --filter @app/api deploy --prod <dir>`, `pnpm db:deploy`, lalu `node dist/server.js` di bawah PM2/systemd.
- Database produksi: PostgreSQL asli (VPS, Supabase, atau Neon). `db:dev` hanya untuk lokal.

## Peta isi

| Path | Isi |
|---|---|
| `template/` | Monorepo Tier B teruji (contoh fitur "Catatan" end-to-end) |
| `scripts/new-app.ps1` | Scaffold proyek baru dari template |
| `checklist.md` | Checklist sebelum menyatakan selesai |
| `CHANGELOG.md` | Riwayat versi dan hasil verifikasi |
