# ai-workspace-starter

Skill Claude Code buatan sendiri untuk membangun hal baru dengan terarah: tanya dulu, buat kemudian.
(Self-made Claude Code skills: gather the spec first, then build.)

Skill ini dipakai bersama prompt setup di repo pemilik. Semua skill berupa folder berisi `SKILL.md`,
jadi bisa dipasang ke pustaka skill mana pun yang dibaca Claude Code.

## Mulai dari sini (pemula, Windows)

1. Baca [`PRASYARAT.md`](PRASYARAT.md): memasang Claude Code dan login.
2. Salin isi [`SETUP-PROMPT.md`](SETUP-PROMPT.md) ke Claude Code. Prompt itu menyiapkan pustaka skill, alat, dan plugin secara bertahap.

## Isi

| Skill | Fungsi |
| --- | --- |
| `spec-intake` | Menanyai pengguna sampai ada `SPEC.md` tertulis dan disetujui, sebelum apa pun dibuat. Ada bank pertanyaan per jenis hasil. |
| `prd-standard` | Membuat PRD standar untuk proyek baru, lengkap dengan peta fitur dan roadmap. |
| `web-baseline` | Standar membuat website, landing page, atau company profile: template L1, engine animasi, katalog efek, checklist, dan kebijakan aset berlisensi bebas. |
| `fullstack-baseline` | Standar aplikasi fullstack: pilih Tier A atau B, lalu scaffold monorepo React + Hono + Prisma + PostgreSQL yang teruji. |

Urutan yang disarankan: `spec-intake`, lalu `prd-standard` bila proyek besar, lalu `web-baseline` atau `fullstack-baseline`.

## Memasang di Windows

Letakkan folder dari `skills/` ke pustaka skill bersama, lalu hubungkan pustaka itu ke Claude Code:

```powershell
# contoh: pustaka di $HOME\AI-Workspace\skills, folder skill Claude Code berupa junction ke sana
Copy-Item -Recurse .\skills\* "$HOME\AI-Workspace\skills\"
cmd /c mklink /J "$HOME\.claude\skills" "$HOME\AI-Workspace\skills"   # hanya bila ~/.claude/skills belum ada
```

Bila `~/.claude/skills` sudah berisi sesuatu, pindahkan isinya ke pustaka dulu. Hapus junction dengan `cmd /c rmdir`,
bukan `Remove-Item -Recurse`. Buka sesi Claude Code baru supaya skill terbaca.

Uji cepat:
```powershell
powershell -File "$HOME\AI-Workspace\skills\web-baseline\scripts\new-site.ps1" -Target "$HOME\Projects\situs-uji" `
  -Content "$HOME\AI-Workspace\skills\web-baseline\examples\contoh-kopi\content.js"
powershell -File "$HOME\AI-Workspace\skills\fullstack-baseline\scripts\new-app.ps1" -Name demo-app -Destination "$HOME\Projects" -SkipInstall
```

## Yang sengaja tidak disertakan

- Prompt referensi pihak ketiga dan gambar contoh gaya UI yang dulu dipakai `web-baseline` (lisensinya tidak jelas).
  Akibatnya efek bertanda `pola` di `effects/catalog.md` hanya berupa ringkasan parameter. Efek bertanda `modul` tetap lengkap.
- Contoh konten bisnis nyata. Diganti contoh fiktif `examples/contoh-kopi/`.

## Lisensi

MIT, lihat `LICENSE`. Catatan pihak ketiga ada di `THIRD_PARTY_NOTICES.md`.
