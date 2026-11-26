# Prasyarat sebelum memakai prompt setup

Halaman ini untuk pemula. Kerjakan berurutan; tiap langkah singkat.

## 1. Yang harus kamu punya
- Komputer Windows 10 (versi 1809 atau lebih baru) atau Windows 11, RAM 4 GB atau lebih, dan koneksi internet.
- Langganan Claude yang mencakup Claude Code, atas akunmu sendiri.
- Ruang disk kosong beberapa GB (Tingkat 1 lebih kecil, Tingkat 2 jauh lebih besar karena ada browser dan alat tambahan).

## 2. Pasang Claude Code
Buka PowerShell (cari "PowerShell" di menu Start), lalu pilih salah satu:

```powershell
winget install Anthropic.ClaudeCode
```
atau
```powershell
irm https://claude.ai/install.ps1 | iex
```

Disarankan juga memasang Git for Windows (`winget install Git.Git`) supaya Claude Code bisa memakai Bash.
Tutup PowerShell lalu buka lagi, kemudian cek:

```powershell
claude --version
```
Kalau muncul nomor versi, instalasi berhasil. Sumber resmi: https://code.claude.com/docs/en/setup

## 3. Login
Buat folder kerja lalu jalankan Claude:

```powershell
mkdir $HOME\AI-Workspace
cd $HOME\AI-Workspace
claude
```
Ikuti proses login di browser dengan akunmu sendiri. Jangan memberikan kata sandi atau kode login kepada siapa pun,
termasuk saat Claude sedang menyiapkan setup.

## 4. Jalankan setup
1. Buka `SETUP-PROMPT.md` di repo ini, salin seluruh isi blok kode, lalu tempel ke Claude sebagai pesan pertama.
2. Claude akan mengenalkan rencana dan bertanya tingkat pemasangan mana. Pilih **Tingkat 1** dulu.
3. Ia menjelaskan tiap langkah dan meminta izin sebelum memasang sesuatu yang besar. Baca sebelum menjawab "ya".
4. Setelah selesai, tutup lalu buka sesi Claude baru supaya semua skill terbaca.

## 5. Yang akan kamu sambungkan sendiri (setelah setup)
Claude tidak akan masuk ke akunmu atas namamu. Yang perlu kamu urus sendiri bila dibutuhkan: login GitHub,
profil Chrome, dan kunci API layanan tertentu (mis. Firecrawl). Claude akan memberi panduan singkatnya di laporan akhir.

## Bila ada yang gagal
Salin pesan error lengkapnya ke Claude dan minta penjelasan dengan bahasa sederhana. Windows Defender kadang menandai
satu program (codebase-memory-mcp) sebagai ancaman palsu; itu diketahui dan dijelaskan di setup. Jangan mematikan Defender.
