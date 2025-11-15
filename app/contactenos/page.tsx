'use client'

import { useState } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle, 
  Send,
  CheckCircle,
  Clock,
  User,
  ArrowRight
} from 'lucide-react'

// Importar Leaflet CSS
import 'leaflet/dist/leaflet.css'

// Componente del mapa dinámico (sin SSR para evitar problemas con window)
const Map = dynamic(() => import('@/components/Map'), {
  ssr: false,
})

export default function Contactenos() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const getSubjectLabel = (subject: string) => {
    const subjects: { [key: string]: string } = {
      'consulta': 'Consulta General',
      'cotizacion': 'Solicitud de Cotización',
      'servicio': 'Información de Servicios',
      'soporte': 'Soporte Técnico',
      'otro': 'Otro',
    }
    return subjects[subject] || subject
  }

  // Número de WhatsApp
  const whatsappNumber = '573208018487'

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Estructurar el mensaje para WhatsApp (formato simple y compatible)
    const whatsappMessage = `*NUEVO MENSAJE DESDE EL PORTAL WEB*

*Nombre Completo:*
${formData.name}

*Email:*
${formData.email}

*Teléfono:*
${formData.phone}

*Asunto:*
${getSubjectLabel(formData.subject)}

*Mensaje:*
${formData.message}

─────────────────────
_Enviado desde el portal web de Blanco Mercado Electrónico_`

    // Codificar el mensaje para URL
    const encodedMessage = encodeURIComponent(whatsappMessage)
    
    // Crear URL de WhatsApp
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`
    
    // Abrir WhatsApp en una nueva ventana/pestaña
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    
    // Mostrar mensaje de éxito
    setSubmitted(true)
    
    // Limpiar el formulario después de un breve delay
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      })
      setSubmitted(false)
    }, 3000)
  }

  // URL para el botón directo de WhatsApp
  const whatsappDirectMessage = encodeURIComponent(
    `Hola, me interesa conocer más sobre los servicios de Blanco Mercado Electrónico.`
  )
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappDirectMessage}`

  return (
    <>
      {/* Hero Section - Minimalista - Optimizado para flujo continuo */}
      <section className="pt-24 pb-8 md:pt-24 md:pb-10 px-4 sm:px-6 lg:px-8 bg-white border-b border-black">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 w-full">
          <div className="text-center max-w-4xl mx-auto">
            <div className="badge-modern mb-4 md:mb-5 inline-block animate-scale-in">
              <span>Estamos aquí para ayudarte</span>
            </div>
            <h1 className="mb-4 md:mb-5 text-[clamp(2rem,4.5vw,3rem)]">
              Contáctenos
            </h1>
            <p className="text-base md:text-lg text-[#2a2a2a] max-w-2xl mx-auto leading-relaxed mb-8 md:mb-10">
              Estamos aquí para ayudarte. Ponte en contacto con nosotros
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section - Layout asimétrico - Espaciado reducido */}
      <section className="pt-8 md:pt-12 pb-8 md:pb-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-black">
            {/* Contact Info - Izquierda */}
            <div className="card-modern bg-white">
              <div className="badge-modern mb-6">
                <span>Información de Contacto</span>
              </div>
              <h2 className="mb-6">
                Información de Contacto
              </h2>
              <p className="text-lg md:text-xl text-contrast-medium mb-8 leading-relaxed">
                Nuestro equipo está listo para atenderte y resolver todas tus dudas. 
                Puedes contactarnos a través de cualquiera de estos medios:
              </p>

              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-6 border-t border-black pt-6">
                  <div className="w-12 h-12 bg-black border-2 border-black flex items-center justify-center flex-shrink-0 group-hover:bg-brand-blue group-hover:border-brand-blue transition-colors">
                    <Phone className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-black mb-2">Teléfono / WhatsApp</h3>
                    <a href="tel:+573208018487" className="text-lg md:text-xl text-contrast-medium hover:text-brand-blue transition-colors block mb-2">
                      +57 320 801 8487
                    </a>
                    <p className="text-base md:text-lg text-contrast-medium">Lun - Vie: 8:00 AM - 6:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 border-t border-black pt-6">
                  <div className="w-12 h-12 bg-brand-blue border-2 border-brand-blue flex items-center justify-center flex-shrink-0">
                    <Mail className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-black mb-2">Email</h3>
                    <a href="mailto:carloswilliamgomez@gmail.com" className="text-lg md:text-xl text-contrast-medium hover:text-brand-blue transition-colors break-all">
                      carloswilliamgomez@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-6 border-t border-black pt-6">
                  <div className="w-12 h-12 bg-brand-green border-2 border-brand-green flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-black mb-2">Dirección</h3>
                    <p className="text-lg md:text-xl text-contrast-medium">Calle 15 # 11 - 62</p>
                    <p className="text-base md:text-lg text-contrast-medium">Florencia - Caquetá</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 border-t border-black pt-6">
                  <div className="w-12 h-12 bg-black border-2 border-black flex items-center justify-center flex-shrink-0">
                    <Clock className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-black mb-2">Horario de Atención</h3>
                    <p className="text-lg md:text-xl text-contrast-medium">Lunes - Viernes: 8:00 AM - 6:00 PM</p>
                    <p className="text-base md:text-lg text-contrast-medium">Sábados: 9:00 AM - 1:00 PM</p>
                  </div>
                </div>
              </div>

              {/* WhatsApp Button */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-modern group inline-flex items-center justify-center w-full bg-[#25D366] text-white border-[#25D366] hover:bg-[#20BA5A] hover:border-[#20BA5A]"
              >
                <MessageCircle className="mr-2" size={24} />
                <span>Contactar por WhatsApp</span>
              </a>
            </div>

            {/* Contact Form - Derecha */}
            <div className="card-modern bg-white">
              <div className="badge-modern mb-6">
                <span>Envíanos un Mensaje</span>
              </div>
              <h2 className="mb-6">
                Envíanos un Mensaje
              </h2>

              {submitted && (
                <div className="mb-6 p-4 bg-black border-2 border-black flex items-center gap-4">
                  <CheckCircle className="text-white flex-shrink-0" size={24} />
                  <p className="text-white text-lg">¡Mensaje enviado exitosamente! Nos pondremos en contacto contigo pronto.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-black mb-3 uppercase tracking-wider">
                    Nombre Completo *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-black/40" size={18} />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4 bg-white border-2 border-black text-black placeholder-black/40 focus:outline-none focus:border-brand-blue transition-all text-base sm:text-lg"
                      placeholder="Tu nombre"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-black mb-3 uppercase tracking-wider">
                    Email *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-black/40" size={18} />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4 bg-white border-2 border-black text-black placeholder-black/40 focus:outline-none focus:border-brand-blue transition-all text-base sm:text-lg"
                      placeholder="tu@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-bold text-black mb-3 uppercase tracking-wider">
                    Teléfono *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-black/40" size={18} />
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4 bg-white border-2 border-black text-black placeholder-black/40 focus:outline-none focus:border-brand-blue transition-all text-base sm:text-lg"
                      placeholder="+57 320 801 8487"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-bold text-black mb-3 uppercase tracking-wider">
                    Asunto *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-3 sm:py-4 bg-white border-2 border-black text-black focus:outline-none focus:border-brand-blue transition-all text-base sm:text-lg"
                  >
                    <option value="">Selecciona un asunto</option>
                    <option value="consulta">Consulta General</option>
                    <option value="cotizacion">Solicitud de Cotización</option>
                    <option value="servicio">Información de Servicios</option>
                    <option value="soporte">Soporte Técnico</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-black mb-3 uppercase tracking-wider">
                    Mensaje *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-3 sm:py-4 bg-white border-2 border-black text-black placeholder-black/40 focus:outline-none focus:border-brand-blue transition-all resize-none text-base sm:text-lg"
                    placeholder="Cuéntanos cómo podemos ayudarte..."
                  />
                </div>

                <button
                  type="submit"
                  className="btn-modern group w-full inline-flex items-center justify-center"
                >
                  <Send size={20} />
                  <span>Enviar Mensaje</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section - Minimalista */}
      <section className="section-minimal bg-white border-t border-black">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="mb-12 pb-6 border-b border-black/20 text-center">
            <div className="badge-modern mb-4 inline-block">
              <span>Nuestra Ubicación</span>
            </div>
            <h2 className="mb-4">
              Nuestra Ubicación
            </h2>
          </div>
          <div className="aspect-video sm:aspect-[16/9] border-2 border-black overflow-hidden w-full">
            <Map />
          </div>
        </div>
      </section>
    </>
  )
}
