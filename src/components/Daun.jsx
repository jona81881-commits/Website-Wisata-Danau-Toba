// Hiasan ranting daun. Posisi dan ukuran diatur lewat className.
const HELAI = [
  { y: 150, sudut: -50 },
  { y: 135, sudut: 45 },
  { y: 108, sudut: -45 },
  { y: 92, sudut: 40 },
  { y: 66, sudut: -40 },
  { y: 50, sudut: 35 },
  { y: 28, sudut: 0 },
]

export default function Daun({ className = '' }) {
  return (
    <svg viewBox="0 0 120 200" className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      <path d="M60 198V30" stroke="currentColor" strokeWidth="2" fill="none" />
      {HELAI.map(({ y, sudut }) => (
        <path
          key={y}
          d="M0 0C-14-14-12-34 0-46 12-34 14-14 0 0Z"
          fill="currentColor"
          transform={`translate(60 ${y}) rotate(${sudut})`}
        />
      ))}
    </svg>
  )
}