import type { Metadata } from 'next'
import Link from 'next/link'
import { 
  Radio, 
  Wifi, 
  Server, 
  Shield, 
  Headphones,
  Wrench,
  Search,
  Filter,
  ArrowRight
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Catálogo',
  description: 'Catálogo completo de productos y servicios en electrónica y telecomunicaciones. Equipos, componentes y soluciones tecnológicas.',
  openGraph: {
    title: 'Catálogo - Blanco Mercado Electrónico',
    description: 'Explora nuestro catálogo completo de productos y servicios en electrónica y telecomunicaciones.',
  },
}

export default function Catalogo() {
  const categories = [
    {
      icon: Radio,
      title: 'Equipos Electrónicos',
      count: '50+',
      description: 'Equipos de medición, componentes y dispositivos electrónicos',
      items: [
        'Osciloscopios',
        'Multímetros digitales',
        'Fuentes de alimentación',
        'Generadores de señal',
        'Analizadores de espectro',
      ],
      color: 'blue',
    },
    {
      icon: Wifi,
      title: 'Telecomunicaciones',
      count: '30+',
      description: 'Equipos y sistemas de telecomunicaciones',
      items: [
        'Routers y switches',
        'Antenas y accesorios',
        'Equipos de transmisión',
        'Sistemas de radio',
        'Repetidores de señal',
      ],
      color: 'green',
    },
    {
      icon: Server,
      title: 'Redes y Datos',
      count: '40+',
      description: 'Infraestructura de red y almacenamiento',
      items: [
        'Servidores',
        'Switches de red',
        'Firewalls',
        'Sistemas de almacenamiento',
        'Cables y conectores',
      ],
      color: 'blue',
    },
    {
      icon: Shield,
      title: 'Seguridad',
      count: '35+',
      description: 'Sistemas de seguridad electrónica',
      items: [
        'Cámaras de seguridad',
        'Sistemas de alarma',
        'Control de acceso',
        'DVRs y NVRs',
        'Sensores y detectores',
      ],
      color: 'blue',
    },
    {
      icon: Headphones,
      title: 'Audio y Video',
      count: '20+',
      description: 'Equipos de audio y video profesional',
      items: [
        'Sistemas de audio',
        'Monitores profesionales',
        'Micrófonos',
        'Equipos de transmisión',
      ],
      color: 'green',
    },
    {
      icon: Wrench,
      title: 'Mantenimiento y Reparación',
      count: '45+',
      description: 'Servicios de mantenimiento y reparación de equipos',
      items: [
        'Análisis de hardware',
        'Reparación de equipos',
        'Limpieza especializada',
        'Cambio de componentes',
        'Mantenimiento preventivo',
      ],
      color: 'blue',
    },
  ]

  return (
    <>
      {/* Hero Section - Minimalista - Optimizado para flujo continuo */}
      <section className="pt-24 pb-8 md:pt-24 md:pb-10 px-4 sm:px-6 lg:px-8 bg-white border-b border-black">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 w-full">
          <div className="text-center max-w-4xl mx-auto">
            <div className="badge-modern mb-4 md:mb-5 inline-block animate-scale-in">
              <span>Catálogo Completo</span>
            </div>
            <h1 className="mb-4 md:mb-5 text-[clamp(2rem,4.5vw,3rem)]">
              Catálogo de Productos
            </h1>
            <p className="text-base md:text-lg text-[#2a2a2a] max-w-2xl mx-auto leading-relaxed mb-6 md:mb-8">
              Explora nuestra amplia gama de productos y servicios en electrónica y telecomunicaciones
            </p>
            {/* Buscador minimalista */}
            <div className="relative max-w-2xl mx-auto">
              <div className="absolute inset-y-0 left-0 pl-4 md:pl-6 flex items-center pointer-events-none">
                <Search className="text-black/40" size={20} />
              </div>
              <input
                type="text"
                placeholder="Buscar productos..."
                className="w-full pl-12 md:pl-16 pr-4 md:pr-6 py-3 md:py-4 bg-white border-2 border-black text-black placeholder-black/40 focus:outline-none focus:border-brand-blue transition-all text-base md:text-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid - Minimalista - Espaciado reducido */}
      <section className="pt-8 md:pt-12 pb-8 md:pb-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="mb-8 sm:mb-12 pb-4 sm:pb-6 border-b border-black/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="badge-modern mb-4">
                <span>Categorías</span>
              </div>
              <h2 className="mb-4 max-w-3xl">
                Categorías de Productos
              </h2>
            </div>
            <button className="flex items-center gap-2 text-black font-medium text-sm uppercase tracking-wider hover:text-brand-blue transition-colors border-l-2 border-transparent hover:border-brand-blue pl-3 sm:pl-4 self-start sm:self-auto">
              <Filter size={18} className="sm:hidden" />
              <Filter size={20} className="hidden sm:block" />
              <span>Filtrar</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-black">
            {categories.map((category, index) => (
              <div
                key={index}
                className="card-modern bg-white group cursor-pointer"
              >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-16 h-16 border-2 ${
                      category.color === 'blue' 
                        ? 'bg-brand-blue border-brand-blue' 
                        : 'bg-brand-green border-brand-green'
                    } flex items-center justify-center`}>
                      <category.icon className="text-white" size={32} />
                    </div>
                    <span className="text-sm font-bold text-black uppercase tracking-wider border-l-2 border-black pl-3">
                      {category.count}
                    </span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-black mb-3 group-hover:text-brand-blue transition-colors">{category.title}</h3>
                  <p className="text-base md:text-lg text-contrast-medium mb-4 leading-relaxed">{category.description}</p>
                  <ul className="space-y-3 mb-4">
                  {category.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-black group-hover:bg-brand-blue transition-colors"></div>
                      <span className="text-base md:text-lg text-contrast-medium">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contactenos"
                  className="btn-modern-secondary group inline-flex items-center text-sm"
                >
                  <span>Solicitar información</span>
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products - Minimalista */}
      <section className="section-minimal bg-white border-t border-black">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="mb-12 pb-6 border-b border-black/20">
            <div className="badge-modern mb-4">
              <span>Productos Destacados</span>
            </div>
            <h2 className="mb-4 max-w-3xl">
              Productos Destacados
            </h2>
            <p className="text-lg md:text-xl text-contrast-medium max-w-2xl leading-relaxed">
              Algunos de nuestros productos más populares y solicitados
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-black">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="card-modern bg-white group cursor-pointer"
              >
                <div className="aspect-square bg-black border-2 border-black mb-4 flex items-center justify-center group-hover:bg-brand-blue group-hover:border-brand-blue transition-colors">
                  <Radio className="text-white" size={48} />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-black mb-2 group-hover:text-brand-blue transition-colors">Producto {item}</h3>
                <p className="text-base md:text-lg text-contrast-medium mb-4 leading-relaxed">Descripción del producto destacado</p>
                <Link
                  href="/contactenos"
                  className="btn-modern-secondary group inline-flex items-center text-sm"
                >
                  <span>Más información</span>
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Minimalista */}
      <section className="section-spacious bg-black text-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <h2 className="text-white mb-8">
            ¿No encuentras lo que buscas?
          </h2>
          <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            Contáctanos y te ayudaremos a encontrar la solución perfecta para tus necesidades
          </p>
          <Link
            href="/contactenos"
            className="btn-modern group inline-flex items-center bg-white text-black border-white hover:bg-brand-blue hover:text-white"
          >
            <span>Contactar asesor</span>
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </Link>
        </div>
      </section>
    </>
  )
}
