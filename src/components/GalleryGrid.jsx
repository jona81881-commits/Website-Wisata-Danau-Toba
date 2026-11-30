import { useRef, useState } from 'react'
import Foto from './Foto'

// Posisi kotak agar 7 foto tersusun rapi (urutan sesuai data galeri)
const UKURAN = [
  'col-span-2 lg:row-span-2',
  '', '', '', '',
  'lg:col-span-2',
  'lg:col-span-2',
]

export default function GalleryGrid({ items }) {
  const dialogRef = useRef(null)
  const [dipilih, setDipilih] = useState(null) // foto yang diperbesar

  const bukaFoto = (item) => {
    setDipilih(item)
    dialogRef.current.showModal()
  }

  return (
    <>
      <div className="grid auto-rows-[10rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] sm:gap-4 lg:grid-cols-4">
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => bukaFoto(item)}
            className={`group relative cursor-pointer overflow-hidden rounded-2xl shadow-md transition hover:shadow-xl active:scale-[0.98] ${UKURAN[index] ?? ''}`}
          >
            <Foto src={item.gambar} alt={item.judul} className="h-full w-full transition duration-500 group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/80 to-transparent p-3 text-left text-sm font-semibold text-white">
              {item.judul}
            </span>
          </button>
        ))}
      </div>

      {/* Tampilan foto besar, bisa ditutup dengan tombol atau Esc */}
      <dialog
        ref={dialogRef}
        onClose={() => setDipilih(null)}
        className="m-auto w-[min(92vw,56rem)] rounded-2xl bg-white p-3 backdrop:bg-ink/80"
      >
        {dipilih && (
          <>
            <Foto src={dipilih.gambar} alt={dipilih.judul} className="h-[60vh] w-full rounded-xl object-contain!" />
            <div className="flex items-center justify-between gap-3 pt-3">
              <p className="font-semibold text-ink">{dipilih.judul}</p>
              <button type="button" onClick={() => dialogRef.current.close()} className="tombol-utama">
                Tutup
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  )
}