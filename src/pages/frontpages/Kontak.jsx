import { useState } from 'react'
import { Link } from 'react-router-dom'
import SectionTitle from '../../components/SectionTitle'
import { KONTAK } from '../../data/info'
import { useSeo } from '../../utils/useSeo'

const GAYA_INPUT = 'mt-1 w-full rounded-xl border border-accent bg-paper px-4 py-3 focus:border-secondary'

export default function Kontak() {
  useSeo('Kontak', 'Hubungi kami untuk pertanyaan seputar wisata Danau Toba.')
  const [terkirim, setTerkirim] = useState(false)

  // Hanya simulasi: tidak ada data yang dikirim ke server
  const handleSubmit = (e) => {
    e.preventDefault()
    e.target.reset()
    setTerkirim(true)
  }

  return (
    <section className="bagian">
      <SectionTitle as="h1" label="Hubungi Kami" judul="Kontak" deskripsi="Punya pertanyaan? Tulis di sini." />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4">
          {KONTAK.map((item) => (
            <div key={item.label} className="kartu">
              <h2 className="text-sm font-semibold text-primary">{item.label}</h2>
              <p className="mt-1 break-words">{item.nilai}</p>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} onChange={() => setTerkirim(false)} className="kartu space-y-4 lg:col-span-2">
          <label className="block text-sm font-medium">
            Nama
            <input type="text" name="nama" required placeholder="Nama lengkap" className={GAYA_INPUT} />
          </label>
          <label className="block text-sm font-medium">
            Email
            <input type="email" name="email" required placeholder="nama@email.com" className={GAYA_INPUT} />
          </label>
          <label className="block text-sm font-medium">
            Pesan
            <textarea name="pesan" rows="5" required placeholder="Tulis pesanmu" className={GAYA_INPUT} />
          </label>

          <button type="submit" className="tombol-utama w-full sm:w-auto">Kirim Pesan</button>

          {terkirim && (
            <p role="status" className="rounded-xl bg-soft p-4 text-sm">
              Formulir terisi dengan benar. Ini hanya demo, jadi pesan tidak dikirim.{' '}
              <Link to="/" className="font-semibold text-primary underline">Kembali ke Beranda</Link>
            </p>
          )}
        </form>
      </div>
    </section>
  )
}