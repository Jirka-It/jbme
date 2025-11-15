import type { Metadata } from 'next'
import Link from 'next/link'
import { 
  Radio, 
  Wifi, 
  Server, 
  Shield, 
  Headphones, 
  Settings, 
  Zap,
  ArrowRight,
  CheckCircle,
  TrendingUp
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Servicios',
  description: 'Servicios integrales en electrónica y telecomunicaciones: equipos, infraestructura, soporte técnico, consultoría y soluciones personalizadas.',
  openGraph: {
    title: 'Servicios - Blanco Mercado Electrónico',
    description: 'Soluciones integrales e innovadoras en electrónica y telecomunicaciones.',
  },
}

export default function Servicios() {
  const services = [
    {
      icon: Radio,
      title: 'Suministro de Materiales Electrónicos y de Telecomunicaciones',
      description: 'Proveemos equipos y componentes de última generación para todas tus necesidades tecnológicas.',
      features: [
        'Computadores y servidores',
        'Equipos de conectividad (switches, routers)',
        'Telefonía IP',
        'UPS y sistemas de respaldo',
        'Equipos de amplificación y monitores',
        'Sistemas de virtualización (Proxmox)',
        'NAS y sistemas de almacenamiento',
        'Accesos y sistemas de control',
      ],
      color: 'blue',
    },
    {
      icon: Wifi,
      title: 'Instalación de Tecnología Electrónica y de Telecomunicaciones',
      description: 'Diseño, elaboración y construcción de redes completas según normas internacionales.',
      features: [
        'Redes alámbricas, inalámbricas y fibra óptica',
        'Redes de voz, datos y video',
        'Sistemas de video vigilancia',
        'Redes eléctricas',
        'Normas ANSI, IEEE, ISO, CNT',
      ],
      color: 'green',
    },
    {
      icon: Settings,
      title: 'Asesoría de Tecnología Electrónica y de Telecomunicación',
      description: 'Consultoría especializada para optimizar tus procesos tecnológicos y maximizar la eficiencia.',
      features: [
        'Análisis de viabilidad técnica',
        'Evaluación de necesidades',
        'Soluciones técnicas personalizadas',
        'Documentación e ingeniería',
        'Consultoría estratégica',
      ],
      color: 'blue',
    },
    {
      icon: Zap,
      title: 'Soporte Técnico Correctivo y Preventivo',
      description: 'Mantenimiento completo de equipos electrónicos para garantizar su óptimo funcionamiento.',
      features: [
        'Análisis de hardware gratuito',
        'Reparación de equipos',
        'Limpieza especializada',
        'Cambio de partes y componentes',
        'Mantenimiento preventivo programado',
      ],
      color: 'green',
    },
    {
      icon: TrendingUp,
      title: 'Actualización Tecnológica',
      description: 'Modernización de sistemas y equipos para mantenerte a la vanguardia tecnológica.',
      features: [
        'Migración de sistemas',
        'Actualización de hardware',
        'Modernización de infraestructura',
        'Capacitación en nuevas tecnologías',
        'Planificación tecnológica estratégica',
      ],
      color: 'blue',
    },
    {
      icon: Headphones,
      title: 'Soporte y Servicio Técnico',
      description: 'Soporte preventa y postventa completo para garantizar el éxito de tus proyectos.',
      features: [
        'Análisis de viabilidad',
        'Identificación de necesidades',
        'Soluciones técnicas',
        'Documentación completa',
        'Ingeniería de proyectos',
        'Soporte continuo',
      ],
      color: 'green',
    },
  ]

  return (
    <>
      {/* Hero Section - Minimalista - Optimizado para flujo continuo */}
      <section className="pt-24 pb-8 md:pt-24 md:pb-10 px-4 sm:px-6 lg:px-8 bg-white border-b border-black">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 w-full">
          <div className="text-center max-w-4xl mx-auto">
            <div className="badge-modern mb-4 md:mb-5 inline-block animate-scale-in">
              <span>Nuestros Servicios</span>
            </div>
            <h1 className="mb-4 md:mb-5 text-[clamp(2rem,4.5vw,3rem)]">
              Nuestros Servicios
            </h1>
            <p className="text-base md:text-lg text-[#2a2a2a] max-w-2xl mx-auto leading-relaxed mb-8 md:mb-10">
              Soluciones integrales e innovadoras en electrónica y telecomunicaciones
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid - Minimalista - Espaciado reducido */}
      <section className="pt-8 md:pt-12 pb-8 md:pb-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-black">
            {services.map((service, index) => (
              <div
                key={index}
                className="card-modern bg-white group cursor-pointer"
              >
                <div className={`w-16 h-16 mb-4 border-2 ${
                  service.color === 'blue' 
                    ? 'bg-brand-blue border-brand-blue' 
                    : 'bg-brand-green border-brand-green'
                } flex items-center justify-center`}>
                  <service.icon className="text-white" size={32} />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-black mb-4">{service.title}</h2>
                <p className="text-lg md:text-xl text-contrast-medium mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-4">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-4">
                      <div className="w-6 h-6 bg-black border-2 border-black flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-brand-blue group-hover:border-brand-blue transition-colors">
                        <CheckCircle className="text-white" size={16} />
                      </div>
                      <span className="text-base md:text-lg text-contrast-medium leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section - Minimalista */}
      <section className="section-minimal bg-white border-t border-black">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="mb-12 pb-6 border-b border-black/20">
            <div className="badge-modern mb-4">
              <span>Nuestro Proceso</span>
            </div>
            <h2 className="mb-4 max-w-3xl">
              Cómo trabajamos para garantizar el éxito de tu proyecto
            </h2>
            <p className="text-lg md:text-xl text-contrast-medium max-w-2xl leading-relaxed">
              Metodología probada y eficiente
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-px bg-black">
            {[
              {
                step: '01',
                title: 'Consulta',
                description: 'Analizamos tus necesidades y requerimientos específicos',
                color: 'blue',
              },
              {
                step: '02',
                title: 'Propuesta',
                description: 'Desarrollamos una solución personalizada para tu proyecto',
                color: 'green',
              },
              {
                step: '03',
                title: 'Implementación',
                description: 'Ejecutamos el proyecto con altos estándares de calidad',
                color: 'blue',
              },
              {
                step: '04',
                title: 'Soporte',
                description: 'Acompañamiento continuo y mantenimiento post-venta',
                color: 'green',
              },
            ].map((item, index) => (
              <div key={index} className="card-modern bg-white text-center group cursor-pointer">
                  <div className={`w-20 h-20 mx-auto mb-4 border-2 ${
                  item.color === 'blue' 
                    ? 'bg-brand-blue border-brand-blue' 
                    : 'bg-brand-green border-brand-green'
                } flex items-center justify-center`}>
                  <span className="text-white font-black text-2xl">{item.step}</span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-black mb-4">{item.title}</h3>
                <p className="text-base md:text-lg text-contrast-medium leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Minimalista */}
      <section className="section-spacious bg-black text-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <h2 className="text-white mb-8">
            ¿Necesitas una solución personalizada?
          </h2>
          <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            Contáctanos y descubre cómo podemos ayudarte a alcanzar tus objetivos tecnológicos
          </p>
          <Link
            href="/contactenos"
            className="btn-modern group inline-flex items-center bg-white text-black border-white hover:bg-brand-blue hover:text-white"
          >
            <span>Solicitar cotización</span>
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </Link>
        </div>
      </section>
    </>
  )
}
