'use client'

import { useEffect, useRef } from 'react'
import L from 'leaflet'

// Coordenadas de Florencia, Caquetá
const FLORENCIA_COORDS: [number, number] = [1.6142, -75.6062]

export default function Map() {
  const mapRef = useRef<L.Map | null>(null)
  const mapContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return

    // Crear el mapa
    const map = L.map(mapContainerRef.current, {
      center: FLORENCIA_COORDS,
      zoom: 15,
      scrollWheelZoom: false,
    })

    // Agregar capa de tiles (usando OpenStreetMap)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map)

    // Crear un ícono personalizado
    const customIcon = L.divIcon({
      className: 'custom-marker',
      html: `
        <div style="
          width: 40px;
          height: 40px;
          background-color: #0000C4;
          border: 3px solid #ffffff;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        ">
          <div style="
            width: 20px;
            height: 20px;
            background-color: #ffffff;
            border-radius: 50%;
          "></div>
        </div>
      `,
      iconSize: [40, 40],
      iconAnchor: [20, 40],
      popupAnchor: [0, -40],
    })

    // Agregar marcador
    const marker = L.marker(FLORENCIA_COORDS, { icon: customIcon }).addTo(map)

    // Agregar popup con la información
    marker.bindPopup(`
      <div style="padding: 8px; text-align: center;">
        <strong style="font-size: 16px; color: #000;">Blanco Mercado Electrónico</strong><br/>
        <span style="font-size: 14px; color: #333;">Calle 15 # 11 - 62</span><br/>
        <span style="font-size: 14px; color: #333;">Florencia - Caquetá</span>
      </div>
    `)

    mapRef.current = map

    // Cleanup
    return () => {
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
      }
    }
  }, [])

  return (
    <div
      ref={mapContainerRef}
      style={{
        width: '100%',
        height: '100%',
        zIndex: 0,
      }}
    />
  )
}
