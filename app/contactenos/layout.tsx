import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contáctenos',
  description: 'Contacta con Blanco Mercado Electrónico. Estamos aquí para ayudarte con soluciones en electrónica y telecomunicaciones.',
  openGraph: {
    title: 'Contáctenos - Blanco Mercado Electrónico',
    description: 'Ponte en contacto con nosotros para conocer más sobre nuestros servicios.',
  },
}

export default function ContactenosLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

