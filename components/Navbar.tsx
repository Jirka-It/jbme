'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, ChevronDown } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '/', label: 'Inicio' },
    { href: '/nosotros', label: 'Nosotros' },
    { href: '/servicios', label: 'Servicios' },
    { href: '/catalogo', label: 'Catálogo' },
    { href: '/contactenos', label: 'Contáctenos' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'glass-dark border-b border-gray-100' : 'glass border-b border-gray-50'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-black border-2 border-black flex items-center justify-center group-hover:bg-brand-blue group-hover:border-brand-blue transition-all duration-300 relative">
              <span className="text-white font-black text-2xl relative z-10">B</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-black font-bold text-xl group-hover:text-brand-blue transition-colors block leading-tight">Blanco</span>
              <span className="text-black/60 text-xs font-medium uppercase tracking-wider group-hover:text-brand-blue transition-colors leading-tight overflow-safe">Mercado Electrónico</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-black font-medium hover:text-brand-blue transition-all relative group py-2 overflow-safe text-sm uppercase tracking-wider"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.125em bg-black group-hover:w-full group-hover:bg-brand-blue transition-all duration-300"></span>
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-black p-2 hover:text-brand-blue transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-4 px-4 text-black font-medium hover:bg-black hover:text-white transition-colors overflow-safe text-sm uppercase tracking-wider border-l-2 border-transparent hover:border-brand-blue"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

