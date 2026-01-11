
'use client' // Bu satır önemli! Client-side interaktivite için gerekli

import { useState, useEffect } from 'react'

export default function Navbar() {
  // State'ler - Component'in durumlarını tutar
  const [isScrolled, setIsScrolled] = useState(false) // Scroll edildi mi?
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false) // Mobil menü açık mı?

  // Scroll olayını dinle
  useEffect(() => {
    const handleScroll = () => {
      // Sayfa 50px'den fazla scroll edildiyse true
      setIsScrolled(window.scrollY > 50)
    }

    // Scroll olayını ekle
    window.addEventListener('scroll', handleScroll)

    // Cleanup: Component kaldırılınca olayı temizle
    return () => window.removeEventListener('scroll', handleScroll)
  }, []) // [] = Sadece component mount olunca çalış

  // Menü linkleri
  const menuItems = [
    { name: 'Ana Sayfa', href: '#home' },
    { name: 'Projeler', href: '#projects' },
    { name: 'Yetenekler', href: '#skills' },
    { name: 'İletişim', href: '#contact' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-slate-900/95 backdrop-blur-md shadow-lg' 
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo / İsim */}
          <a href="#home" className="text-2xl font-bold text-white hover:text-purple-400 transition-colors">
            Portfolio
          </a>

          {/* Desktop Menü */}
          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-300 hover:text-white transition-colors relative group"
              >
                {item.name}
                {/* Alt çizgi animasyonu */}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-400 transition-all group-hover:w-full"></span>
              </a>
            ))}
            
            {/* CV İndir Butonu */}
            <a
              href="/cv.pdf"
              className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-full transition-all hover:scale-105"
            >
              CV İndir
            </a>
          </div>

          {/* Mobil Hamburger Menü Butonu */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white p-2"
            aria-label="Menü"
          >
            {isMobileMenuOpen ? (
              // X ikonu
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              // Hamburger ikonu
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobil Menü (Açıldığında görünür) */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="py-4 space-y-4">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-gray-300 hover:text-white hover:bg-white/10 px-4 py-2 rounded transition-colors"
              >
                {item.name}
              </a>
            ))}
            <a
              href="/cv.pdf"
              className="block text-center px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-full transition-colors mx-4"
            >
              CV İndir
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}