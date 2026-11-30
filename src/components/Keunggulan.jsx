import { KEUNGGULAN } from '../data/beranda'
import Ikon from './Ikon'

export default function Keunggulan() {
  return (
    <ul className="wadah grid gap-5 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-accent/50">
      {KEUNGGULAN.map((item) => (
        <li key={item.judul} className="flex items-center gap-4 lg:px-4">
          <Ikon nama={item.ikon} className="size-10 text-primary" />
          <div>
            <h2 className="text-sm font-semibold">{item.judul}</h2>
            <p className="text-xs text-ink/70">{item.teks}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}