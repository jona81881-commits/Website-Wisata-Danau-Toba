import { Link } from 'react-router-dom'
import GalleryGrid from '../../components/GalleryGrid'
import SectionTitle from '../../components/SectionTitle'
import { GALERI } from '../../data/galeri'
import { useSeo } from '../../utils/useSeo'

export default function Galeri() {
  useSeo('Galeri', 'Galeri foto pemandangan dan destinasi di sekitar Danau Toba.')

  return (
    <section className="bagian">
      <SectionTitle
        as="h1"
        label="Dokumentasi"
        judul="Galeri Foto"
        deskripsi="Ketuk foto untuk memperbesar."
      />
      <GalleryGrid items={GALERI} />
      <div className="mt-10 text-center">
        <Link to="/destinasi" className="tombol-utama">Lihat Destinasi</Link>
      </div>
    </section>
  )
}