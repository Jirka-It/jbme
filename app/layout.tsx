import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Blanco Mercado Electrónico - Soluciones Integrales en Electrónica y Telecomunicaciones',
    template: '%s | Blanco Mercado Electrónico'
  },
  description: 'Empresa dedicada a la entrega de soluciones integrales e innovadoras en el área de electrónica y telecomunicaciones. Altos estándares de calidad y servicio.',
  keywords: ['electrónica', 'telecomunicaciones', 'soluciones tecnológicas', 'equipos electrónicos', 'servicios de telecomunicaciones', 'Colombia'],
  authors: [
    { name: 'Blanco Mercado Electrónico' },
    { name: 'Jirka IT Solutions', url: 'https://jirka.co' },
  ],
  creator: 'Jirka IT Solutions',
  publisher: 'Blanco Mercado Electrónico',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://www.bmeco.shop'),
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: 'https://www.bmeco.shop',
    title: 'Blanco Mercado Electrónico - Soluciones Integrales en Electrónica y Telecomunicaciones',
    description: 'Empresa dedicada a la entrega de soluciones integrales e innovadoras en el área de electrónica y telecomunicaciones.',
    siteName: 'Blanco Mercado Electrónico',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blanco Mercado Electrónico',
    description: 'Soluciones integrales e innovadoras en electrónica y telecomunicaciones',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Agregar códigos de verificación cuando estén disponibles
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0d2f62" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body className="antialiased">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}

