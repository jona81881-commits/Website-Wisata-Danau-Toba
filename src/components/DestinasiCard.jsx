import { Link } from 'react-router-dom'
import Foto from './Foto'
import Ikon from './Ikon'

// Kartu foto penuh dengan teks di bagian bawah
export default function DestinasiCard({ destinasi }) {
  const { slug, nama, lokasi, kategori, gambar } = destinasi

  return (
    <Link
      to={`/destinasi/${slug}`}
      className="group relative block aspect-4/5 overflow-hidden rounded-2xl shadow-lg shadow-ink/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-[0.98]"
    >
      <Foto src={gambar} alt={nama} className="absolute inset-0 h-full w-full transition duration-500 group-hover:scale-105" />
      <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/20 to-transparent" />

      <span className="absolute left-3 top-3 rounded-lg bg-primary px-3 py-1 text-xs font-semibold text-white">
        {kategori}
      </span>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white">
        <div>
          <h3 className="font-semibold leading-snug">{nama}</h3>
          <p className="mt-1 text-xs text-white/80">{lokasi}</p>
        </div>
        <span className="rounded-full bg-secondary p-2 transition group-hover:translate-x-1">
          <Ikon nama="panah" className="size-4" />
        </span>
      </div>
    </Link>
  )
}