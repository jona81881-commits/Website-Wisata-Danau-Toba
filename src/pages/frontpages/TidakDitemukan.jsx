import { Link } from 'react-router-dom'
import { useSeo } from '../../utils/useSeo'

export default function TidakDitemukan() {
  useSeo('Halaman Tidak Ditemukan', 'Halaman yang kamu cari tidak tersedia.')

  return (
    <section className="bagian text-center">
      <p className="font-judul text-7xl font-bold text-primary">404</p>
      <h1 className="mt-4 text-2xl font-semibold">Halaman tidak ditemukan</h1>
      <p className="mt-2 text-ink/70">Alamat yang kamu buka tidak tersedia.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="tombol-utama">Ke Beranda</Link>
        <Link to="/destinasi" className="tombol-terang">Lihat Destinasi</Link>
      </div>
    </section>
  )
}