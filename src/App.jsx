import { Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Beranda from './pages/frontpages/Beranda'
import Destinasi from './pages/frontpages/Destinasi'
import DestinasiDetail from './pages/frontpages/DestinasiDetail'
import Galeri from './pages/frontpages/Galeri'
import Informasi from './pages/frontpages/Informasi'
import Kontak from './pages/frontpages/Kontak'
import TidakDitemukan from './pages/frontpages/TidakDitemukan'

export default function App() {
  return (
    <Routes>
      {/* Semua halaman memakai MainLayout */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Beranda />} />
        <Route path="/destinasi" element={<Destinasi />} />
        <Route path="/destinasi/:slug" element={<DestinasiDetail />} />
        <Route path="/galeri" element={<Galeri />} />
        <Route path="/informasi" element={<Informasi />} />
        <Route path="/kontak" element={<Kontak />} />
        <Route path="*" element={<TidakDitemukan />} />
      </Route>
    </Routes>
  )
}