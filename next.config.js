/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  trailingSlash: false,
  images: {
    unoptimized: true,
  },
  // Asegurar que no haya rutas dinámicas que requieran SSR
  // El sitemap y metadata se generarán en build time
}

module.exports = nextConfig

