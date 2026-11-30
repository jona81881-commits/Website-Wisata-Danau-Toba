import { Link } from 'react-router-dom'
import { PANDUAN } from '../data/beranda'
import Daun from './Daun'
import Foto from './Foto'
import Ikon from './Ikon'

export default function PanduanWisata() {
  return (
    <section className="wadah">
      <div className="relative isolate grid gap-6 overflow-hidden rounded-2xl bg-soft p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-3">
        <Daun className="-bottom-8 -left-6 -z-10 h-40 rotate-45 text-accent/60" />

        <div className="self-center sm:col-span-2 lg:col-span-1">
          <p className="text-sm font-semibold text-primary">Butuh inspirasi?</p>
          <h2 className="mt-2 text-2xl font-bold">Cerita & Panduan Wisata</h2>
          <p className="mt-3 text-sm text-ink/75">
            Temukan tips perjalanan, rute, dan hal menarik di sekitar Danau Toba.
          </p>
          <Link to="/informasi" className="tombol-gelap mt-5">
            Baca Panduan <Ikon nama="panah" className="size-4" />
          </Link>
        </div>

        {PANDUAN.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="group overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="aspect-video overflow-hidden">
              <Foto src={item.gambar} alt={item.judul} className="h-full w-full transition duration-500 group-hover:scale-105" />
            </div>
            <div className="p-4">
              <h3 className="text-sm font-semibold">{item.judul}</h3>
              <p className="mt-2 text-xs text-ink/60">{item.label}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}