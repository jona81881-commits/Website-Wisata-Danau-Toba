import { useState } from 'react'
import { Link } from 'react-router-dom'
import { DESTINASI } from '../data/destinasi'
import { KONTAK, MENU, SITUS } from '../data/info'
import Daun from './Daun'

const TAHUN = new Date().getFullYear()

// Daftar link dalam satu kolom footer
function KolomLink({ judul, links }) {
  return (
    <div>
      <h2 className="text-sm font-semibold">{judul}</h2>
      <ul className="mt-3 space-y-2 text-sm text-ink/70">
        {links.map((item) => (
          <li key={item.path}>
            <Link to={item.path} className="transition hover:text-primary">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

const DESTINASI_TERATAS = DESTINASI.filter((item) => item.unggulan).map((item) => ({
  label: item.nama,
  path: `/destinasi/${item.slug}`,
}))

export default function Footer() {
  const [terdaftar, setTerdaftar] = useState(false)

  // Hanya simulasi: email tidak disimpan atau dikirim
  const handleSubmit = (e) => {
    e.preventDefault()
    e.target.reset()
    setTerdaftar(true)
  }

  return (
    <footer className="relative isolate overflow-hidden border-t border-accent/40 bg-paper">
      <Daun className="-bottom-10 -right-4 -z-10 h-44 -rotate-45 text-accent/40" />

      <div className="wadah grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-judul text-lg font-bold text-primary">{SITUS.nama}</p>
          <p className="mt-2 text-sm text-ink/70">{SITUS.tagline}</p>
          <ul className="mt-3 space-y-1 text-xs text-ink/70">
            {KONTAK.map((item) => (
              <li key={item.label}>{item.nilai}</li>
            ))}
          </ul>
        </div>

        <KolomLink judul="Menu" links={MENU} />
        <KolomLink judul="Destinasi Teratas" links={DESTINASI_TERATAS} />

        <div>
          <h2 className="text-sm font-semibold">Buletin</h2>
          <p className="mt-3 text-sm text-ink/70">Dapatkan inspirasi perjalanan.</p>
          <form onSubmit={handleSubmit} onChange={() => setTerdaftar(false)} className="mt-3 flex rounded-full border border-accent bg-white p-1">
            <input
              type="email"
              required
              placeholder="Email kamu"
              aria-label="Email untuk buletin"
              className="min-w-0 flex-1 rounded-full bg-transparent px-3 text-sm"
            />
            <button type="submit" className="cursor-pointer rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white transition hover:bg-ink active:scale-95">
              Daftar
            </button>
          </form>
          {terdaftar && (
            <p role="status" className="mt-2 text-xs text-primary">
              Ini hanya demo, email tidak disimpan.
            </p>
          )}
        </div>
      </div>

      <p className="border-t border-accent/40 py-4 text-center text-xs text-ink/60">
        © {TAHUN} {SITUS.nama}. Proyek praktikum.
      </p>
    </footer>
  )
}