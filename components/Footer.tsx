import Link from 'next/link'
import { Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-white border-t border-black relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 pt-8 md:pt-10 pb-4 md:pb-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 md:gap-12 lg:gap-16 xl:gap-20 mb-6 pb-6 border-b border-black/20">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-black">Blanco Mercado Electrónico</h3>
            <p className="text-base md:text-lg text-contrast-medium leading-relaxed overflow-safe mb-4">
              Soluciones integrales e innovadoras en electrónica y telecomunicaciones, 
              con altos estándares de calidad y servicio.
            </p>
            <p className="text-sm md:text-base text-contrast-low">
              NIT: 17640706-9<br />
              Régimen Común
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg md:text-xl font-bold mb-6 text-black uppercase tracking-wider border-l-2 border-brand-blue pl-4">
              Enlaces Rápidos
            </h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-base md:text-lg text-contrast-medium hover:text-brand-blue transition-colors overflow-safe inline-block border-b border-transparent hover:border-brand-blue pb-1">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/nosotros" className="text-base md:text-lg text-contrast-medium hover:text-brand-blue transition-colors overflow-safe inline-block border-b border-transparent hover:border-brand-blue pb-1">
                  Nosotros
                </Link>
              </li>
              <li>
                <Link href="/servicios" className="text-base md:text-lg text-contrast-medium hover:text-brand-blue transition-colors overflow-safe inline-block border-b border-transparent hover:border-brand-blue pb-1">
                  Servicios
                </Link>
              </li>
              <li>
                <Link href="/catalogo" className="text-base md:text-lg text-contrast-medium hover:text-brand-blue transition-colors overflow-safe inline-block border-b border-transparent hover:border-brand-blue pb-1">
                  Catálogo
                </Link>
              </li>
              <li>
                <Link href="/contactenos" className="text-base md:text-lg text-contrast-medium hover:text-brand-blue transition-colors overflow-safe inline-block border-b border-transparent hover:border-brand-blue pb-1">
                  Contáctenos
                </Link>
              </li>
              <li>
                <Link href="/terminos-condiciones" className="text-base md:text-lg text-contrast-medium hover:text-brand-blue transition-colors overflow-safe inline-block border-b border-transparent hover:border-brand-blue pb-1">
                  Términos y Condiciones
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg md:text-xl font-bold mb-6 text-black uppercase tracking-wider border-l-2 border-brand-green pl-4">
              Contacto
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-black border-2 border-black flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Phone size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-base md:text-lg font-medium text-black mb-1">Teléfono / WhatsApp</p>
                  <a href="tel:+573208018487" className="text-base md:text-lg text-contrast-medium hover:text-brand-blue transition-colors">
                    +57 320 801 8487
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-blue border-2 border-brand-blue flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Mail size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-base md:text-lg font-medium text-black mb-1">Email</p>
                  <a href="mailto:carloswilliamgomez@gmail.com" className="text-base md:text-lg text-contrast-medium hover:text-brand-blue transition-colors break-all">
                    carloswilliamgomez@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-green border-2 border-brand-green flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-base md:text-lg font-medium text-black mb-1">Dirección</p>
                  <p className="text-base md:text-lg text-contrast-medium leading-relaxed">
                    Calle 15 # 11 - 62<br />
                    Florencia - Caquetá
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="text-center pt-4 pb-2 border-t border-black/10">
          <p className="text-sm md:text-base text-contrast-low">
            {currentYear} Desarrollado por{' '}
            <a 
              href="https://jirka.co/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-bold text-[#05a3ea] hover:opacity-80 transition-opacity underline decoration-transparent hover:decoration-[#05a3ea]"
            >
              Jirka
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

