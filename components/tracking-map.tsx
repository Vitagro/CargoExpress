'use client'

import { useEffect, useState, useRef } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Navigation, MapPin, Truck, Clock, Ruler } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'
import type { Delivery } from '@/lib/types'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

// Icone point de collecte
const PICKUP_ICON = new L.DivIcon({
  html: `<div style="background:#3b82f6;border-radius:50% 50% 50% 0;transform:rotate(-45deg);width:28px;height:28px;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.3);border:2px solid white;"><div style="transform:rotate(45deg);color:white;font-size:12px;">P</div></div>`,
  className: '',
  iconSize: [28, 28],
  iconAnchor: [14, 28],
})

// Icone destination
const DEST_ICON = new L.DivIcon({
  html: `<div style="background:#22c55e;border-radius:50% 50% 50% 0;transform:rotate(-45deg);width:28px;height:28px;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.3);border:2px solid white;"><div style="transform:rotate(45deg);color:white;font-size:12px;">D</div></div>`,
  className: '',
  iconSize: [28, 28],
  iconAnchor: [14, 28],
})

// Icone camionnette animee
function makeTruckIcon(heading: number) {
  return new L.DivIcon({
    html: `
      <div style="transform:rotate(${heading}deg);transition:transform 0.5s;">
        <div style="background:#ef4444;border-radius:50%;width:40px;height:40px;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 12px rgba(0,0,0,0.4);border:3px solid white;">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
            <rect x="1" y="3" width="15" height="13" rx="2"/>
            <path d="M16 8h4l3 3v5h-2"/>
            <circle cx="5.5" cy="18.5" r="2.5"/>
            <circle cx="18.5" cy="18.5" r="2.5"/>
          </svg>
        </div>
      </div>
    `,
    className: '',
    iconSize: [40, 40],
    iconAnchor: [20, 20],
  })
}

function RecenterMap({ center }: { center: [number, number] }) {
  const map = useMap()
  const prev = useRef(center)
  useEffect(() => {
    if (prev.current[0] !== center[0] || prev.current[1] !== center[1]) {
      map.panTo(center, { animate: true, duration: 1.5 })
      prev.current = center
    }
  }, [center, map])
  return null
}

interface TrackingMapProps {
  delivery: Delivery
  driverLocation?: { lat: number; lng: number }
}

export function TrackingMap({ delivery, driverLocation }: TrackingMapProps) {
  const { t } = useLanguage()

  // Position initiale du livreur = sa position GPS ou le point de collecte
  const initialPos = driverLocation?.lat
    ? driverLocation
    : { lat: delivery.pickup.lat, lng: delivery.pickup.lng }

  const [truckPos, setTruckPos] = useState(initialPos)
  const [heading, setHeading] = useState(0)
  const [progress, setProgress] = useState(0) // 0-100%
  const stepRef = useRef(0)

  // Simulation de mouvement GPS toutes les 2 secondes
  useEffect(() => {
    if (delivery.status !== 'in-progress' && delivery.status !== 'accepted') return

    const from = delivery.pickup
    const to = delivery.destination
    const STEPS = 60 // 60 etapes = ~2 minutes de simulation

    const interval = setInterval(() => {
      stepRef.current = Math.min(stepRef.current + 1, STEPS)
      const ratio = stepRef.current / STEPS

      const newLat = from.lat + (to.lat - from.lat) * ratio
      const newLng = from.lng + (to.lng - from.lng) * ratio

      // Calculer l'orientation (heading) pour la camionnette
      const dLat = to.lat - from.lat
      const dLng = to.lng - from.lng
      const angle = Math.atan2(dLng, dLat) * (180 / Math.PI)

      setTruckPos({ lat: newLat, lng: newLng })
      setHeading(angle)
      setProgress(Math.round(ratio * 100))

      if (stepRef.current >= STEPS) clearInterval(interval)
    }, 2000)

    return () => clearInterval(interval)
  }, [delivery.status, delivery.pickup, delivery.destination])

  const mapCenter: [number, number] = [truckPos.lat, truckPos.lng]

  const routePath: [number, number][] = [
    [delivery.pickup.lat, delivery.pickup.lng],
    [delivery.destination.lat, delivery.destination.lng],
  ]

  const traveledPath: [number, number][] = [
    [delivery.pickup.lat, delivery.pickup.lng],
    [truckPos.lat, truckPos.lng],
  ]

  const remainingTime = Math.max(0, Math.round(delivery.duration * (1 - progress / 100)))

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-base">
            <Navigation className="h-5 w-5 text-primary" />
            Suivi GPS en temps reel
          </CardTitle>
          <Badge variant={delivery.status === 'in-progress' ? 'default' : 'secondary'}>
            {delivery.status === 'in-progress' ? 'En route' : 'En attente'}
          </Badge>
        </div>
        <CardDescription>
          {delivery.status === 'accepted' && 'Le livreur se dirige vers votre point de collecte'}
          {delivery.status === 'in-progress' && `Progression : ${progress}% — arrive dans ~${remainingTime} min`}
        </CardDescription>
      </CardHeader>

      <CardContent className="p-0">
        {/* Barre de progression */}
        {delivery.status === 'in-progress' && (
          <div className="px-4 py-2 border-b bg-muted/30">
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
              <span>Collecte</span>
              <span className="font-medium text-foreground">{progress}%</span>
              <span>Destination</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-1000"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Carte Leaflet */}
        <div style={{ height: '380px', width: '100%' }}>
          <MapContainer
            center={mapCenter}
            zoom={14}
            style={{ height: '100%', width: '100%' }}
            scrollWheelZoom={true}
            zoomControl={true}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <RecenterMap center={mapCenter} />

            {/* Trajet complet (gris) */}
            <Polyline
              positions={routePath}
              pathOptions={{ color: '#94a3b8', weight: 4, opacity: 0.4, dashArray: '8,6' }}
            />

            {/* Trajet parcouru (bleu) */}
            <Polyline
              positions={traveledPath}
              pathOptions={{ color: '#3b82f6', weight: 5, opacity: 0.9 }}
            />

            {/* Point de collecte */}
            <Marker position={[delivery.pickup.lat, delivery.pickup.lng]} icon={PICKUP_ICON}>
              <Popup>
                <div className="p-2">
                  <p className="font-bold text-sm">Point de collecte</p>
                  <p className="text-xs text-gray-500">{delivery.pickup.address}</p>
                </div>
              </Popup>
            </Marker>

            {/* Destination */}
            <Marker position={[delivery.destination.lat, delivery.destination.lng]} icon={DEST_ICON}>
              <Popup>
                <div className="p-2">
                  <p className="font-bold text-sm">Destination</p>
                  <p className="text-xs text-gray-500">{delivery.destination.address}</p>
                </div>
              </Popup>
            </Marker>

            {/* Camionnette GPS */}
            <Marker position={[truckPos.lat, truckPos.lng]} icon={makeTruckIcon(heading)}>
              <Popup>
                <div className="p-2">
                  <p className="font-bold text-sm">Votre livreur</p>
                  <p className="text-xs text-gray-500">Position actuelle</p>
                  <p className="text-xs font-medium text-blue-600 mt-1">{progress}% du trajet</p>
                </div>
              </Popup>
            </Marker>
          </MapContainer>
        </div>

        {/* Infos + boutons navigation */}
        <div className="p-4 space-y-3 border-t">
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-2 bg-muted rounded-lg">
              <Ruler className="h-4 w-4 mx-auto text-muted-foreground mb-1" />
              <p className="text-sm font-bold">{delivery.distance} km</p>
              <p className="text-xs text-muted-foreground">{t('client.distance')}</p>
            </div>
            <div className="text-center p-2 bg-muted rounded-lg">
              <Clock className="h-4 w-4 mx-auto text-muted-foreground mb-1" />
              <p className="text-sm font-bold">{remainingTime} min</p>
              <p className="text-xs text-muted-foreground">Restant</p>
            </div>
            <div className="text-center p-2 bg-muted rounded-lg">
              <Truck className="h-4 w-4 mx-auto text-muted-foreground mb-1" />
              <p className="text-sm font-bold">{delivery.price || delivery.calculatedPrice} DH</p>
              <p className="text-xs text-muted-foreground">{t('client.price')}</p>
            </div>
          </div>

          {/* Ouvrir dans Google Maps / Waze */}
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              className="bg-transparent gap-2"
              onClick={() => {
                const url = `https://www.google.com/maps/dir/?api=1&origin=${delivery.pickup.lat},${delivery.pickup.lng}&destination=${delivery.destination.lat},${delivery.destination.lng}&travelmode=driving`
                window.open(url, '_blank')
              }}
            >
              <MapPin className="h-3.5 w-3.5 text-green-600" />
              Google Maps
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="bg-transparent gap-2"
              onClick={() => {
                const url = `https://waze.com/ul?ll=${delivery.destination.lat},${delivery.destination.lng}&navigate=yes`
                window.open(url, '_blank')
              }}
            >
              <Navigation className="h-3.5 w-3.5 text-blue-600" />
              Waze
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
