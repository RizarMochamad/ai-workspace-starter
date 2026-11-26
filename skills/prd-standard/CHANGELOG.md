# Changelog prd-standard

Semver: patch = perbaikan teks/konteks; minor = aset/panduan baru; major = mengubah alur kerja atau
struktur PRD.

## 2.0.0 — 2026-10-29

Alur kerja dibakukan mengikuti hasil analisis pengguna terhadap alat pembuat PRD (kartu template,
wawancara singkat, peta fitur visual).

- **`assets/INTERVIEW.md` (baru):** 5 pertanyaan wawancara baku (teks persis, nada santai), tipe
  jawaban (bebas / satu / banyak), pembuatan 4-6 chip dari konteks + "+ Lainnya", aturan Lewati
  (asumsi ditandai "Asumsi:" di PRD), pemetaan jawaban ke bagian PRD, dan cara menanyakan
  (AskUserQuestion 2 panggilan di Claude Code; daftar bernomor di agen lain). Satu putaran saja.
- **`assets/STACK-TEMPLATES.md` (baru):** format kartu template (nama, versi, deskripsi, 4 slot
  Frontend/Backend/Database/Deployment, catatan pemasangan) dan kartu siap pakai:
  fullstack-baseline Tier A (1.0.0), fullstack-baseline Tier B (1.0.0, BAWAAN), web-baseline (1.1.0),
  TanStack Start (alternatif tanpa versi dipin). Aturan "Lepas template": stack sendiri dicatat di
  Batasan + alasan di bagian 7. Pemilihan otomatis bila pengguna bilang "terserah".
- **`assets/feature-map.html` (baru):** kanvas peta fitur HTML mandiri (tanpa dependensi eksternal,
  aman `file://`): data JSON di `<script id="prd-data">`, akar di kiri, kartu fitur (badge FASE n +
  status), kartu SUB FITUR (3 teratas + "Lihat semua (n)"), garis kurva SVG, mode terang/gelap
  (prefers-color-scheme + tombol), status direncanakan/dikerjakan/selesai, responsif < 700 px jadi
  daftar bertingkat yang bisa dilipat. Isi contoh: "Catatan Harian Pribadi" (8 fitur, 27 sub-fitur).
- **`assets/PRD-TEMPLATE.md` (ubah, 7 bagian tetap):** bagian 3 dibuka tabel Peta fitur
  (Fitur/Fase/Status/Sub-fitur) + diagram Mermaid `flowchart LR`; bagian 7 dibuka kartu template;
  setelah bagian 7 ditambah Lampiran A Backend (endpoint), B Frontend (layar), C Struktur folder,
  D Diagram, E Migrasi & seed, F Risiko — penunjang, bukan bagian ke-8; contoh terisi diperbarui
  memuat potongan peta fitur.
- **`SKILL.md` (ubah):** alur baru Langkah 0 kartu template -> 1 wawancara -> 2 kerangka fitur
  (Fase 1 dari Q2, fitur Q3 di Fase 1-2, status awal "direncanakan") -> 3 isi template -> 4 gaya ->
  5 cek konsistensi (endpoint Lampiran A punya tabel bagian 6; layar Lampiran B menunjuk sub-fitur;
  tabel = Mermaid = HTML) -> 6 output `PRD.md` + `PRD-feature-map.html` + `PRD.docx` (Mermaid ke
  PNG), lalu berhenti untuk persetujuan pengguna -> 7 roadmap dengan status sinkron peta fitur.
- Deskripsi frontmatter diperbarui (pemicu lama dipertahankan semua).

### Perbaikan review (2026-10-29)

- **`assets/feature-map.html` (tata letak ulang):** setiap kartu fitur kini punya kartu "SUB
  FITUR"-nya sendiri di kolom kanan sejajar barisnya (3 sub-fitur teratas + tombol "Lihat semua (n)"
  yang membuka/menutup daftar lengkap di kartu itu); garis kurva SVG akar -> tiap fitur (solid) dan
  fitur -> kartu sub-fiturnya (putus-putus) dengan titik konektor kecil di sisi kartu; mode "pilih
  fitur untuk lihat sub-fitur" dihapus; badge "FASE n" beraksen jingga (#FF5A1F terang / #FF6A2E
  gelap, teks putih kapital kecil); status Direncanakan abu, Dikerjakan biru, Selesai hijau; mode
  gelap memakai latar navy gelap bertitik #0B0F1E. Diuji headless (Playwright + Chrome) pada 1280px
  dan 390px, terang dan gelap: 25/25 pemeriksaan lulus (sejajaran baris, garis + titik, toggle, warna,
  tanpa error konsol, tanpa scroll horizontal; 390px tetap daftar bertingkat yang bisa dilipat),
  screenshot di `%TEMP%\opencode\p1b\`.
- **Netralkan sapaan:** "Sir" -> "pengguna" di `SKILL.md`, `assets/PRD-TEMPLATE.md`, dan
  `assets/STACK-TEMPLATES.md` (skill dipakai untuk semua proyek, bukan khusus satu orang).
- **`assets/INTERVIEW.md` "Cara menanyakan" (tulis ulang):** AskUserQuestion hanya menerima 2–4
  opsi per pertanyaan (Other bebas otomatis) — Q1 ditanyakan sebagai teks biasa di pesan yang sama
  atau sebagai 2–4 contoh persona lewat Other; Q2–Q5 dalam SATU panggilan (Q3–Q5 `multiSelect:
  true`); chip maksimal 4 per pertanyaan; "+ Lainnya" dan "Lewati" bukan opsi (lewat Other bawaan);
  di agen lain tetap daftar bernomor dengan 4–6 chip. Ringkasan Langkah 1 di `SKILL.md`
  disesuaikan.

## 1.0.0 — 2026-10-24

- Versi awal: struktur 7 bagian tetap, template + contoh terisi iut Shop, workflow kumpulkan info ->
  kerangka fitur -> isi template -> gaya -> cek konsistensi -> output PRD.md -> roadmap opsional.
