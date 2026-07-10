'use client'

import { useState, useEffect, useCallback } from 'react'
import { MapPin, Navigation, Search, X, Locate } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { useLanguage } from '@/lib/language-context'
import type { Location } from '@/lib/types'
import dynamic from 'next/dynamic'

// Charger la carte dynamiquement (no SSR)
const MapWithClick = dynamic(() => import('./map-click-picker'), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-muted animate-pulse flex items-center justify-center">
      <div className="text-center space-y-2">
        <MapPin className="h-8 w-8 mx-auto text-muted-foreground animate-bounce" />
        <p className="text-sm text-muted-foreground">Chargement de la carte...</p>
      </div>
    </div>
  ),
})

interface MapPickerProps {
  onLocationSelect: (location: Location) => void
  onClose: () => void
  initialLocation?: Location
}

// Lieux populaires a Casablanca avec vraies coordonnees GPS
const POPULAR_LOCATIONS = [
  { name: 'Place Mohammed V', address: 'Place Mohammed V, Casablanca', lat: 33.5928, lng: -7.6192 },
  { name: 'Maarif', address: 'Boulevard Zerktouni, Maarif, Casablanca', lat: 33.5724, lng: -7.6326 },
  { name: 'Ain Diab', address: 'Corniche Ain Diab, Casablanca', lat: 33.5731, lng: -7.6479 },
  { name: 'Derb Sultan', address: 'Derb Sultan, Casablanca', lat: 33.5883, lng: -7.6111 },
  { name: 'Sidi Maarouf', address: 'Sidi Maarouf, Casablanca', lat: 33.5138, lng: -7.6565 },
  { name: 'Hay Hassani', address: 'Hay Hassani, Casablanca', lat: 33.5616, lng: -7.6616 },
  { name: 'Casa Port', address: 'Port de Casablanca', lat: 33.6027, lng: -7.6208 },
  { name: 'Ain Sebaa', address: 'Ain Sebaa, Casablanca', lat: 33.6100, lng: -7.5500 },
  { name: 'Ben M\'Sick', address: 'Ben M\'Sick, Casablanca', lat: 33.5637, lng: -7.5788 },
  { name: 'Anfa', address: 'Quartier Anfa, Casablanca', lat: 33.5850, lng: -7.6400 },
]

export function MapPicker({ onLocationSelect, onClose, initialLocation }: MapPickerProps) {
  const { t } = useLanguage()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedLocation, setSelectedLocation] = useState<{ lat: number; lng: number }>({
    lat: initialLocation?.lat || 33.5731,
    lng: initialLocation?.lng || -7.5898,
  })
  const [address, setAddress] = useState(initialLocation?.address || '')
  const [tab, setTab] = useState<'map' | 'list'>('map')

  // Obtenir la position GPS actuelle
  const handleGetCurrentLocation = useCallback(() => {
    if (!navigator.geolocation) return
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude
        const lng = pos.coords.longitude
        setSelectedLocation({ lat, lng })
        setAddress(`Ma position actuelle`)
      },
      () => {
        alert('Impossible d\'acceder a votre position. Verifiez les autorisations.')
      },
      { enableHighAccuracy: true, timeout: 8000 }
    )
  }, [])

  const handleMapClick = useCallback((lat: number, lng: number) => {
    setSelectedLocation({ lat, lng })
    // Reverse geocoding simplifie - on utilise l'adresse la plus proche
    const closest = POPULAR_LOCATIONS.reduce((prev, curr) => {
      const prevDist = Math.abs(prev.lat - lat) + Math.abs(prev.lng - lng)
      const currDist = Math.abs(curr.lat - lat) + Math.abs(curr.lng - lng)
      return currDist < prevDist ? curr : prev
    })
    setAddress(`Pres de ${closest.name}, Casablanca (${lat.toFixed(4)}, ${lng.toFixed(4)})`)
  }, [])

  const handleSelectPopular = (loc: typeof POPULAR_LOCATIONS[0]) => {
    setSelectedLocation({ lat: loc.lat, lng: loc.lng })
    setAddress(loc.address)
    setTab('map')
  }

  const handleConfirm = () => {
    if (!address.trim()) {
      alert('Veuillez selectionner une adresse ou cliquer sur la carte')
      return
    }
    onLocationSelect({
      address,
      lat: selectedLocation.lat,
      lng: selectedLocation.lng,
    })
    onClose()
  }

  const filteredLocations = searchQuery
    ? POPULAR_LOCATIONS.filter(l =>
        l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        l.address.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : POPULAR_LOCATIONS

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-background w-full sm:max-w-2xl sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[92vh] sm:h-[88vh] border">

        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b bg-card shrink-0">
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            <div>
              <p className="font-bold text-sm">Choisir une adresse</p>
              <p className="text-xs text-muted-foreground">Cliquez sur la carte ou cherchez un lieu</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8 bg-transparent">
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex border-b shrink-0">
          <button
            onClick={() => setTab('map')}
            className={`flex-1 py-2.5 text-sm font-medium transition-colors ${
              tab === 'map' ? 'border-b-2 border-primary text-primary' : 'text-muted-foreground'
            }`}
          >
            Carte interactive
          </button>
          <button
            onClick={() => setTab('list')}
            className={`flex-1 py-2.5 text-sm font-medium transition-colors ${
              tab === 'list' ? 'border-b-2 border-primary text-primary' : 'text-muted-foreground'
            }`}
          >
            Lieux populaires
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden flex flex-col min-h-0">
          {tab === 'map' ? (
            <>
              {/* Bouton GPS */}
              <div className="px-3 pt-3 shrink-0">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full bg-transparent justify-start gap-2 h-10"
                  onClick={handleGetCurrentLocation}
                >
                  <Locate className="h-4 w-4 text-primary" />
                  Utiliser ma position GPS actuelle
                </Button>
              </div>

              {/* Carte Leaflet cliquable */}
              <div className="flex-1 mx-3 my-3 rounded-xl overflow-hidden border-2 border-primary/20 min-h-0">
                <MapWithClick
                  center={selectedLocation}
                  markerPosition={selectedLocation}
                  onMapClick={handleMapClick}
                />
              </div>

              <p className="text-xs text-muted-foreground text-center shrink-0 pb-1">
                Cliquez n'importe ou sur la carte pour selectionner un point
              </p>
            </>
          ) : (
            <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2 min-h-0">
              <div className="relative mb-3">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Rechercher a Casablanca..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 h-9"
                />
              </div>
              {filteredLocations.map((loc, i) => (
                <button
                  key={i}
                  onClick={() => handleSelectPopular(loc)}
                  className={`w-full flex items-start gap-3 p-3 rounded-xl text-left border transition-all hover:bg-primary/5 ${
                    address === loc.address ? 'border-primary bg-primary/5' : 'border-border'
                  }`}
                >
                  <div className="p-1.5 bg-primary/10 rounded-lg shrink-0 mt-0.5">
                    <MapPin className="h-3.5 w-3.5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-sm">{loc.name}</p>
                    <p className="text-xs text-muted-foreground">{loc.address}</p>
                  </div>
                  {address === loc.address && (
                    <Badge variant="default" className="ml-auto shrink-0 text-xs">Selectionne</Badge>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Footer - adresse selectionnee + confirmation */}
        <div className="border-t bg-card px-4 py-3 shrink-0 space-y-3">
          {address ? (
            <div className="flex items-start gap-2 p-2.5 bg-primary/5 rounded-lg border border-primary/20">
              <MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Adresse selectionnee</p>
                <p className="text-sm font-medium truncate">{address}</p>
              </div>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground text-center">
              Aucune adresse selectionnee - cliquez sur la carte ou choisissez un lieu
            </p>
          )}
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1 bg-transparent" onClick={onClose}>
              Annuler
            </Button>
            <Button className="flex-1" onClick={handleConfirm} disabled={!address.trim()}>
              <MapPin className="h-4 w-4 mr-1.5" />
              Confirmer
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
