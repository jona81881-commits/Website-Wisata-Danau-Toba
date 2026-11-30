import { Link } from 'react-router-dom'
import SectionTitle from '../../components/SectionTitle'
import { CARA_KE_LOKASI, JAM_BUKA, TIPS } from '../../data/info'
import { useSeo } from '../../utils/useSeo'

export default function Informasi() {
  useSeo('Informasi', 'Cara menuju Danau Toba, jam kunjungan, dan tips perjalanan.')

  return (
    <section className="bagian">
      <SectionTitle
        as="h1"
        label="Panduan"
        judul="Informasi Perjalanan"
        deskripsi="Jadwal dan waktu tempuh dapat berubah. Cek ulang sebelum berangkat."
      />

      <h2 className="mb-5 text-2xl font-semibold">Cara ke Lokasi</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {CARA_KE_LOKASI.map((rute) => (
          <div key={rute.judul} className="kartu">
            <p className="inline-block rounded-full bg-soft px-3 py-1 text-xs font-semibold text-primary">{rute.waktu}</p>
            <h3 className="mt-3 font-semibold">{rute.judul}</h3>
            <p className="mt-2 text-sm text-ink/75">{rute.detail}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="kartu">
          <h2 className="text-2xl font-semibold">Jam Kunjungan</h2>
          <ul className="mt-4 divide-y divide-accent/40">
            {JAM_BUKA.map((item) => (
              <li key={item.tempat} className="flex flex-col py-3 text-sm sm:flex-row sm:justify-between sm:gap-4">
                <span className="font-medium">{item.tempat}</span>
                <span className="text-ink/70">{item.jam}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-linear-to-br from-soft to-accent/60 p-6">
          <h2 className="text-2xl font-semibold">Tips Perjalanan</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm">
            {TIPS.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mt-10 text-center">
        <Link to="/kontak" className="tombol-utama">Masih Ada Pertanyaan?</Link>
      </div>
    </section>
  )
}