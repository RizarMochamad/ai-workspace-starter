# Changelog fullstack-baseline

Semver: patch = perbaikan · minor = package/fitur template baru · major = ubah stack atau struktur folder.

## 1.0.0 — 2026-10-26
- Struktur monorepo Turborepo dengan koreksi:
  stack React Vite + Hono (bukan Next.js + api terpisah), `packages/config` untuk validasi env,
  `env` di `turbo.json`, test API, dan panduan deploy.
- Tier A (satu app) vs Tier B (monorepo); pengecualian Next.js untuk SEO data dinamis.
- Template Tier B dengan fitur contoh "Catatan" end-to-end; `scripts/new-app.ps1`; `checklist.md`.

### Hasil verifikasi template (Windows 11, Node 24.22, pnpm 12.15)
- `pnpm install`: sukses (install script diizinkan hanya untuk `@prisma/engines`, `prisma`, `esbuild`).
- `pnpm typecheck` 7/7, `pnpm lint` 7/7, `pnpm test` 3/3 lulus, `pnpm build` sukses.
- `pnpm db:dev` (PGlite, tanpa Docker) + `prisma migrate dev`: migrasi `init` diterapkan.
- `pnpm dev`: API `/health` OK, POST/GET/DELETE `/notes` ke Postgres nyata, input kosong ditolak 400, CORS terbatas ke web.
- Browser (Playwright): tambah dan hapus catatan dari UI, konsol bersih setelah favicon ditambahkan.
- Build produksi: `node apps/api/dist/server.js` start dan membaca database.

### Masalah yang ditemukan saat verifikasi dan sudah diperbaiki
- `prisma dev` (CLI) gagal di npm 11.19 (`EALLOWSCRIPTS` saat mengunduh subcommand), diganti `@prisma/dev` terprogram (`packages/db/scripts/dev-db.ts`).
- `prisma init` memasang skill agent Prisma ke folder proyek, jadi template tidak memakai `init`.
- tsup membundel `pg` (CommonJS) ke ESM sehingga server crash, jadi dependensi pihak ketiga dibuat eksternal.
- pnpm ketat: `@prisma/adapter-pg`/`@prisma/client` harus dideklarasikan juga di `apps/api`.
- typescript-eslint 8.72 belum mendukung TypeScript 7, jadi dipin ke TS 6.0.3.
- Scaffold di path >90 karakter gagal (MAX_PATH Windows) sementara script tetap melapor sukses. `new-app.ps1` kini memperingatkan path panjang dan gagal keras bila `db:generate` gagal.
- Uji ulang: `new-app.ps1 -Name kasir-kopi` di path pendek, lalu typecheck 7/7, lint 7/7, test 3/3, build sukses, `.env` ter-ignore.
