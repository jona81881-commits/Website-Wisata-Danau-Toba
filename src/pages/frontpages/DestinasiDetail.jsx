import { Link, useParams } from 'react-router-dom'
import DestinasiCard from '../../components/DestinasiCard'
import Foto from '../../components/Foto'
import SectionTitle from '../../components/SectionTitle'
import { DESTINASI } from '../../data/destinasi'
import { useSeo } from '../../utils/useSeo'
import TidakDitemukan from './TidakDitemukan'

export default function DestinasiDetail() {
  const { slug } = useParams()
  const destinasi = DESTINASI.find((item) => item.slug === slug)

  // Jika slug salah, tampilkan halaman tidak ditemukan
  if (!destinasi) return <TidakDitemukan />

  return <IsiDetail destinasi={destinasi} />
}

function IsiDetail({ destinasi }) {
  const { nama, lokasi, kategori, deskripsiSingkat, deskripsiLengkap, gambar, fasilitas, tips } = destinasi
  useSeo(nama, deskripsiSingkat)

  const lainnya = DESTINASI.filter((item) => item.id !== destinasi.id).slice(0, 3)

  return (
    <>
      <article className="wadah py-8 sm:py-12">
        <Link to="/destinasi" className="text-sm font-semibold text-primary hover:underline">
          ← Kembali ke daftar destinasi
        </Link>

        <Foto src={gambar} alt={nama} className="mt-5 h-64 w-full rounded-2xl shadow-xl sm:h-96 lg:h-[28rem]" />

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <span className="rounded-full bg-soft px-3 py-1 text-xs font-semibold text-primary">{kategori}</span>
            <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{nama}</h1>
            <p className="mt-1 text-ink/60">{lokasi}</p>
            <p className="mt-5 leading-relaxed text-ink/80">{deskripsiLengkap}</p>

            <h2 className="mt-8 text-xl font-semibold">Tips Berkunjung</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-ink/80 marker:text-secondary">
              {tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </div>

          <aside className="kartu h-fit">
            <h2 className="text-lg font-semibold">Fasilitas</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {fasilitas.map((item) => (
                <li key={item} className="rounded-full bg-soft px-3 py-1.5 text-sm">{item}</li>
              ))}
            </ul>
            <Link to="/informasi" className="tombol-utama mt-6 w-full">Cara ke Lokasi</Link>
          </aside>
        </div>
      </article>

      <section className="bagian">
        <SectionTitle label="Lanjutkan" judul="Destinasi Lainnya" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {lainnya.map((item) => (
            <DestinasiCard key={item.id} destinasi={item} />
          ))}
        </div>
      </section>
    </>
  )
}