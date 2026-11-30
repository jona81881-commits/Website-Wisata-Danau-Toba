import { Link } from 'react-router-dom'
import { FOTO } from '../data/foto'
import Daun from './Daun'
import Foto from './Foto'
import Ikon from './Ikon'

export default function BannerAjakan() {
  return (
    <section className="wadah py-10">
      <div className="grid overflow-hidden rounded-2xl bg-primary shadow-xl shadow-primary/20 md:grid-cols-5">
        <div className="relative min-h-52 md:col-span-3">
          <Foto src={FOTO.hero} alt="Pemandangan Danau Toba" className="absolute inset-0 h-full w-full" />
        </div>

        <div className="relative isolate overflow-hidden p-8 text-white md:col-span-2">
          <Daun className="-bottom-10 -right-4 -z-10 h-44 -rotate-45 text-accent/60" />
          <p className="text-xs font-semibold uppercase tracking-widest text-soft">Rencanakan perjalanan</p>
          <h2 className="mt-3 text-2xl font-bold lg:text-3xl">Petualanganmu Dimulai di Sini</h2>
          <p className="mt-3 text-sm text-white/80">
            Cek cara menuju lokasi, jam kunjungan, dan tips sebelum berangkat.
          </p>
          <Link to="/informasi" className="tombol-terang mt-6">
            Lihat Informasi <Ikon nama="panah" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}