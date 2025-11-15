import type { Metadata } from 'next'
import { Mail, Phone } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Términos y Condiciones | Blanco Mercado Electrónico',
  description: 'Términos y condiciones de servicio de Blanco Mercado Electrónico. Conoce nuestros términos de uso, políticas y condiciones para nuestros servicios de electrónica y telecomunicaciones.',
  openGraph: {
    title: 'Términos y Condiciones - Blanco Mercado Electrónico',
    description: 'Términos y condiciones de servicio de Blanco Mercado Electrónico.',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: '/terminos-condiciones',
  },
}

export default function TerminosCondiciones() {
  const currentDate = new Date().toLocaleDateString('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Términos y Condiciones - Blanco Mercado Electrónico',
    description: 'Términos y condiciones de servicio de Blanco Mercado Electrónico. Conoce nuestros términos de uso, políticas y condiciones para nuestros servicios de electrónica y telecomunicaciones.',
    url: 'https://blancomercadoelectronico.com/terminos-condiciones',
    inLanguage: 'es-CO',
    about: {
      '@type': 'Organization',
      name: 'Blanco Mercado Electrónico',
      url: 'https://blancomercadoelectronico.com',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero Section - Minimalista */}
      <section className="pt-20 sm:pt-24 pb-6 sm:pb-8 md:pb-10 lg:pb-12 bg-white border-b border-black">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 w-full">
          <div className="text-center max-w-4xl mx-auto">
            <div className="badge-modern mb-4 md:mb-5 inline-block animate-scale-in">
              <span>Información Legal</span>
            </div>
            <h1 className="mb-4 md:mb-5 text-[clamp(2rem,4.5vw,3rem)]">
              Términos y Condiciones de Servicio
            </h1>
            <p className="text-base md:text-lg text-[#2a2a2a] max-w-2xl mx-auto leading-relaxed mb-8 md:mb-10">
              Estos términos y condiciones rigen el uso de nuestros servicios y productos
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="pt-8 md:pt-12 pb-8 md:pb-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12">
          <article className="prose prose-lg max-w-none">
            <div className="mb-8 md:mb-10">
              <p className="text-base md:text-lg text-[#2a2a2a] leading-relaxed mb-6">
                Bienvenido a <strong>Blanco Mercado Electrónico</strong>. Estos términos y condiciones de servicio rigen el uso de nuestros servicios, sitios web y aplicaciones. Al acceder o utilizar nuestros servicios, usted acepta cumplir con estos términos.
              </p>
            </div>

            <section className="mb-8 md:mb-10 pb-6 md:pb-8 border-b border-black/20">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-4 md:mb-5">
                1. Aceptación de los términos
              </h2>
              <p className="text-base md:text-lg text-[#2a2a2a] leading-relaxed mb-4">
                Al acceder y utilizar los servicios de Blanco Mercado Electrónico, usted acepta estar sujeto a estos términos y condiciones. Si no está de acuerdo con alguna parte de estos términos, no debe utilizar nuestros servicios.
              </p>
            </section>

            <section className="mb-8 md:mb-10 pb-6 md:pb-8 border-b border-black/20">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-4 md:mb-5">
                2. Descripción del servicio
              </h2>
              <p className="text-base md:text-lg text-[#2a2a2a] leading-relaxed mb-4">
                Blanco Mercado Electrónico proporciona servicios de suministro de materiales electrónicos y de telecomunicaciones, instalación de tecnología, asesoría técnica, soporte técnico y servicios relacionados con electrónica y telecomunicaciones. Nos reservamos el derecho de modificar, suspender o discontinuar cualquier aspecto de nuestros servicios en cualquier momento.
              </p>
            </section>

            <section className="mb-8 md:mb-10 pb-6 md:pb-8 border-b border-black/20">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-4 md:mb-5">
                3. Uso del servicio
              </h2>
              <p className="text-base md:text-lg text-[#2a2a2a] leading-relaxed mb-4">
                Usted se compromete a utilizar nuestros servicios de manera responsable y de acuerdo con la ley. Está prohibido:
              </p>
              <ul className="space-y-3 mb-4 pl-6">
                <li className="text-base md:text-lg text-[#2a2a2a] leading-relaxed flex items-start gap-3">
                  <span className="text-brand-blue font-bold mt-1">•</span>
                  <span>Utilizar nuestros servicios para cualquier propósito ilegal o no autorizado</span>
                </li>
                <li className="text-base md:text-lg text-[#2a2a2a] leading-relaxed flex items-start gap-3">
                  <span className="text-brand-blue font-bold mt-1">•</span>
                  <span>Intentar acceder a sistemas o redes no autorizadas</span>
                </li>
                <li className="text-base md:text-lg text-[#2a2a2a] leading-relaxed flex items-start gap-3">
                  <span className="text-brand-blue font-bold mt-1">•</span>
                  <span>Interferir o interrumpir el funcionamiento de nuestros servicios</span>
                </li>
                <li className="text-base md:text-lg text-[#2a2a2a] leading-relaxed flex items-start gap-3">
                  <span className="text-brand-blue font-bold mt-1">•</span>
                  <span>Reproducir, duplicar, copiar, vender o explotar cualquier parte de nuestros servicios sin autorización</span>
                </li>
                <li className="text-base md:text-lg text-[#2a2a2a] leading-relaxed flex items-start gap-3">
                  <span className="text-brand-blue font-bold mt-1">•</span>
                  <span>Transmitir cualquier virus, código malicioso o material dañino</span>
                </li>
              </ul>
            </section>

            <section className="mb-8 md:mb-10 pb-6 md:pb-8 border-b border-black/20">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-4 md:mb-5">
                4. Cuentas de usuario
              </h2>
              <p className="text-base md:text-lg text-[#2a2a2a] leading-relaxed mb-4">
                Al crear una cuenta con nosotros, usted es responsable de:
              </p>
              <ul className="space-y-3 mb-4 pl-6">
                <li className="text-base md:text-lg text-[#2a2a2a] leading-relaxed flex items-start gap-3">
                  <span className="text-brand-blue font-bold mt-1">•</span>
                  <span>Mantener la confidencialidad de su información de cuenta y contraseña</span>
                </li>
                <li className="text-base md:text-lg text-[#2a2a2a] leading-relaxed flex items-start gap-3">
                  <span className="text-brand-blue font-bold mt-1">•</span>
                  <span>Proporcionar información precisa, actual y completa</span>
                </li>
                <li className="text-base md:text-lg text-[#2a2a2a] leading-relaxed flex items-start gap-3">
                  <span className="text-brand-blue font-bold mt-1">•</span>
                  <span>Notificarnos inmediatamente de cualquier uso no autorizado de su cuenta</span>
                </li>
                <li className="text-base md:text-lg text-[#2a2a2a] leading-relaxed flex items-start gap-3">
                  <span className="text-brand-blue font-bold mt-1">•</span>
                  <span>Aceptar toda la responsabilidad por las actividades que ocurran bajo su cuenta</span>
                </li>
              </ul>
            </section>

            <section className="mb-8 md:mb-10 pb-6 md:pb-8 border-b border-black/20">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-4 md:mb-5">
                5. Propiedad intelectual
              </h2>
              <p className="text-base md:text-lg text-[#2a2a2a] leading-relaxed mb-4">
                Todo el contenido incluido en nuestros servicios, incluyendo pero no limitado a texto, gráficos, logos, iconos, imágenes, compilaciones de datos, software y diseño, es propiedad de Blanco Mercado Electrónico o sus proveedores de contenido y está protegido por leyes de derechos de autor y propiedad intelectual.
              </p>
            </section>

            <section className="mb-8 md:mb-10 pb-6 md:pb-8 border-b border-black/20">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-4 md:mb-5">
                6. Pagos y facturación
              </h2>
              <p className="text-base md:text-lg text-[#2a2a2a] leading-relaxed mb-4">
                Para servicios que requieren pago:
              </p>
              <ul className="space-y-3 mb-4 pl-6">
                <li className="text-base md:text-lg text-[#2a2a2a] leading-relaxed flex items-start gap-3">
                  <span className="text-brand-blue font-bold mt-1">•</span>
                  <span>Los precios están sujetos a cambio sin previo aviso</span>
                </li>
                <li className="text-base md:text-lg text-[#2a2a2a] leading-relaxed flex items-start gap-3">
                  <span className="text-brand-blue font-bold mt-1">•</span>
                  <span>El pago debe realizarse según los términos acordados en el contrato de servicio</span>
                </li>
                <li className="text-base md:text-lg text-[#2a2a2a] leading-relaxed flex items-start gap-3">
                  <span className="text-brand-blue font-bold mt-1">•</span>
                  <span>Los reembolsos se manejarán según nuestra política de reembolsos</span>
                </li>
                <li className="text-base md:text-lg text-[#2a2a2a] leading-relaxed flex items-start gap-3">
                  <span className="text-brand-blue font-bold mt-1">•</span>
                  <span>Nos reservamos el derecho de suspender servicios en caso de pagos pendientes</span>
                </li>
              </ul>
            </section>

            <section className="mb-8 md:mb-10 pb-6 md:pb-8 border-b border-black/20">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-4 md:mb-5">
                7. Limitación de responsabilidad
              </h2>
              <p className="text-base md:text-lg text-[#2a2a2a] leading-relaxed mb-4">
                En la medida máxima permitida por la ley, Blanco Mercado Electrónico no será responsable de:
              </p>
              <ul className="space-y-3 mb-4 pl-6">
                <li className="text-base md:text-lg text-[#2a2a2a] leading-relaxed flex items-start gap-3">
                  <span className="text-brand-blue font-bold mt-1">•</span>
                  <span>Daños indirectos, incidentales o consecuentes</span>
                </li>
                <li className="text-base md:text-lg text-[#2a2a2a] leading-relaxed flex items-start gap-3">
                  <span className="text-brand-blue font-bold mt-1">•</span>
                  <span>Pérdida de beneficios, datos o oportunidades comerciales</span>
                </li>
                <li className="text-base md:text-lg text-[#2a2a2a] leading-relaxed flex items-start gap-3">
                  <span className="text-brand-blue font-bold mt-1">•</span>
                  <span>Interrupciones del servicio debido a causas fuera de nuestro control</span>
                </li>
                <li className="text-base md:text-lg text-[#2a2a2a] leading-relaxed flex items-start gap-3">
                  <span className="text-brand-blue font-bold mt-1">•</span>
                  <span>Decisiones tomadas basándose en la información proporcionada a través de nuestros servicios</span>
                </li>
              </ul>
            </section>

            <section className="mb-8 md:mb-10 pb-6 md:pb-8 border-b border-black/20">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-4 md:mb-5">
                8. Indemnización
              </h2>
              <p className="text-base md:text-lg text-[#2a2a2a] leading-relaxed mb-4">
                Usted acepta indemnizar, defender y mantener indemne a Blanco Mercado Electrónico, sus afiliados, directores, empleados y agentes de cualquier reclamo, demanda, pérdida, responsabilidad y gasto (incluyendo honorarios legales) que surjan de su uso de nuestros servicios o violación de estos términos.
              </p>
            </section>

            <section className="mb-8 md:mb-10 pb-6 md:pb-8 border-b border-black/20">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-4 md:mb-5">
                9. Terminación
              </h2>
              <p className="text-base md:text-lg text-[#2a2a2a] leading-relaxed mb-4">
                Nos reservamos el derecho de terminar o suspender su acceso a nuestros servicios inmediatamente, sin previo aviso, por cualquier motivo, incluyendo si usted viola estos términos y condiciones.
              </p>
            </section>

            <section className="mb-8 md:mb-10 pb-6 md:pb-8 border-b border-black/20">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-4 md:mb-5">
                10. Modificaciones de los términos
              </h2>
              <p className="text-base md:text-lg text-[#2a2a2a] leading-relaxed mb-4">
                Nos reservamos el derecho de modificar estos términos en cualquier momento. Las modificaciones entrarán en vigor inmediatamente después de su publicación. Su uso continuado de nuestros servicios después de cualquier modificación constituye su aceptación de los nuevos términos.
              </p>
            </section>

            <section className="mb-8 md:mb-10 pb-6 md:pb-8 border-b border-black/20">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-4 md:mb-5">
                11. Ley aplicable
              </h2>
              <p className="text-base md:text-lg text-[#2a2a2a] leading-relaxed mb-4">
                Estos términos se regirán e interpretarán de acuerdo con las leyes de Colombia, sin tener en cuenta sus disposiciones sobre conflictos de leyes.
              </p>
            </section>

            <section className="mb-8 md:mb-10 pb-6 md:pb-8 border-b border-black/20">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-4 md:mb-5">
                12. Contacto
              </h2>
              <p className="text-base md:text-lg text-[#2a2a2a] leading-relaxed mb-6">
                Si tiene preguntas sobre estos términos y condiciones, puede contactarnos:
              </p>
              <ul className="space-y-4 mb-6">
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-brand-blue border-2 border-brand-blue flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Mail size={18} className="text-white" />
                  </div>
                  <div>
                    <a href="mailto:carloswilliamgomez@gmail.com" className="text-base md:text-lg text-brand-blue hover:underline leading-relaxed">
                      carloswilliamgomez@gmail.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-black border-2 border-black flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Phone size={18} className="text-white" />
                  </div>
                  <div>
                    <a href="tel:+573208018487" className="text-base md:text-lg text-brand-blue hover:underline leading-relaxed">
                      +57 320 801 8487
                    </a>
                  </div>
                </li>
              </ul>
            </section>

            <div className="mt-8 md:mt-10 pt-6 md:pt-8 border-t border-black/20">
              <p className="text-sm md:text-base text-[#5a5a5a]">
                <strong className="text-black">Última actualización:</strong> {currentDate}
              </p>
            </div>
          </article>
        </div>
      </section>
    </>
  )
}

