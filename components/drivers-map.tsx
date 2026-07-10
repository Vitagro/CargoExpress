'use client'

import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Truck, Star, MapPin } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'
import type { Driver, Location } from '@/lib/types'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

// Positions GPS autour de Casablanca pour les livreurs sans position
const CASABLANCA_POSITIONS = [
  { lat: 33.5928, lng: -7.6192 },
  { lat: 33.5724, lng: -7.6326 },
  { lat: 33.5883, lng: -7.6111 },
  { lat: 33.5731, lng: -7.6479 },
  { lat: 33.6100, lng: -7.5500 },
  { lat: 33.5616, lng: -7.6616 },
]

function makeDriverIcon(vehicleType: string) {
  const color = vehicleType === 'triporteur' ? '#f59e0b' : '#3b82f6'
  const emoji = vehicleType === 'triporteur' ? '🛺' : '🚐'
  return new L.DivIcon({
    html: `
      <div style="
        background:${color};
        color:white;
        border-radius:50%;
        width:36px;height:36px;
        display:flex;align-items:center;justify-content:center;
        font-size:18px;
        box-shadow:0 2px 8px rgba(0,0,0,0.3);
        border:2px solid white;
      ">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
          <rect x="1" y="3" width="15" height="13" rx="2"/>
          <path d="M16 8h4l3 3v5h-2"/>
          <circle cx="5.5" cy="18.5" r="2.5"/>
          <circle cx="18.5" cy="18.5" r="2.5"/>
        </svg>
      </div>
    `,
    className: '',
    iconSize: [36, 36],
    iconAnchor: [18, 18],
  })
}

function makePickupIcon() {
  return new L.DivIcon({
    html: `
      <div style="
        background:#ef4444;
        color:white;
        border-radius:50% 50% 50% 0;
        transform:rotate(-45deg);
        width:32px;height:32px;
        display:flex;align-items:center;justify-content:center;
        box-shadow:0 2px 8px rgba(0,0,0,0.3);
        border:2px solid white;
      ">
        <div style="transform:rotate(45deg);font-size:14px;">📦</div>
      </div>
    `,
    className: '',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
  })
}

interface DriversMapProps {
  drivers: Driver[]
  pickupLocation: Location
}

export function DriversMap({ drivers, pickupLocation }: DriversMapProps) {
  const { t } = useLanguage()

  // Assurer que tous les livreurs ont une position GPS
  const driversWithPosition = drivers.map((driver, index) => ({
    ...driver,
    currentLocation: driver.currentLocation?.lat
      ? driver.currentLocation
      : CASABLANCA_POSITIONS[index % CASABLANCA_POSITIONS.length],
  }))

  // Centre de la carte = point de collecte si valide, sinon Casablanca
  const mapCenter: [number, number] =
    pickupLocation.lat !== 0 && pickupLocation.lng !== 0
      ? [pickupLocation.lat, pickupLocation.lng]
      : [33.5731, -7.5898]

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <Truck className="h-5 w-5 text-primary" />
          {t('client.searchingDriver')}
        </CardTitle>
        <CardDescription>
          {driversWithPosition.length} {t('client.driversNearby')} — cliquez sur un livreur pour voir ses details
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <div style={{ height: '420px', width: '100%' }} className="relative">
          <MapContainer
            center={mapCenter}
            zoom={13}
            style={{ height: '100%', width: '100%' }}
            scrollWheelZoom={true}
            zoomControl={true}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {/* Point de collecte */}
            {pickupLocation.lat !== 0 && (
              <Marker
                position={[pickupLocation.lat, pickupLocation.lng]}
                icon={makePickupIcon()}
              >
                <Popup>
                  <div className="p-2 min-w-[150px]">
                    <p className="font-bold text-sm flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-red-500" />
                      {t('client.pickupPoint')}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">{pickupLocation.address}</p>
                  </div>
                </Popup>
              </Marker>
            )}

            {/* Rayon de 3km autour du point de collecte */}
            {pickupLocation.lat !== 0 && (
              <Circle
                center={[pickupLocation.lat, pickupLocation.lng]}
                radius={3000}
                pathOptions={{ color: '#3b82f6', fillColor: '#3b82f6', fillOpacity: 0.06, weight: 1.5, dashArray: '6,4' }}
              />
            )}

            {/* Livreurs disponibles */}
            {driversWithPosition.map((driver) => (
              <Marker
                key={driver.id}
                position={[driver.currentLocation!.lat, driver.currentLocation!.lng]}
                icon={makeDriverIcon(driver.vehicleType)}
              >
                <Popup>
                  <div className="p-2 min-w-[200px]">
                    <div className="flex items-center gap-2 mb-2">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                        style={{ background: driver.vehicleType === 'triporteur' ? '#f59e0b' : '#3b82f6' }}
                      >
                        {driver.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <p className="font-bold text-sm">{driver.name}</p>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs">{driver.rating.toFixed(1)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-1 text-xs border-t pt-2">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-500">Vehicule</span>
                        <span className="font-medium capitalize">{driver.vehicleType}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-500">Max poids</span>
                        <span className="font-medium">{driver.maxWeight} kg</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-500">Tel</span>
                        <span className="font-medium">{driver.phone}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-500">Livraisons</span>
                        <span className="font-medium">{driver.totalDeliveries}</span>
                      </div>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {/* Legende */}
        <div className="flex items-center gap-4 px-4 py-2 border-t bg-muted/30 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-amber-400" />
            Triporteur (min 70 DH)
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-blue-500" />
            Honda (min 150 DH)
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            Votre collecte
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
