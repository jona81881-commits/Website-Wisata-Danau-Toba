// Mengambil nilai unik dari satu field, dipakai untuk pilihan dropdown
export function pilihanUnik(daftar, field) {
  return [...new Set(daftar.map((item) => item[field]))]
}