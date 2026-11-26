/* Konten situs. Template L1 membaca window.SITE; ganti file ini per proyek.
   Aturan: jangan mengarang angka/testimoni. Field opsional boleh dihapus → bagiannya tidak dirender. */
window.SITE = {
  lang: 'id',
  title: 'Nama Brand — Satu kalimat posisi',
  description: 'Deskripsi singkat 150 karakter untuk mesin pencari.',
  brand: { name: 'Nama Brand', sub: 'Usaha' },
  loader: { tagline: 'Kalimat pendek yang mewakili brand.', label: 'Memuat' },
  nav: [
    { label: 'Beranda', target: 'home' },
    { label: 'Layanan', target: 'works' },
    { label: 'Proses', target: 'services', caret: true },
    { label: 'Tentang', target: 'about' },
    { label: 'Keunggulan', target: 'numbers' },
    { label: 'Kontak', target: 'contact' }
  ],
  clock: { label: 'Waktu lokal', tz: 'Asia/Jakarta', suffix: 'WIB' },
  hero: {
    eyebrow: 'Kategori usaha · Est. 20XX',
    lines: ['Judul besar,', 'tiga baris', 'paling kuat'],
    note: { stars: 0, text: 'Bukti singkat yang bisa dipertanggungjawabkan' },
    ctaPrimary: { label: 'Hubungi Kami' },
    ctaSecondary: { label: 'Lihat Layanan', target: 'works' },
    watermark: 'BRAND',
    baseImage: '',          // gambar dasar hero (kosong = latar warna --hero-bg)
    revealImage: '',        // gambar kedua untuk liquid-reveal (opsional)
    baseAlt: '',
    cards: [
      { caption: 'Keunggulan 1', title: 'Kalimat pendek.' },
      { caption: 'Keunggulan 2', title: 'Kalimat pendek.' },
      { caption: 'Keunggulan 3', title: 'Kalimat pendek.' }
    ],
    listLabel: 'Label daftar',
    list: ['Item 1', 'Item 2', 'Item 3', 'Item 4'],
    status: ['Berdiri sejak 20XX', 'Info tengah', 'Gulir untuk menjelajah']
  },
  about: {
    eyebrow: 'Tentang Kami',
    note: 'Satu kalimat konteks di bawah ikon globe.',
    statement: 'Kalimat utama yang menjelaskan apa yang dilakukan bisnis. ',
    statementMuted: 'Lanjutan kalimat berwarna redup yang menjelaskan nilai bagi pelanggan.',
    socialsLabel: 'Temukan kami',
    socials: [{ label: 'Instagram', href: '#', icon: 'ig', accent: true }, { label: 'WhatsApp', href: '#', icon: 'dot' }],
    cta: { label: 'Kenapa Kami', target: 'numbers' }
  },
  band: ['Langkah', 'Proses', 'Hasil'],
  works: {
    eyebrow: 'Pilihan',
    title: 'Judul bagian kartu',
    items: [
      { name: 'Item A', cat: 'Kategori', meta: 'Info', desc: 'Deskripsi singkat item.', tags: ['Tag', 'Tag'] },
      { name: 'Item B', cat: 'Kategori', meta: 'Info', desc: 'Deskripsi singkat item.', tags: ['Tag'] }
    ]
  },
  services: {
    eyebrow: 'Proses',
    title: 'Judul daftar layanan',
    items: [['Layanan 1', 'Deskripsi pendek.'], ['Layanan 2', 'Deskripsi pendek.'], ['Layanan 3', 'Deskripsi pendek.']]
  },
  stats: {
    eyebrow: 'Dalam angka',
    title: 'Kalimat bukti, bukan klaim.',
    items: [{ v: 2020, label: 'Tahun berdiri' }, { v: 3, label: 'Fakta yang bisa dibuktikan' }]
  },
  footer: {
    cta: 'Kalimat ajakan penutup yang kuat.',
    ctaButton: 'Hubungi Kami',
    tagline: 'Tagline brand satu kalimat.',
    cols: [
      { title: 'Perusahaan', links: [{ label: 'Tentang', target: 'about' }, { label: 'Kontak', target: 'contact' }] },
      { title: 'Sosial', links: [{ label: 'Instagram', href: '#' }] }
    ],
    legal: '© 20XX Nama Brand.',
    legalLinks: [{ label: 'Privasi', href: '#' }],
    watermark: 'BRAND'
  },
  modal: {
    kicker: 'Hubungi kami',
    title: 'Ceritakan kebutuhan Anda.',
    fields: [
      { name: 'nama', label: 'Nama', type: 'text', placeholder: 'Nama Anda' },
      { name: 'kontak', label: 'WhatsApp', type: 'tel', placeholder: '08xx xxxx xxxx' },
      { name: 'pesan', label: 'Kebutuhan', type: 'textarea', placeholder: 'Ceritakan singkat.' }
    ],
    note: 'Kami balas dalam 1×24 jam kerja.',
    submit: 'Kirim', sending: 'Mengirim…',
    successTitle: 'Permintaan diterima',
    successText: 'Terima kasih — kami akan segera menghubungi Anda.',
    // Tanpa backend: kosongkan action → submit stub. Isi 'https://wa.me/62xxxx' untuk membuka WhatsApp dengan pesan terisi.
    action: ''
  }
};
