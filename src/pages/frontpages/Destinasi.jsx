import { useSearchParams } from 'react-router-dom'
import DestinasiCard from '../../components/DestinasiCard'
import SectionTitle from '../../components/SectionTitle'
import { DESTINASI } from '../../data/destinasi'
import { cariDestinasi } from '../../utils/cariDestinasi'
import { pilihanUnik } from '../../utils/pilihanUnik'
import { useSeo } from '../../utils/useSeo'

const GAYA_ISIAN = 'w-full rounded-full border border-accent bg-white px-5 py-3 shadow-sm focus:border-primary'

// Daftar dropdown penyaring
const PENYARING = [
  { nama: 'kategori', label: 'Semua kategori' },
  { nama: 'wilayah', label: 'Semua wilayah' },
]

export default function Destinasi() {
  useSeo('Destinasi', 'Daftar destinasi wisata alam dan budaya di sekitar Danau Toba.')

  // Isian disimpan di URL agar tidak hilang saat tombol Back ditekan
  const [params, setParams] = useSearchParams()
  const filter = Object.fromEntries(params)
  const hasil = cariDestinasi(DESTINASI, filter)

  const ubahFilter = (nama, nilai) => {
    const baru = new URLSearchParams(params)
    if (nilai) baru.set(nama, nilai)
    else baru.delete(nama)
    setParams(baru, { replace: true })
  }

  return (
    <section className="bagian">
      <SectionTitle
        as="h1"
        label="Jelajahi"
        judul="Semua Destinasi"
        deskripsi="Cari berdasarkan nama, kategori, atau wilayah."
      />

      <div className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-3">
        <input
          type="search"
          value={filter.cari ?? ''}
          onChange={(e) => ubahFilter('cari', e.target.value)}
          placeholder="Cari destinasi"
          aria-label="Cari destinasi"
          className={GAYA_ISIAN}
        />
        {PENYARING.map(({ nama, label }) => (
          <select
            key={nama}
            value={filter[nama] ?? ''}
            onChange={(e) => ubahFilter(nama, e.target.value)}
            aria-label={label}
            className={GAYA_ISIAN}
          >
            <option value="">{label}</option>
            {pilihanUnik(DESTINASI, nama).map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        ))}
      </div>
      <p className="mt-3 mb-8 text-center text-sm text-ink/60" aria-live="polite">
        {hasil.length} destinasi ditemukan
      </p>

      {hasil.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {hasil.map((item) => (
            <DestinasiCard key={item.id} destinasi={item} />
          ))}
        </div>
      ) : (
        <div className="kartu mx-auto max-w-md text-center">
          <p>Tidak ada destinasi yang cocok dengan pencarianmu.</p>
          <button type="button" onClick={() => setParams({}, { replace: true })} className="tombol-utama mt-4">
            Tampilkan Semua
          </button>
        </div>
      )}
    </section>
  )
}