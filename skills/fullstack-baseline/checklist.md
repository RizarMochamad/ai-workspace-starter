# Checklist fullstack-baseline

Centang semua yang berlaku sebelum melapor selesai. Tulis hasil nyata (output perintah), bukan asumsi.

## Struktur
- [ ] Tier dipilih dan alasannya tertulis di README (A, B, atau pengecualian Next.js)
- [ ] `apps/` hanya berisi yang di-deploy; kode bersama ada di `packages/`
- [ ] API mengikuti route → controller → service → repository; tidak ada Prisma di route/controller
- [ ] Web tidak mengimpor `@app/db`; semua panggilan API lewat klien `hono/client`

## Env & keamanan
- [ ] `.env` tidak ter-commit; `.env.example` lengkap dan bisa langsung disalin
- [ ] Variabel baru tervalidasi di `packages/config` dan tercatat di `turbo.json` (`env`) bila memengaruhi build/test
- [ ] Tidak ada rahasia di variabel `VITE_*`
- [ ] Input divalidasi dengan zod di API (bukan hanya di form)
- [ ] CORS dibatasi ke origin web (bukan `*`) di luar test
- [ ] Error 500 tidak membocorkan stack trace ke klien

## Kualitas (jalankan dan catat hasilnya)
- [ ] `pnpm typecheck`: semua task sukses
- [ ] `pnpm lint`: 0 error
- [ ] `pnpm test`: semua lulus, dan setiap fitur API punya test sukses + input tidak valid + data tidak ditemukan
- [ ] `pnpm build`: web dan api ter-build
- [ ] `node apps/api/dist/server.js` benar-benar start dan menjawab request (build produksi diuji, bukan hanya `dev`)

## Browser (Playwright, `pnpm dev`)
- [ ] Alur utama: buat, baca, ubah, hapus
- [ ] Pesan saat data kosong, saat memuat, dan saat API mati
- [ ] Konsol bersih (tanpa error)
- [ ] Mobile 390px tanpa scroll horizontal; form punya label dan fokus terlihat

## Serah terima
- [ ] README: cara menjalankan, perintah, deploy, env produksi yang harus diisi pengguna
- [ ] Migrasi ter-commit di `packages/db/prisma/migrations`
- [ ] File sisa tes (screenshot Playwright, server background) sudah dibersihkan, hanya yang dibuat sendiri
