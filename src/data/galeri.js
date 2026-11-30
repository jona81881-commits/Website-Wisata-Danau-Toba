import { DESTINASI } from './destinasi'
import { FOTO } from './foto'

// Galeri = foto hero + foto semua destinasi (total 7 foto)
export const GALERI = [
  { id: 0, judul: 'Panorama Danau Toba', gambar: FOTO.hero },
  ...DESTINASI.map(({ id, nama, gambar }) => ({ id, judul: nama, gambar })),
]