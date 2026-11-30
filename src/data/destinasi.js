import { FOTO } from './foto'

// unggulan: true artinya tampil di halaman Beranda
export const DESTINASI = [
  {
    id: 1,
    slug: 'pulau-samosir',
    nama: 'Pulau Samosir',
    lokasi: 'Kabupaten Samosir',
    wilayah: 'Samosir',
    kategori: 'Pulau',
    unggulan: true,
    deskripsiSingkat: 'Pulau vulkanik di tengah Danau Toba yang kaya budaya Batak.',
    deskripsiLengkap:
      'Pulau Samosir berada di tengah Danau Toba. Di sini kamu bisa menikmati panorama danau, menginap di tepi air, bersepeda menyusuri desa, dan mengenal budaya Batak Toba. Pulau ini dapat dicapai dengan kapal dari Parapat atau lewat jalur darat melalui Pangururan.',
    gambar: FOTO.samosir,
    fasilitas: ['Penginapan', 'Rumah makan', 'Sewa sepeda motor', 'Dermaga kapal'],
    tips: [
      'Sediakan minimal dua hari agar tidak terburu-buru.',
      'Bawa uang tunai secukupnya.',
      'Cek jadwal kapal terakhir sebelum berangkat.',
    ],
  },
  {
    id: 2,
    slug: 'air-terjun-sipiso-piso',
    nama: 'Air Terjun Sipiso-piso',
    lokasi: 'Tongging, Kabupaten Karo',
    wilayah: 'Karo',
    kategori: 'Air Terjun',
    unggulan: true,
    deskripsiSingkat: 'Air terjun tinggi yang jatuh dari tebing hijau di ujung utara danau.',
    deskripsiLengkap:
      'Air Terjun Sipiso-piso memiliki ketinggian sekitar 120 meter dan berada di kawasan Tongging, sisi utara Danau Toba. Dari gardu pandang kamu dapat melihat air terjun sekaligus danau. Bagi yang ingin mendekat, tersedia jalur tangga yang cukup menguras tenaga.',
    gambar: FOTO.sipisoPiso,
    fasilitas: ['Area parkir', 'Gardu pandang', 'Warung', 'Toilet'],
    tips: [
      'Gunakan alas kaki yang tidak licin.',
      'Datang pagi hari agar pandangan lebih jelas.',
      'Siapkan tenaga untuk menaiki tangga kembali.',
    ],
  },
  {
    id: 3,
    slug: 'pantai-bebas-parapat',
    nama: 'Pantai Bebas Parapat',
    lokasi: 'Parapat, Kabupaten Simalungun',
    wilayah: 'Simalungun',
    kategori: 'Pantai Danau',
    unggulan: true,
    deskripsiSingkat: 'Ruang terbuka di tepi danau untuk bersantai bersama keluarga.',
    deskripsiLengkap:
      'Pantai Bebas Parapat adalah area publik di tepi Danau Toba yang mudah dijangkau dari pusat Parapat. Pengunjung biasa duduk santai, berjalan di tepi air, menikmati kuliner, dan menunggu matahari terbenam.',
    gambar: FOTO.pantaiBebas,
    fasilitas: ['Area duduk', 'Wahana air', 'Penjual makanan', 'Toilet'],
    tips: [
      'Awasi anak-anak saat bermain di dekat air.',
      'Tanyakan harga wahana sebelum naik.',
      'Buang sampah pada tempatnya.',
    ],
  },
  {
    id: 4,
    slug: 'bukit-holbung',
    nama: 'Bukit Holbung',
    lokasi: 'Harian, Kabupaten Samosir',
    wilayah: 'Samosir',
    kategori: 'Perbukitan',
    unggulan: true,
    deskripsiSingkat: 'Hamparan bukit hijau berlapis dengan latar biru Danau Toba.',
    deskripsiLengkap:
      'Bukit Holbung terkenal dengan lekuk perbukitan yang sering dijuluki Bukit Teletubbies. Pendakiannya relatif singkat dan cocok untuk pemula. Dari puncak, kamu bisa memandang danau dan perbukitan di sekelilingnya, terutama saat pagi atau sore.',
    gambar: FOTO.holbung,
    fasilitas: ['Area parkir', 'Warung', 'Area berkemah', 'Spot foto'],
    tips: [
      'Bawa air minum dan topi karena minim peneduh.',
      'Kenakan jaket jika ingin berkemah.',
      'Hindari mendaki saat hujan.',
    ],
  },
  {
    id: 5,
    slug: 'desa-tomok',
    nama: 'Desa Tomok',
    lokasi: 'Simanindo, Kabupaten Samosir',
    wilayah: 'Samosir',
    kategori: 'Budaya',
    unggulan: false,
    deskripsiSingkat: 'Desa gerbang Samosir dengan makam raja dan pertunjukan Sigale-gale.',
    deskripsiLengkap:
      'Desa Tomok merupakan salah satu pintu masuk utama ke Pulau Samosir. Kamu dapat mengunjungi makam batu Raja Sidabutar, melihat rumah adat Batak, menyaksikan boneka Sigale-gale, dan berbelanja ulos serta suvenir.',
    gambar: FOTO.tomok,
    fasilitas: ['Pasar suvenir', 'Dermaga kapal', 'Rumah makan', 'Pemandu lokal'],
    tips: [
      'Berpakaian sopan saat memasuki situs budaya.',
      'Minta izin sebelum memotret warga.',
      'Tawar harga suvenir dengan santun.',
    ],
  },
  {
    id: 6,
    slug: 'menara-pandang-tele',
    nama: 'Menara Pandang Tele',
    lokasi: 'Harian, Kabupaten Samosir',
    wilayah: 'Samosir',
    kategori: 'Panorama',
    unggulan: false,
    deskripsiSingkat: 'Titik pandang dari ketinggian untuk melihat danau dan lembah.',
    deskripsiLengkap:
      'Menara Pandang Tele berada di jalur perbukitan menuju Samosir. Dari ketinggian, kamu bisa melihat bentang Danau Toba, lembah, dan Gunung Pusuk Buhit. Tempat ini cocok sebagai persinggahan saat perjalanan darat.',
    gambar: FOTO.tele,
    fasilitas: ['Area parkir', 'Menara pandang', 'Warung', 'Toilet'],
    tips: [
      'Bawa jaket karena udaranya sejuk dan berangin.',
      'Datang saat cuaca cerah agar tidak tertutup kabut.',
      'Berhati-hati di jalan yang berkelok.',
    ],
  },
]