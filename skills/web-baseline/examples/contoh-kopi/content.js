/* Contoh konten fiktif: "Kopi Senja", bisnis rekaan untuk menunjukkan struktur content.js.
   Semua nama, angka, dan teks di bawah ini hanya contoh. Ganti dengan fakta bisnis yang nyata. */
window.SITE = {
  lang: 'id',
  title: 'Kopi Senja: Kopi Harian dari Kebun Lokal',
  description: 'Kopi Senja menyangrai dan menjual kopi Arabica dan Robusta dari kebun lokal untuk rumah dan kafe kecil.',
  brand: {
    name: 'Kopi', sub: 'Senja',
    logo: { d: 'M24 4c8.8 0 15 9 15 20s-6.2 20-15 20S9 35 9 24 15.2 4 24 4Z', transform: 'rotate(35 24 24)', evenodd: true }
  },
  loader: { tagline: 'Dari kebun ke cangkir.', label: 'Memuat' },
  nav: [
    { label: 'Beranda', target: 'home' }, { label: 'Produk', target: 'works' },
    { label: 'Proses', target: 'services', caret: true }, { label: 'Tentang', target: 'about' },
    { label: 'Angka', target: 'numbers' }, { label: 'Kontak', target: 'contact' }
  ],
  clock: { label: 'Waktu setempat', tz: 'Asia/Jakarta', suffix: 'WIB' },
  hero: {
    eyebrow: 'Kopi sangrai · Contoh',
    lines: ['Kopi yang sama,', 'setiap pagi,', 'tanpa kejutan'],
    note: { stars: 5, text: 'Teks ulasan contoh' },
    ctaPrimary: { label: 'Pesan Sampel' },
    ctaSecondary: { label: 'Lihat Produk', target: 'works' },
    watermark: 'SENJA',
    baseImage: 'assets/hero/base.jpg',
    revealImage: 'assets/hero/reveal.jpg',
    baseAlt: 'Contoh teks alternatif untuk gambar dasar',
    cards: [
      { caption: 'Asal', title: 'Tiap kemasan menyebut kebunnya.' },
      { caption: 'Konsisten', title: 'Rasa dijaga dari batch ke batch.' },
      { caption: 'Segar', title: 'Disangrai sesuai pesanan.' }
    ],
    listLabel: 'Asal kopi kami',
    list: ['Kebun A', 'Kebun B', 'Kebun C'],
    status: ['Contoh status satu', 'Contoh status dua', 'Gulir untuk menjelajah']
  },
  about: {
    eyebrow: 'Tentang Kami',
    note: 'Catatan singkat contoh tentang asal bisnis.',
    statement: 'Kami menyangrai, Anda tinggal menyeduh. ',
    statementMuted: 'Kalimat pendukung contoh yang menjelaskan nilai utama bisnis.',
    socialsLabel: 'Temukan kami',
    socials: [{ label: 'Instagram', href: '#', icon: 'ig', accent: true }, { label: 'WhatsApp', href: '#' }],
    cta: { label: 'Kenapa Kami', target: 'numbers' }
  },
  band: ['Kebun', 'Sangrai', 'Cangkir'],
  works: {
    eyebrow: 'Pilihan Produk',
    title: 'Varian untuk setiap selera',
    items: [
      { name: 'Arabica', cat: 'Single Origin', meta: 'Kebun A', glow: 'rgba(207,128,71,.20)', desc: 'Deskripsi contoh untuk varian pertama.', tags: ['Natural', 'Honey'] },
      { name: 'Robusta', cat: 'Robusta', meta: 'Kebun B', glow: 'rgba(151,80,31,.28)', desc: 'Deskripsi contoh untuk varian kedua.', tags: ['Natural', 'Espresso'] }
    ]
  },
  services: {
    eyebrow: 'Metode Pengolahan',
    title: 'Dua proses, dua karakter',
    items: [
      ['Natural', 'Contoh deskripsi proses natural.'],
      ['Full Wash', 'Contoh deskripsi proses full wash.']
    ]
  },
  stats: {
    eyebrow: 'Dalam angka',
    title: 'Judul bagian angka contoh.',
    items: [{ v: 2, label: 'Metode pengolahan' }, { v: 3, label: 'Kebun mitra' }]
  },
  footer: {
    cta: 'Mau mencoba sampelnya? Ayo ngobrol.',
    ctaButton: 'Pesan Sampel',
    tagline: 'Tagline contoh untuk bisnis kopi rekaan.',
    cols: [
      { title: 'Perusahaan', links: [{ label: 'Tentang Kami', target: 'about' }, { label: 'Kontak', target: 'contact' }] },
      { title: 'Produk', links: ['Arabica', 'Robusta'].map(label => ({ label, target: 'works' })) },
      { title: 'Sosial', links: ['Instagram', 'WhatsApp'].map(label => ({ label, href: '#' })) }
    ],
    legal: '© 2026 Kopi Senja (contoh)',
    legalLinks: [{ label: 'Privasi', href: '#' }, { label: 'Ketentuan', href: '#' }],
    watermark: 'SENJA'
  },
  modal: {
    kicker: 'Pesan sampel',
    title: 'Ceritakan kebutuhan Anda.',
    fields: [
      { name: 'nama', label: 'Nama', type: 'text', placeholder: 'Nama Anda' },
      { name: 'wa', label: 'WhatsApp', type: 'tel', placeholder: '08xx xxxx xxxx' },
      { name: 'kebutuhan', label: 'Kebutuhan', type: 'textarea', placeholder: 'Varian dan perkiraan jumlah.' }
    ],
    note: 'Contoh catatan waktu balasan.',
    submit: 'Kirim', sending: 'Mengirim…',
    successTitle: 'Permintaan diterima',
    successText: 'Terima kasih. Teks ini hanya contoh.',
    action: ''
  }
};
