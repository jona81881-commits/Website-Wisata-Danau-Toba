import { Link } from 'react-router-dom'
import { KATEGORI } from '../data/beranda'
import Ikon from './Ikon'

export default function KategoriWisata() {
  return (
    <ul className="wadah grid grid-cols-3 gap-4 py-10 sm:grid-cols-6">
      {KATEGORI.map((item) => (
        <li key={item.nama}>
          <Link
            to={`/destinasi?${new URLSearchParams({ kategori: item.nama })}`}
            className="group flex flex-col items-center gap-2 text-center text-xs font-medium lg:flex-row lg:justify-center"
          >
            <span className="rounded-full border border-accent bg-white p-3 text-primary transition group-hover:bg-primary group-hover:text-white">
              <Ikon nama={item.ikon} className="size-6" />
            </span>
            {item.nama}
          </Link>
        </li>
      ))}
    </ul>
  )
}