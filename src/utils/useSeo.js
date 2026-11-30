import { useEffect } from 'react'
import { SITUS } from '../data/info'

// Mengatur judul tab dan meta description tiap halaman
export function useSeo(judul, deskripsi) {
  useEffect(() => {
    document.title = `${judul} | ${SITUS.nama}`
    document.querySelector('meta[name="description"]')?.setAttribute('content', deskripsi)
  }, [judul, deskripsi])
}