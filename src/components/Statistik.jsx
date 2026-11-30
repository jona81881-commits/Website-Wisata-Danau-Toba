import { KATEGORI } from '../data/beranda'
import { DESTINASI } from '../data/destinasi'
import { CARA_KE_LOKASI } from '../data/info'
import { pilihanUnik } from '../utils/pilihanUnik'
import Ikon from './Ikon'

// Angka dihitung otomatis dari data
const ANGKA = [
  { ikon: 'pin', nilai: DESTINASI.length, label: 'Destinasi' },
  { ikon: 'kategori', nilai: KATEGORI.length, label: 'Kategori wisata' },
  { ikon: 'peta', nilai: pilihanUnik(DESTINASI, 'wilayah').length, label: 'Kabupaten' },
  { ikon: 'rute', nilai: CARA_KE_LOKASI.length, label: 'Panduan rute' },
]

export default function Statistik() {
  return (
    <ul className="wadah grid grid-cols-2 gap-5 pb-12 pt-2 md:grid-cols-4">
      {ANGKA.map((item) => (
        <li key={item.label} className="flex items-center gap-3 md:justify-center">
          <Ikon nama={item.ikon} className="size-9 text-primary" />
          <p>
            <span className="block font-judul text-xl font-bold">{item.nilai}</span>
            <span className="block text-xs text-ink/70">{item.label}</span>
          </p>
        </li>
      ))}
    </ul>
  )
}