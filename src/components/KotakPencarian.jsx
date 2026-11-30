import { useNavigate } from 'react-router-dom'
import { DESTINASI } from '../data/destinasi'
import { pilihanUnik } from '../utils/pilihanUnik'
import Ikon from './Ikon'

// Satu kolom isian: ikon, label, dan input
function Kolom({ ikon, label, children }) {
  return (
    <label className="flex items-center gap-3 rounded-xl px-3 py-2 transition focus-within:bg-soft hover:bg-soft">
      <Ikon nama={ikon} className="size-6 text-primary" />
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-semibold">{label}</span>
        {children}
      </span>
    </label>
  )
}

const GAYA_ISIAN = 'w-full bg-transparent text-sm text-ink/70'

export default function KotakPencarian() {
  const navigate = useNavigate()

  // Kirim isian ke halaman Destinasi lewat URL
  const handleSubmit = (e) => {
    e.preventDefault()
    const isian = [...new FormData(e.target)].filter(([, nilai]) => nilai)
    navigate(`/destinasi?${new URLSearchParams(isian)}`)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative z-10 grid gap-2 rounded-2xl bg-white p-3 shadow-xl shadow-ink/10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_auto] lg:items-center"
    >
      <Kolom ikon="pin" label="Mau ke mana?">
        <input type="text" name="cari" placeholder="Nama destinasi" className={GAYA_ISIAN} />
      </Kolom>
      <Kolom ikon="kategori" label="Kategori">
        <select name="kategori" className={GAYA_ISIAN}>
          <option value="">Semua kategori</option>
          {pilihanUnik(DESTINASI, 'kategori').map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </Kolom>
      <Kolom ikon="peta" label="Wilayah">
        <select name="wilayah" className={GAYA_ISIAN}>
          <option value="">Semua wilayah</option>
          {pilihanUnik(DESTINASI, 'wilayah').map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </Kolom>
      <button type="submit" className="tombol-gelap">
        Cari <Ikon nama="cari" className="size-4" />
      </button>
    </form>
  )
}