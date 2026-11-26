# __PROJECT_NAME__

Monorepo fullstack (pnpm + Turborepo): React (Vite) + API Hono + Prisma/PostgreSQL.
Dibuat dari skill `fullstack-baseline`.

## Struktur

| Folder | Isi |
|---|---|
| `apps/web` | Frontend React + Vite + Tailwind + TanStack Query. Memanggil API lewat klien bertipe (`src/lib/api.ts`) |
| `apps/api` | REST API Hono: `routes/` (URL + validasi) → `controllers/` (HTTP) → `services/` (logika bisnis + repository) ; `middleware/` |
| `packages/db` | Skema Prisma, migrasi, klien DB (`createDb`), database lokal tanpa Docker (`db:dev`) |
| `packages/shared` | Skema zod + tipe yang dipakai web dan api |
| `packages/config` | Validasi env (gagal cepat bila env salah) |
| `packages/ui` | Komponen React bersama |
| `packages/eslint-config`, `packages/tsconfig` | Aturan lint dan TypeScript bersama |

Prinsip: **apps = yang dijalankan/di-deploy, packages = kode yang dipakai bersama.**

## Mulai

Butuh Node 24+ dan pnpm (`corepack enable`).

```bash
pnpm install
cp .env.example .env
pnpm db:dev          # terminal 1: Postgres lokal (tanpa Docker), biarkan jalan
pnpm db:migrate      # terminal 2: buat & terapkan migrasi
pnpm dev             # web http://localhost:5173 , api http://localhost:3001
```

## Perintah

| Perintah | Fungsi |
|---|---|
| `pnpm dev` | Jalankan semua app (watch) |
| `pnpm build` | Build semua (`apps/web/dist`, `apps/api/dist`) |
| `pnpm lint` / `pnpm typecheck` / `pnpm test` | Kualitas kode |
| `pnpm db:migrate` | Migrasi baru setelah mengubah `schema.prisma` |
| `pnpm db:deploy` | Terapkan migrasi di produksi |
| `pnpm db:studio` | Lihat isi database di browser |

## Deploy

- **Web:** `pnpm --filter @app/web build`, unggah `apps/web/dist` (static: Nginx/Vercel/Cloudflare Pages). Set `VITE_API_URL` saat build.
- **API:** `pnpm --filter @app/api deploy --prod ../api-out`, lalu di server: `pnpm db:deploy` dan `node dist/server.js` (pakai PM2/systemd). Env: `DATABASE_URL`, `API_PORT`, `CORS_ORIGIN`.
- **Database produksi:** PostgreSQL asli (VPS atau Supabase/Neon). `db:dev` hanya untuk lokal.
