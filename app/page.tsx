import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Zap, Shield, Users, TrendingUp, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Blanco Mercado Electrónico - Soluciones en Electrónica y Telecomunicaciones',
  description: 'Blanco Mercado Electrónico: 25 años de experiencia en soluciones integrales de electrónica y telecomunicaciones. Suministro de equipos, instalación, asesoría técnica y soporte. Ubicados en Florencia, Caquetá. Calidad y servicio garantizados.',
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: 'https://blancomercadoelectronico.com',
    siteName: 'Blanco Mercado Electrónico',
    title: 'Blanco Mercado Electrónico - Soluciones en Electrónica y Telecomunicaciones',
    description: 'Empresa líder con 25 años de experiencia en electrónica y telecomunicaciones. Ofrecemos suministro de equipos, instalación de redes, asesoría técnica y soporte especializado en Florencia, Caquetá y toda la región sur de Colombia.',
    images: [
      {
        url: 'https://blancomercadoelectronico.com/hemo.webp',
        width: 1200,
        height: 630,
        alt: 'Blanco Mercado Electrónico - Soluciones en Electrónica y Telecomunicaciones',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blanco Mercado Electrónico - Soluciones en Electrónica y Telecomunicaciones',
    description: 'Empresa líder con 25 años de experiencia en electrónica y telecomunicaciones. Suministro, instalación, asesoría y soporte técnico.',
    images: ['https://blancomercadoelectronico.com/hemo.webp'],
  },
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function Home() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Blanco Mercado Electrónico',
    url: 'https://blancomercadoelectronico.com',
    logo: 'https://blancomercadoelectronico.com/logo.png',
    description: 'Empresa dedicada a la entrega de soluciones integrales e innovadoras en el área de electrónica y telecomunicaciones con 25 años de experiencia.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Calle 15 # 11 - 62',
      addressLocality: 'Florencia',
      addressRegion: 'Caquetá',
      addressCountry: 'CO',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+57-320-801-8487',
      contactType: 'Customer Service',
      email: 'carloswilliamgomez@gmail.com',
      availableLanguage: 'Spanish',
      areaServed: 'CO',
    },
    sameAs: [],
    foundingDate: '1999',
    numberOfEmployees: {
      '@type': 'QuantitativeValue',
      value: '25',
    },
  }

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Blanco Mercado Electrónico',
    image: 'https://blancomercadoelectronico.com/hemo.webp',
    '@id': 'https://blancomercadoelectronico.com',
    url: 'https://blancomercadoelectronico.com',
    telephone: '+57-320-801-8487',
    email: 'carloswilliamgomez@gmail.com',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Calle 15 # 11 - 62',
      addressLocality: 'Florencia',
      addressRegion: 'Caquetá',
      postalCode: '180001',
      addressCountry: 'CO',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 1.6147,
      longitude: -75.6033,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
      ],
      opens: '08:00',
      closes: '18:00',
    },
    areaServed: {
      '@type': 'GeoCircle',
      geoMidpoint: {
        '@type': 'GeoCoordinates',
        latitude: 1.6147,
        longitude: -75.6033,
      },
      geoRadius: {
        '@type': 'Distance',
        name: 'Región sur de Colombia',
      },
    },
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Blanco Mercado Electrónico',
    url: 'https://blancomercadoelectronico.com',
    description: 'Empresa dedicada a soluciones integrales en electrónica y telecomunicaciones con 25 años de experiencia.',
    inLanguage: 'es-CO',
    publisher: {
      '@type': 'Organization',
      name: 'Blanco Mercado Electrónico',
    },
    creator: {
      '@type': 'Organization',
      name: 'Jirka IT Solutions',
      url: 'https://jirka.co',
      description: 'Casa de desarrollo de software especializada en soluciones IT, innovación digital y consultoría tecnológica con enfoque humano.',
    },
    copyrightHolder: {
      '@type': 'Organization',
      name: 'Blanco Mercado Electrónico',
    },
    copyrightYear: new Date().getFullYear(),
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://blancomercadoelectronico.com/catalogo?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  }

  const developerSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Jirka IT Solutions',
    url: 'https://jirka.co',
    logo: 'https://jirka.co/logo.png',
    description: 'Casa de desarrollo de software especializada en soluciones IT, innovación digital y consultoría tecnológica con enfoque humano.',
    sameAs: [
      'https://jirka.co',
    ],
    knowsAbout: [
      'Desarrollo de Software',
      'Soluciones IT',
      'Innovación Digital',
      'Consultoría Tecnológica',
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(developerSchema) }}
      />
      {/* Hero Section - Nueva propuesta minimalista - Optimizado para responsive */}
      <section className="pt-20 sm:pt-24 pb-6 sm:pb-8 md:pb-10 lg:pb-12 bg-white border-b border-black">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 items-center">
            {/* Contenido izquierdo - Optimizado para caber en viewport */}
            <div className="lg:pr-8">
              <div className="badge-modern mb-4 md:mb-5 animate-scale-in">
                <span>Soluciones Tecnológicas</span>
              </div>
              <h1 className="mb-4 md:mb-5 text-[clamp(2rem,4.5vw,3rem)] leading-[1.1] tracking-tight">
                Soluciones Integrales en
                <span className="block mt-1 md:mt-1.5 text-[clamp(1.75rem,4vw,2.5rem)] text-brand-blue leading-[1.1] tracking-tight">Electrónica y Telecomunicaciones</span>
              </h1>
              {/* Cita destacada - Más compacta */}
              <div className="mb-5 md:mb-6 max-w-xl">
                <p className="text-base md:text-lg text-brand-blue font-semibold leading-snug italic">
                  "Con BME, los recursos tecnológicos están a tu alcance"
                </p>
              </div>
              {/* Descripción - Texto más compacto */}
              <p className="text-sm md:text-base text-[#2a2a2a] mb-6 md:mb-8 max-w-xl leading-relaxed">
                Somos una empresa dedicada a la entrega de soluciones integrales e innovadoras en el área de electrónica y telecomunicaciones, 
                desarrollando nuestro negocio basado en altos estándares de calidad y servicio, apoyado del talento humano comprometido y tecnología adecuada.
              </p>
              {/* Botones - Optimizado para mobile */}
              <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
                <Link href="/servicios" className="btn-modern group w-full sm:w-auto flex-shrink-0 justify-center sm:justify-start" aria-label="Ver nuestros servicios">
                  <span>Nuestros Servicios</span>
                  <ArrowRight className="group-hover:translate-x-1 transition-transform flex-shrink-0" size={18} aria-hidden="true" />
                </Link>
                <Link href="/contactenos" className="btn-modern-secondary group w-full sm:w-auto flex-shrink-0 justify-center sm:justify-start" aria-label="Contactar con nosotros">
                  <span>Contáctanos</span>
                  <ArrowRight className="group-hover:translate-x-1 transition-transform flex-shrink-0" size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Imagen derecha - Mejorado posicionamiento */}
            <div className="relative lg:pl-8">
              <div className="relative aspect-square border-t-[0.125em] border-black overflow-hidden group transition-all duration-500 hover:border-brand-blue">
                {/* Overlay de gradiente sutil - Refinado */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/5 z-10 pointer-events-none"></div>
                {/* Línea superior animada - Mejor z-index */}
                <div className="absolute top-0 left-0 w-0 h-[0.125em] bg-gradient-to-r from-brand-blue to-brand-green z-30 transition-all duration-500 group-hover:w-full"></div>
                <Image
                  src="/hemo.webp"
                  alt="Soluciones Integrales en Electrónica y Telecomunicaciones - Blanco Mercado Electrónico"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  quality={90}
                />
              </div>
              {/* Número decorativo grande - Mejor posicionamiento responsive */}
              <div className="hidden lg:block absolute -bottom-6 -right-6 xl:-bottom-8 xl:-right-8 text-[180px] xl:text-[200px] font-black text-brand-blue/5 leading-none select-none pointer-events-none">
                25
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Layout horizontal minimalista */}
      <section className="section-minimal bg-white px-0">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
          {/* Header */}
          <div className="mb-12 pb-6 border-b border-black/20">
            <div className="badge-modern mb-4">
              <span>Nuestros Valores</span>
            </div>
            <h2 className="mb-4 max-w-3xl">
              ¿Por qué elegirnos?
            </h2>
            <p className="text-lg md:text-xl text-contrast-medium max-w-2xl leading-relaxed">
              Comprometidos con la excelencia y la innovación en cada proyecto
            </p>
          </div>

          {/* Grid de características - Layout asimétrico */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Zap,
                title: 'Innovación',
                description: 'Soluciones tecnológicas de vanguardia adaptadas a tus necesidades',
                color: 'blue',
              },
              {
                icon: Shield,
                title: 'Calidad',
                description: 'Altos estándares de calidad en todos nuestros productos y servicios',
                color: 'green',
              },
              {
                icon: Users,
                title: 'Talento Humano',
                description: 'Equipo comprometido y altamente capacitado para tu proyecto',
                color: 'blue',
              },
              {
                icon: TrendingUp,
                title: 'Gestión Eficiente',
                description: 'Procesos optimizados para entregar resultados excepcionales',
                color: 'green',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="card-modern bg-white group cursor-pointer"
              >
                <div className="mb-4">
                  <div className={`w-16 h-16 mb-4 flex items-center justify-center border border-black ${
                    feature.color === 'blue' ? 'bg-brand-blue' : 'bg-brand-green'
                  }`}>
                    <feature.icon className="text-white" size={32} />
                  </div>
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-4 text-black">
                  {feature.title}
                </h3>
                <p className="text-base md:text-lg text-contrast-medium leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section - Layout asimétrico */}
      <section className="section-minimal bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Número grande izquierda */}
            <div className="lg:sticky lg:top-32">
              <div className="text-[120px] sm:text-[160px] md:text-[220px] lg:text-[280px] xl:text-[300px] font-black text-brand-blue/10 leading-none select-none mb-4 sm:mb-6">
                25+
              </div>
              <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-2 sm:mb-4">Años</div>
              <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-contrast-medium">de experiencia</div>
            </div>

            {/* Contenido derecha */}
            <div className="lg:pt-16">
              <div className="badge-modern mb-6">
                <span>Sobre Nosotros</span>
              </div>
              <h2 className="mb-6">
                Compromiso Socioeconómico
              </h2>
              <div className="space-y-4 mb-8">
                <p className="text-lg md:text-xl text-contrast-medium leading-relaxed">
                  Para B.M.E. lo más importante son nuestros clientes y por eso como valor agregado, se brinda la más sincera asesoría 
                  en materia electrónica y de telecomunicaciones, con servicios integrales, que están a la vanguardia de la tecnología.
                </p>
                <p className="text-lg md:text-xl text-contrast-medium leading-relaxed">
                  Por medio de una gestión empresarial eficiente y con un gran compromiso socioeconómico, trabajamos día a día 
                  para superar las expectativas de nuestros clientes y contribuir al desarrollo tecnológico del sur del país.
                </p>
              </div>
              <Link
                href="/nosotros"
                className="btn-modern-secondary group inline-flex items-center"
              >
                <span>Conoce más</span>
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - Lista vertical minimalista */}
      <section className="section-minimal bg-white border-t border-black">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="mb-12 pb-6 border-b border-black/20">
            <div className="badge-modern mb-4">
              <span>Nuestros Servicios</span>
            </div>
            <h2 className="mb-4 max-w-3xl">
              Nuestro Portafolio de Servicios
            </h2>
            <p className="text-lg md:text-xl text-contrast-medium max-w-2xl leading-relaxed">
              Especialidades que nos distinguen en el mercado
            </p>
          </div>

          {/* Lista de servicios - Estilo minimalista vertical */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-black">
            {[
              { name: 'Suministro de Materiales Electrónicos y de Telecomunicaciones', icon: '⚡' },
              { name: 'Instalación de Tecnología Electrónica y de Telecomunicaciones', icon: '🔌' },
              { name: 'Asesoría de Tecnología Electrónica y de Telecomunicación', icon: '💡' },
              { name: 'Soporte Técnico Correctivo y Preventivo', icon: '🛠️' },
              { name: 'Actualización Tecnológica', icon: '🚀' },
            ].map((service, index) => (
              <div
                key={index}
                className="card-modern bg-white group cursor-pointer"
              >
                <div className="flex items-start gap-6">
                  <div className="text-4xl">{service.icon}</div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-black mb-2 group-hover:text-brand-blue transition-colors">
                      {service.name}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link
              href="/servicios"
              className="btn-modern group inline-flex items-center"
            >
              <span>Ver todos los servicios</span>
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section - Minimalista y poderoso */}
      <section className="section-spacious bg-black text-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <h2 className="text-white mb-8">
            ¿Listo para comenzar tu proyecto?
          </h2>
          <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            Contáctanos hoy y descubre cómo podemos ayudarte a alcanzar tus objetivos tecnológicos
          </p>
          <Link
            href="/contactenos"
            className="btn-modern group inline-flex items-center bg-white text-black border-white hover:bg-brand-blue hover:text-white"
          >
            <span>Contáctanos ahora</span>
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={24} />
          </Link>
        </div>
      </section>
    </>
  )
}
