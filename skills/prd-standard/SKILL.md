---
name: prd-standard
description: Membuat PRD (Project Requirements Document) standar untuk proyek baru. Gunakan skill ini SETIAP KALI user membuat proyek baru, aplikasi baru, website, tool, bot, atau produk digital apapun — termasuk saat user berkata "buatkan PRD", "buat PRD", "butuh requirements document", "susun requirements-nya", "aku mau bikin aplikasi X", "planning proyek baru", "draft rencana proyek", atau menjelaskan ide produk baru tanpa eksplisit menyebut kata PRD. Jangan tunda — kalau ada satu ide proyek baru yang muncul, skill ini harus dipakai. Alur baku: kartu template stack, wawancara 5 pertanyaan, peta fitur (Mermaid + HTML interaktif), PRD Markdown + Word, lalu berhenti untuk persetujuan.
---

# PRD Standard

> **Gerbang wajib:** jalankan `spec-intake` lebih dulu; jawabannya menjadi bahan PRD. Wawancara 5 pertanyaan di bawah hanya untuk butir yang belum terjawab oleh spec, jangan diulang.

Skill ini menstandarkan PRD supaya setiap proyek punya dokumen perencanaan dengan kualitas dan format
yang sama, dan cukup rinci untuk langsung dipecah menjadi roadmap (Fitur → Sub-fitur → Task) lalu
diimplementasikan oleh AI atau developer.

Aset pendukung (baca sebelum dipakai):

| Aset | Isi |
|---|---|
| `assets/PRD-TEMPLATE.md` | Template 7 bagian + Lampiran A–F + contoh terisi (iut Shop) |
| `assets/STACK-TEMPLATES.md` | Kartu template stack (Tier A/B, web-baseline, alternatif) |
| `assets/INTERVIEW.md` | 5 pertanyaan wawancara baku + aturan chip + Lewati |
| `assets/feature-map.html` | Kanvas peta fitur HTML mandiri (disalin jadi PRD-feature-map.html) |

## Kapan skill ini dipakai

- User punya ide proyek/aplikasi baru dan butuh dokumen perencanaan
- User meminta PRD, requirements doc, atau "rencana proyek" dalam bahasa apapun
- User menjelaskan fitur aplikasi yang akan dibangun dari nol

## Kapan skill ini TIDAK dipakai

- User hanya menanyakan konsep/ide tanpa berniat membuat dokumen
- PRD sudah ada dan user hanya ingin edit kecil (edit langsung saja, jangan buat ulang)
- Proyek non-software murni (acara, dokumen bisnis, dsb.) kecuali user memintanya

## Struktur wajib (7 bagian + lampiran, judul bagian bahasa Inggris, isi bahasa Indonesia)

| Bagian | Isi wajib |
|---|---|
| 1. Overview | Paragraf pembuka, **Kemenangan pertama yang ditargetkan**, **Tujuan utama aplikasi** (per persona), **Manfaat yang diharapkan** |
| 2. Requirements | **Persyaratan Fungsional** (diawali aktor), **Persyaratan Non-Fungsional**, **Batasan (Constraints)** |
| 3. Core Features | **Peta fitur** (tabel Fitur/Fase/Status/Sub-fitur + diagram Mermaid `flowchart LR`) sebelum rincian per fase; Fase → Fitur → Sub-fitur (`**Nama** — deskripsi`), tag `[high]`/`[medium]`/`[low]` per fase |
| 4. User Flow | Alur A, B, C… per tujuan pengguna, judul menyebut fase, nama fitur ditebalkan |
| 5. Architecture | Paragraf pola arsitektur, **sequence diagram Mermaid** alur inti, tabel **Lapisan utama**, catatan peran/hak akses |
| 6. Database Schema | Per tabel: fungsi + kolom (`tipe`, PK/FK/unique/nullable, nilai enum), ditutup **ERD Mermaid** |
| 7. Tech Stack | **Kartu template** (nama + versi + 4 slot Frontend/Backend/Database/Deployment), tabel **Bagian / Teknologi / Peran**, **Catatan implementasi** |

Jangan menambah, menghapus, atau mengubah urutan 7 bagian ini. **Lampiran A–F** (Backend, Frontend,
Struktur folder, Diagram, Migrasi & seed, Risiko) ditulis SETELAH bagian 7 sebagai penunjang — bukan
bagian ke-8.

## Workflow

### Langkah 0: Kartu template stack

Tentukan jenis proyek lalu tampilkan kartu template dari `assets/STACK-TEMPLATES.md`:

- Aplikasi dengan login/database, satu app → **fullstack-baseline Tier A**.
- Web + API, web + admin, bot, atau mobile → **fullstack-baseline Tier B** (bawaan).
- Landing page / company profile / situs pemasaran → **web-baseline**.

Tawarkan **"Lepas template"** ("Ingin memakai teknologi lain? Lepas template untuk memilih sendiri").
Bila pengguna memilih stack sendiri, catat di Batasan (Constraints) dan tulis alasannya di bagian 7
(lihat aturan "Lepas template" di STACK-TEMPLATES.md). Bila pengguna bilang "terserah", pakai bawaan dan
tulis alasan singkat di bagian 7.

### Langkah 1: Wawancara 5 pertanyaan

Ikuti `assets/INTERVIEW.md` — 5 pertanyaan baku (siapa penggunanya, kemenangan pertama, fitur wajib,
pembeda, alasan balik lagi), teks persis, satu putaran saja. Di Claude Code: Q1 sebagai teks biasa di
pesan yang sama (atau 2–4 contoh persona lewat Other), lalu **Q2–Q5 dalam SATU panggilan
AskUserQuestion** (maksimal 4 opsi per pertanyaan; Q3–Q5 `multiSelect: true`; "+ Lainnya" dan
"Lewati" bukan opsi — keduanya lewat Other bawaan). Di agen lain: daftar bernomor dalam satu pesan
dengan 4–6 chip contoh. Jawaban yang dilewati diisi asumsi dan ditandai **"Asumsi:"** di PRD.
Kalau pengguna sudah menjelaskan semua konteksnya, lewati wawancara dan pakai konteks itu.

### Langkah 2: Susun kerangka fitur (peta fitur)

Sebelum menulis prosa, rancang daftar **Fase → Fitur → Sub-fitur**:

- 2–4 fase; Fase 1 memuat **kemenangan pertama** dari Q2 dan sudah bisa dipakai sendiri.
- 3 fitur terpilih di Q3 masuk Fase 1–2 (urut importance); fitur retensi dari Q5 masuk Fase 2–3.
- Umumnya 5–10 fitur dan 20–35 sub-fitur. Fitur = modul yang bisa dikerjakan terpisah; sub-fitur =
  satu kemampuan yang terlihat oleh pengguna.
- Setiap fitur diberi **status awal `direncanakan`** (kolom status peta fitur).

Kerangka ini menjadi tulang punggung bagian 2, 4, 5, dan 6.

### Langkah 3: Isi template

Ikuti `assets/PRD-TEMPLATE.md` bagian demi bagian (termasuk Lampiran A–F yang relevan), lalu hapus
semua komentar `<!-- ... -->`.

### Langkah 4: Terapkan gaya penulisan

- **Nama proyek ditebalkan** di paragraf pembuka.
- **Frasa kunci ditebalkan** (manfaat, keputusan, nama fitur) — bukan seluruh kalimat.
- Persyaratan fungsional selalu diawali aktor: "Pembeli bisa …", "Staf bisa …".
- Nada berorientasi manfaat: "siapa dapat apa", bukan daftar teknologi.
- Kalimat pendek, bahasa manusia, tanpa jargon yang tidak perlu.

### Langkah 5: Cek konsistensi sebelum menyerahkan

- [ ] Setiap Persyaratan Fungsional tertutup minimal satu Sub-fitur.
- [ ] Setiap Fitur muncul minimal sekali (ditebalkan) di User Flow.
- [ ] Setiap data yang disebut di fitur punya tabel/kolom di Database Schema; kolom status menyebut nilai yang diizinkan.
- [ ] Setiap endpoint di Lampiran A punya tabel pendukung di bagian 6.
- [ ] Setiap layar di Lampiran B menunjuk sub-fitur tertentu di bagian 3.
- [ ] Tabel peta fitur (bagian 3) = diagram Mermaid = `PRD-feature-map.html` (isi sama persis).
- [ ] Teknologi di Batasan, Architecture, Kartu template, dan Tech Stack sama persis.
- [ ] Peran pengguna di Requirements, Architecture, dan kolom `role` sama.
- [ ] Diagram Mermaid valid (`flowchart`, `sequenceDiagram`, `erDiagram`); label berisi spasi/kurung dikutip `"..."`.
- [ ] Tidak ada placeholder `[...]` atau komentar `<!-- -->` tersisa.

### Langkah 6: Output (lalu BERHENTI untuk persetujuan)

Keluaran tiga berkas di root proyek (atau lokasi yang diminta user):

1. `PRD.md` — dokumen lengkap 7 bagian + lampiran.
2. `PRD-feature-map.html` — salin `assets/feature-map.html`, ganti isi JSON
   `<script id="prd-data">` dengan `{project:{name,status}, features:[{name,icon,phase,status,subfeatures}]}`.
3. `PRD.docx` — dokumen Word bergambar memakai skill `docx`; diagram Mermaid dirender ke PNG lalu
   disisipkan.

Laporkan ringkas (jumlah fase, fitur, sub-fitur), lalu **berhenti dan minta persetujuan pengguna** sebelum
lanjut ke desain atau implementasi. Jangan langsung membangun.

### Langkah 7 (opsional): Roadmap & task

Tawarkan memecah PRD menjadi `ROADMAP.md`. Lakukan hanya bila user setuju:

```
## [Fitur] `[prioritas]` — Fase N
### [Sub-fitur]
- [ ] Task 1 (satu pekerjaan konkret: halaman, endpoint, tabel, atau komponen)
- [ ] Task 2
```

Target 2–5 task per sub-fitur. Setiap task harus bisa dicentang selesai dalam satu sesi kerja.
Saat task/selesai dikerjakan, perbarui **kolom status peta fitur** (PRD.md, Mermaid, dan
PRD-feature-map.html) agar tetap sinkron. Untuk rencana implementasi yang lebih rinci, lanjutkan
dengan skill `writing-plans`.

## Catatan pemasangan

Letakkan skill ini di pustaka skill bersama (satu salinan fisik) dan hubungkan ke Claude Code lewat junction.
Edit hanya di pustaka itu.
