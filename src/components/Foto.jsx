import { useState } from 'react'

// Menampilkan foto asli. Jika file belum ada, tampil foto dummy.
export default function Foto({ src, alt, className = '', posisiLabel = 'items-center' }) {
  const [srcGagal, setSrcGagal] = useState(null)

  if (srcGagal === src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex justify-center bg-linear-to-br from-primary via-primary/70 to-accent p-4 ${posisiLabel} ${className}`}
      >
        <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink">
          Dummy: {src.split('/').pop()}
        </span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setSrcGagal(src)}
      className={`object-cover ${className}`}
    />
  )
}