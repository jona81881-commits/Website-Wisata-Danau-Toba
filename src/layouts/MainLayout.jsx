import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'

export default function MainLayout() {
  const { pathname } = useLocation()

  // Setiap pindah halaman, kembali ke posisi paling atas
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet /> {/* isi halaman sesuai route */}
      </main>
      <Footer />
    </div>
  )
}