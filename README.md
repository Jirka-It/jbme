# Blanco Mercado Electrónico - Portal Web

Portal web moderno para Blanco Mercado Electrónico, empresa dedicada a soluciones integrales en electrónica y telecomunicaciones.

## Características

- ✅ Diseño moderno con tendencias 2025
- ✅ Optimizado para SEO y posicionamiento web
- ✅ Excelente experiencia de usuario (UX/UI)
- ✅ Responsive design (mobile-first)
- ✅ Integración con WhatsApp
- ✅ Páginas: Home, Nosotros, Servicios, Catálogo, Contáctenos

## Tecnologías

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Lucide React (iconos)

## Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Construir para producción
npm run build

# Iniciar en producción
npm start
```

## Configuración

### WhatsApp
El número de WhatsApp configurado en `app/contactenos/page.tsx`:
```typescript
const whatsappNumber = '573208018487'
```

### Información de Contacto
Información de contacto actualizada en:
- `components/Footer.tsx`
- `app/contactenos/page.tsx`

**Datos de contacto:**
- Teléfono/WhatsApp: +57 320 801 8487
- Email: carloswilliamgomez@gmail.com
- Dirección: Calle 15 # 11 - 62 Florencia - Caquetá

### SEO
Configura el dominio en:
- `app/layout.tsx` (metadataBase)
- `app/sitemap.ts` (baseUrl)

## Estructura del Proyecto

```
├── app/
│   ├── layout.tsx          # Layout principal con metadata SEO
│   ├── page.tsx            # Página Home
│   ├── nosotros/           # Página Nosotros
│   ├── servicios/          # Página Servicios
│   ├── catalogo/           # Página Catálogo
│   ├── contactenos/        # Página Contáctenos
│   ├── globals.css         # Estilos globales
│   └── sitemap.ts          # Sitemap para SEO
├── components/
│   ├── Navbar.tsx          # Navegación principal
│   └── Footer.tsx          # Pie de página
└── public/                 # Archivos estáticos
```

## Colores de Marca

Paleta de colores del logo aplicada en todo el portal:

- **Blanco** (predominante): `#FFFFFF`
- **Verde**: `#006A45`
- **Azul**: `#0000C4`
- **Rojo**: `#FE0000`
- **Negro**: `#000000`

## Licencia

Todos los derechos reservados - Blanco Mercado Electrónico

