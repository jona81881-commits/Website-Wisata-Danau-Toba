// Judul bagian. Pakai as="h1" untuk judul utama halaman.
export default function SectionTitle({ label, judul, deskripsi, as: Judul = 'h2' }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">{label}</p>
      <Judul className="mt-2 text-3xl font-bold sm:text-4xl">{judul}</Judul>
      <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-linear-to-r from-primary to-accent" />
      {deskripsi && <p className="mt-4 text-ink/70">{deskripsi}</p>}
    </div>
  )
}