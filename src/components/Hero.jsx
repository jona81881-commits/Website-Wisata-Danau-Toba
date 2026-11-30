import Daun from './Daun'
import Foto from './Foto'

// Hero terang: teks di kiri, foto memudar di kanan. Tombol dikirim lewat children.
export default function Hero({ gambar, label, judulAtas, judulBawah, deskripsi, children }) {
  return (
    <section className="relative isolate overflow-hidden bg-paper">
      {/* Foto: di atas teks pada HP, di sisi kanan pada layar besar */}
      <div className="relative h-60 sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:h-auto lg:w-3/4">
        <Foto
          src={gambar}
          alt="Panorama Danau Toba"
          posisiLabel="items-start lg:justify-end"
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-linear-to-t from-paper via-transparent to-transparent lg:bg-linear-to-r lg:via-paper/40" />
      </div>

      <Daun className="-left-6 top-6 hidden h-56 -rotate-12 text-accent/50 lg:block" />
      <Daun className="bottom-0 left-2 h-32 rotate-45 text-primary/20 sm:h-40" />

      <div className="wadah relative pb-24 pt-4 lg:pb-36 lg:pt-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{label}</p>
        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
          {judulAtas}
          <span className="block text-primary">{judulBawah}</span>
        </h1>
        {/* Garis lengkung biru di bawah judul */}
        <svg viewBox="0 0 200 12" className="mt-1 h-3 w-44 text-secondary" aria-hidden="true">
          <path d="M3 9C50 2 130 1 197 6" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
        </svg>
        <p className="mt-4 max-w-sm text-ink/80">{deskripsi}</p>
        <div className="mt-8 flex flex-wrap gap-3">{children}</div>
      </div>
    </section>
  )
}