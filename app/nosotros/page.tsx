import type { Metadata } from 'next'
import Link from 'next/link'
import { Target, Award, Heart, Users, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Nosotros',
  description: 'Conoce más sobre Blanco Mercado Electrónico, nuestra misión, visión y valores. Empresa comprometida con la excelencia en electrónica y telecomunicaciones.',
  openGraph: {
    title: 'Nosotros - Blanco Mercado Electrónico',
    description: 'Empresa dedicada a soluciones integrales en electrónica y telecomunicaciones con compromiso socioeconómico.',
  },
}

export default function Nosotros() {
  return (
    <>
      {/* Hero Section - Minimalista - Optimizado para flujo continuo */}
      <section className="pt-24 pb-8 md:pt-24 md:pb-10 px-4 sm:px-6 lg:px-8 bg-white border-b border-black">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 w-full">
          <div className="text-center max-w-4xl mx-auto">
            <div className="badge-modern mb-4 md:mb-5 inline-block animate-scale-in">
              <span>Nuestra Empresa</span>
            </div>
            <h1 className="mb-4 md:mb-5 text-[clamp(2rem,4.5vw,3rem)]">
              Sobre Nosotros
            </h1>
            <p className="text-base md:text-lg text-[#2a2a2a] max-w-2xl mx-auto leading-relaxed mb-8 md:mb-10">
              Conoce nuestra historia, valores y compromiso con la excelencia
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision - Layout asimétrico - Espaciado reducido */}
      <section className="pt-8 md:pt-12 pb-8 md:pb-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-black mb-12">
            <div className="card-modern bg-white">
              <div className="w-16 h-16 bg-black border-2 border-black flex items-center justify-center mb-4">
                <Target className="text-white" size={32} />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-4">Nuestra Misión</h2>
              <p className="text-lg md:text-xl text-contrast-medium leading-relaxed">
                B.M.E. es una empresa líder en el mercado, que busca ser un modelo empresarial para la implementación 
                de tecnología de punta en el área de electrónica y telecomunicaciones, a través de la oferta de soluciones 
                integras y rentables que se ajusta a las necesidades de nuestros clientes, proveedores y colaboradores, 
                enmarcadas en la aplicación de altos estándares de calidad y competitividad, ayudados de un Talento Humano 
                idóneo quienes poseen una alta formación profesional soportada en las excelentes relaciones humanas, 
                comprometidos con el desarrollo socioeconómico y tecnológico del sur del país.
              </p>
            </div>

            <div className="card-modern bg-white">
              <div className="w-16 h-16 bg-brand-blue border-2 border-brand-blue flex items-center justify-center mb-4">
                <Award className="text-white" size={32} />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-4">Nuestra Visión</h2>
              <p className="text-lg md:text-xl text-contrast-medium leading-relaxed">
                B.M.E. se mantendrá como la empresa líder en el mercado en la implementación de tecnología de punta 
                en el área de electrónica y de telecomunicación, ajustándose a las exigencias tecnológicas que diariamente 
                imponen un reto para la excelencia de la empresa y consolidará una cultura social, gubernamental y comercial 
                de permanente actualización tecnológica en busca de la competitividad, la eficiencia y eficacia de los sistemas, 
                construyendo relaciones basadas en la ética, la responsabilidad y la confianza; demostrando siempre el compromiso 
                social en torno al mejoramiento de la calidad de vida de la región.
              </p>
            </div>
          </div>

          {/* Values Section */}
          <div className="mb-12 pb-6 border-b border-black/20">
            <div className="badge-modern mb-4">
              <span>Nuestros Valores</span>
            </div>
            <h2 className="mb-4 max-w-3xl">
              Los principios que guían cada una de nuestras acciones
            </h2>
            <p className="text-lg md:text-xl text-contrast-medium max-w-2xl leading-relaxed">
              Valores fundamentales que definen nuestra identidad
            </p>
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-black">
            {[
              {
                icon: Award,
                title: 'Excelencia',
                description: 'Buscamos la excelencia en cada proyecto y servicio que ofrecemos',
                color: 'blue',
              },
              {
                icon: Heart,
                title: 'Responsabilidad Social',
                description: 'Comprometidos con el desarrollo socioeconómico del sur del país',
                color: 'green',
              },
              {
                icon: Award,
                title: 'Calidad',
                description: 'Altos estándares de calidad en todos nuestros productos y servicios',
                color: 'blue',
              },
              {
                icon: Users,
                title: 'Talento Humano',
                description: 'El Talento Humano es el capital más valioso de nuestra empresa',
                color: 'green',
              },
            ].map((value, index) => (
              <div
                key={index}
                className="card-modern bg-white text-center group cursor-pointer"
              >
                <div className={`w-16 h-16 mx-auto mb-4 border-2 ${
                  value.color === 'blue' 
                    ? 'bg-brand-blue border-brand-blue' 
                    : 'bg-brand-green border-brand-green'
                } flex items-center justify-center`}>
                  <value.icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-black mb-4">{value.title}</h3>
                <p className="text-base md:text-lg text-contrast-medium leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Company - Layout asimétrico */}
      <section className="section-minimal bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            {/* Estadísticas izquierda */}
            <div className="lg:sticky lg:top-32">
              <div className="space-y-12">
                {[
                  { number: '25+', label: 'Años de Experiencia' },
                  { number: '500+', label: 'Clientes Satisfechos' },
                  { number: '1000+', label: 'Proyectos Completados' },
                ].map((stat, index) => (
                  <div key={index} className="border-t border-black pt-6">
                    <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-black mb-2 leading-none">
                      {stat.number}
                    </div>
                    <div className="text-lg sm:text-xl md:text-xl lg:text-2xl text-contrast-medium uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contenido derecha */}
            <div className="lg:pt-8">
              <div className="badge-modern mb-6">
                <span>Nuestra Historia</span>
              </div>
              <h2 className="mb-6">
                Nuestra Historia
              </h2>
              <div className="space-y-4 mb-8">
                <p className="text-lg md:text-xl text-contrast-medium leading-relaxed">
                  Somos una empresa dedicada a la entrega de soluciones integrales e innovadoras en el área de electrónica 
                  y telecomunicaciones, que desarrolla su negocio basado en altos estándares de calidad y servicio, 
                  apoyado del Talento Humano comprometido y tecnología adecuada, por medio de una gestión empresarial 
                  eficiente y con un gran compromiso socioeconómico.
                </p>
                <p className="text-lg md:text-xl text-contrast-medium leading-relaxed">
                  B.M.E. acredita 25 años de experiencia trabajando con entidades públicas y privadas, consolidándose 
                  como líder regional en electrónica y telecomunicaciones.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Commitment Section - Minimalista */}
      <section className="section-minimal bg-white border-t border-black">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="mb-12 pb-6 border-b border-black/20">
            <div className="badge-modern mb-4">
              <span>Objetivos</span>
            </div>
            <h2 className="mb-4 max-w-3xl">
              Nuestros Objetivos
            </h2>
            <p className="text-lg md:text-xl text-contrast-medium max-w-2xl leading-relaxed mb-6">
              "Ofertar un portafolio de servicios integro, rentable y con tecnología de punta, para la implementación 
              de cualquier tipo de montaje de redes eléctricas y de telecomunicaciones"
            </p>
            <ul className="space-y-3 text-lg md:text-xl text-contrast-medium">
              <li className="flex items-start gap-3">
                <span className="text-brand-blue font-bold">•</span>
                <span>Ofrecer productos y servicios de óptima calidad</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand-blue font-bold">•</span>
                <span>Innovar en el mercado regional</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand-blue font-bold">•</span>
                <span>Trabajar en un ambiente amigable y honesto</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand-blue font-bold">•</span>
                <span>Ser reconocidos a nivel regional como líderes</span>
              </li>
            </ul>
          </div>

          <div className="mb-12 pb-6 border-b border-black/20">
            <div className="badge-modern mb-4">
              <span>Compromiso</span>
            </div>
            <h2 className="mb-4 max-w-3xl">
              Compromiso Socioeconómico
            </h2>
            <p className="text-lg md:text-xl text-contrast-medium max-w-2xl leading-relaxed">
              Para B.M.E. lo más importante son nuestros clientes y por eso como valor agregado, se brinda la más sincera 
              asesoría en materia electrónica y de telecomunicaciones, con servicios integrales, que están a la vanguardia 
              de la tecnología.
            </p>
          </div>

          {/* Lista de compromisos - Grid minimalista */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-black">
            {[
              'Generación de empleo de calidad',
              'Capacitación y desarrollo profesional',
              'Apoyo a comunidades locales',
              'Prácticas empresariales responsables',
              'Inversión en tecnología e innovación',
              'Colaboración con instituciones educativas',
            ].map((item, index) => (
              <div key={index} className="card-modern bg-white group cursor-pointer">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-black border-2 border-black flex items-center justify-center flex-shrink-0 group-hover:bg-brand-blue group-hover:border-brand-blue transition-colors">
                    <CheckCircle className="text-white" size={20} />
                  </div>
                  <span className="text-lg md:text-xl font-medium text-black group-hover:text-brand-blue transition-colors leading-relaxed">
                    {item}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
