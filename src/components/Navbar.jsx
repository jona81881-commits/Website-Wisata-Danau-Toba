import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { MENU, SITUS } from '../data/info'
import Ikon from './Ikon'

const GAYA_IKON = 'cursor-pointer rounded-full p-2 transition hover:bg-soft hover:text-primary active:scale-95'

export default function Navbar() {
  const [terbuka, setTerbuka] = useState(false) // status menu mobile
  const tutupMenu = () => setTerbuka(false)

  // Menu aktif berwarna biru dengan garis bawah
  const gayaLink = ({ isActive }) =>
    `block border-b-2 py-2 text-sm font-medium transition ${
      isActive ? 'border-secondary text-primary' : 'border-transparent hover:text-primary'
    }`

  const daftarMenu = MENU.map((item) => (
    <li key={item.path}>
      <NavLink to={item.path} end={item.path === '/'} className={gayaLink} onClick={tutupMenu}>
        {item.label}
      </NavLink>
    </li>
  ))

  return (
    <header className="sticky top-0 z-50 bg-paper/95 shadow-sm backdrop-blur">
      <nav className="wadah flex h-18 items-center justify-between">
        <Link to="/" onClick={tutupMenu} className="flex items-center gap-2">
        <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" className="size-10" />
          <span>
            <span className="block font-judul text-lg font-bold leading-tight text-primary">{SITUS.nama}</span>
            <span className="block text-[0.65rem] text-ink/60">{SITUS.slogan}</span>
          </span>
        </Link>

        {/* Menu desktop */}
        <ul className="hidden gap-8 lg:flex">{daftarMenu}</ul>

        <div className="flex items-center gap-1">
          <Link to="/destinasi" onClick={tutupMenu} aria-label="Cari destinasi" className={GAYA_IKON}>
            <Ikon nama="cari" />
          </Link>
          <Link to="/galeri" onClick={tutupMenu} aria-label="Buka galeri" className={GAYA_IKON}>
            <Ikon nama="galeri" />
          </Link>
          {/* Tombol hamburger untuk layar kecil */}
          <button
            type="button"
            onClick={() => setTerbuka(!terbuka)}
            aria-expanded={terbuka}
            aria-controls="menu-mobile"
            aria-label={terbuka ? 'Tutup menu' : 'Buka menu'}
            className={`${GAYA_IKON} lg:hidden`}
          >
            <Ikon nama={terbuka ? 'tutup' : 'menu'} className="size-6" />
          </button>
        </div>
      </nav>

      {terbuka && (
        <ul id="menu-mobile" className="wadah space-y-1 pb-4 lg:hidden">
          {daftarMenu}
        </ul>
      )}
    </header>
  )
}