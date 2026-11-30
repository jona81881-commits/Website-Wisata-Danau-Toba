import { FOTO } from './foto'

export const HERO = {
  label: 'Jelajahi Danau Toba',
  judulAtas: 'Temukan Alam.',
  judulBawah: 'Raih Ketenangan',
  deskripsi: 'Pemandangan memukau dan pengalaman berkesan di jantung Sumatera Utara.',
}

// ikon diisi dengan nama ikon pada components/Ikon.jsx
export const KEUNGGULAN = [
  { ikon: 'daun', judul: 'Destinasi Pilihan', teks: 'Tempat menarik di sekitar Toba.' },
  { ikon: 'rute', judul: 'Panduan Rute', teks: 'Cara menuju lokasi dengan jelas.' },
  { ikon: 'tameng', judul: 'Tips Aman', teks: 'Saran sebelum kamu berangkat.' },
  { ikon: 'budaya', judul: 'Kenal Budaya', teks: 'Dekat dengan tradisi Batak.' },
]

// nama harus sama dengan kategori di destinasi.js
export const KATEGORI = [
  { nama: 'Pulau', ikon: 'pulau' },
  { nama: 'Air Terjun', ikon: 'air' },
  { nama: 'Pantai Danau', ikon: 'ombak' },
  { nama: 'Perbukitan', ikon: 'gunung' },
  { nama: 'Budaya', ikon: 'budaya' },
  { nama: 'Panorama', ikon: 'kamera' },
]

export const PANDUAN = [
  {
    judul: 'Mengenal Budaya Batak di Desa Tomok',
    label: 'Wisata budaya',
    gambar: FOTO.tomok,
    path: '/destinasi/desa-tomok',
  },
  {
    judul: 'Singgah Menikmati Panorama dari Tele',
    label: 'Perjalanan darat',
    gambar: FOTO.tele,
    path: '/destinasi/menara-pandang-tele',
  },
]