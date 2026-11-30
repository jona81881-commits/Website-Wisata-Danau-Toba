// Menyaring destinasi berdasarkan kata kunci, kategori, dan wilayah
export function cariDestinasi(daftar, { cari = '', kategori = '', wilayah = '' }) {
  const kunci = cari.trim().toLowerCase()

  return daftar.filter(
    (item) =>
      `${item.nama} ${item.lokasi} ${item.kategori}`.toLowerCase().includes(kunci) &&
      (!kategori || item.kategori === kategori) &&
      (!wilayah || item.wilayah === wilayah),
  )
}