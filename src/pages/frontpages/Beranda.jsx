import { Link } from 'react-router-dom'
import BannerAjakan from '../../components/BannerAjakan'
import DestinasiCard from '../../components/DestinasiCard'
import Hero from '../../components/Hero'
import Ikon from '../../components/Ikon'
import KategoriWisata from '../../components/KategoriWisata'
import Keunggulan from '../../components/Keunggulan'
import KotakPencarian from '../../components/KotakPencarian'
import PanduanWisata from '../../components/PanduanWisata'
import Statistik from '../../components/Statistik'
import { HERO } from '../../data/beranda'
import { DESTINASI } from '../../data/destinasi'
import { FOTO } from '../../data/foto'
import { SITUS } from '../../data/info'
import { useSeo } from '../../utils/useSeo'

export default function Beranda() {
  useSeo('Beranda', SITUS.tagline)
  const unggulan = DESTINASI.filter((item) => item.unggulan)

  return (
    <>
      <Hero gambar={FOTO.hero} {...HERO}>
        <Link to="/destinasi" className="tombol-utama">
          Mulai Jelajah <Ikon nama="panah" className="size-4" />
        </Link>
      </Hero>

      {/* Kotak pencarian menumpuk di bagian bawah hero */}
      <div className="wadah -mt-14">
        <KotakPencarian />
      </div>

      <Keunggulan />

      <section className="wadah">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-xl font-bold">
            Destinasi Populer <Ikon nama="daun" className="size-5 text-primary" />
          </h2>
          <Link to="/destinasi" className="flex items-center gap-2 text-sm font-semibold text-primary hover:text-ink">
            Lihat Semua Destinasi <Ikon nama="panah" className="size-4" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {unggulan.map((item) => (
            <DestinasiCard key={item.id} destinasi={item} />
          ))}
        </div>
      </section>

      <KategoriWisata />
      <PanduanWisata />
      <BannerAjakan />
      <Statistik />
    </>
  )
}