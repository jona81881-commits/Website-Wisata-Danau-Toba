// Satu-satunya tempat mengatur 7 foto website.
// Taruh fotomu di folder public/images dengan nama yang sama.
const FOLDER = `${import.meta.env.BASE_URL}images/`

export const FOTO = {
  hero: `${FOLDER}foto-1.jpg`, // banner Beranda (landscape lebar)
  samosir: `${FOLDER}foto-2.jpg`,
  sipisoPiso: `${FOLDER}foto-3.jpg`,
  pantaiBebas: `${FOLDER}foto-4.jpg`,
  holbung: `${FOLDER}foto-5.jpg`,
  tomok: `${FOLDER}foto-6.jpg`,
  tele: `${FOLDER}foto-7.jpg`,
}