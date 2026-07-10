'use client'

import React from "react"

import { useState, useEffect, useRef } from 'react'
import { MapPin, Navigation, Search, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { Location } from '@/lib/types'

interface MapPickerProps {
  onSelectLocation: (location: Location) => void
  onClose: () => void
  type: 'pickup' | 'destination'
  initialLocation?: Location
}

export function MapPicker({ onSelectLocation, onClose, type, initialLocation }: MapPickerProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPosition, setSelectedPosition] = useState<{ lat: number; lng: number }>({
    lat: initialLocation?.lat || 48.8566,
    lng: initialLocation?.lng || 2.3522,
  })
  const [address, setAddress] = useState(initialLocation?.address || '')
  const mapRef = useRef<HTMLDivElement>(null)

  // Simulate popular locations
  const popularLocations = [
    { name: 'Centre-ville', address: 'Place de la République', lat: 48.8673, lng: 2.3631 },
    { name: 'Gare centrale', address: 'Gare du Nord', lat: 48.8809, lng: 2.3553 },
    { name: 'Zone industrielle', address: 'Zone Industrielle Nord', lat: 48.9000, lng: 2.3700 },
    { name: 'Marché central', address: 'Marché Central', lat: 48.8500, lng: 2.3400 },
    { name: 'Port de commerce', address: 'Port de Commerce', lat: 48.8300, lng: 2.3200 },
  ]

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!mapRef.current) return
    
    const rect = mapRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    
    // Convert click position to coordinates (simplified simulation)
    const lat = 48.8566 + (0.5 - y / rect.height) * 0.2
    const lng = 2.3522 + (x / rect.width - 0.5) * 0.2
    
    setSelectedPosition({ lat, lng })
    setAddress(`${lat.toFixed(4)}, ${lng.toFixed(4)}`)
  }

  const handleSelectPopularLocation = (location: typeof popularLocations[0]) => {
    setSelectedPosition({ lat: location.lat, lng: location.lng })
    setAddress(location.address)
    setSearchQuery(location.name)
  }

  const handleConfirm = () => {
    onSelectLocation({
      address: address || `${selectedPosition.lat.toFixed(4)}, ${selectedPosition.lng.toFixed(4)}`,
      lat: selectedPosition.lat,
      lng: selectedPosition.lng,
    })
    onClose()
  }

  const handleUseCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude
          const lng = position.coords.longitude
          setSelectedPosition({ lat, lng })
          setAddress(`Position actuelle: ${lat.toFixed(4)}, ${lng.toFixed(4)}`)
        },
        (error) => {
          console.log('[v0] Geolocation error:', error)
          alert('Impossible d\'obtenir votre position')
        }
      )
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="fixed inset-4 md:inset-8 z-50 bg-background rounded-lg shadow-lg overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-4 border-b flex items-center justify-between bg-card">
          <div className="flex items-center gap-3">
            {type === 'pickup' ? (
              <MapPin className="h-6 w-6 text-primary" />
            ) : (
              <Navigation className="h-6 w-6 text-accent" />
            )}
            <div>
              <h2 className="text-xl font-bold text-balance">
                {type === 'pickup' ? 'Point de collecte' : 'Point de livraison'}
              </h2>
              <p className="text-sm text-muted-foreground text-pretty">
                Cliquez sur la carte ou sélectionnez un lieu
              </p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="bg-transparent">
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Search Bar */}
        <div className="p-4 border-b bg-card">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher une adresse..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Map Area */}
          <div className="flex-1 relative">
            <div
              ref={mapRef}
              className="w-full h-full bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-900 dark:to-slate-800 cursor-crosshair relative"
              onClick={handleMapClick}
            >
              {/* Simulated map with grid */}
              <div className="absolute inset-0 opacity-20">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={`h-${i}`} className="absolute w-full h-px bg-slate-400" style={{ top: `${i * 10}%` }} />
                ))}
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={`v-${i}`} className="absolute h-full w-px bg-slate-400" style={{ left: `${i * 10}%` }} />
                ))}
              </div>

              {/* Center marker */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30">
                <MapPin className="h-8 w-8 text-muted-foreground" />
              </div>

              {/* Selected position marker */}
              <div
                className="absolute -translate-x-1/2 -translate-y-full transition-all"
                style={{
                  left: `${((selectedPosition.lng - 2.2522) / 0.2) * 100}%`,
                  top: `${(0.5 - (selectedPosition.lat - 48.8566) / 0.2) * 100}%`,
                }}
              >
                <div className="relative">
                  {type === 'pickup' ? (
                    <MapPin className="h-8 w-8 text-primary fill-primary drop-shadow-lg" />
                  ) : (
                    <Navigation className="h-8 w-8 text-accent fill-accent drop-shadow-lg" />
                  )}
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-black/20 rounded-full blur-sm" />
                </div>
              </div>

              {/* Coordinates display */}
              <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm px-3 py-2 rounded-lg border">
                <p className="text-xs text-muted-foreground">Coordonnées sélectionnées</p>
                <p className="text-sm font-mono font-medium">
                  {selectedPosition.lat.toFixed(4)}, {selectedPosition.lng.toFixed(4)}
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-80 border-l overflow-y-auto bg-card">
            <div className="p-4 space-y-4">
              <div>
                <Button
                  variant="outline"
                  className="w-full justify-start bg-transparent"
                  onClick={handleUseCurrentLocation}
                >
                  <Navigation className="h-4 w-4 mr-2" />
                  Utiliser ma position actuelle
                </Button>
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold text-sm text-balance">Lieux populaires</h3>
                <div className="space-y-2">
                  {popularLocations
                    .filter((loc) =>
                      searchQuery
                        ? loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          loc.address.toLowerCase().includes(searchQuery.toLowerCase())
                        : true
                    )
                    .map((location, index) => (
                      <Card
                        key={index}
                        className="cursor-pointer hover:bg-accent/10 transition-colors"
                        onClick={() => handleSelectPopularLocation(location)}
                      >
                        <CardContent className="p-3">
                          <div className="flex items-start gap-3">
                            <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm text-balance">{location.name}</p>
                              <p className="text-xs text-muted-foreground text-pretty">
                                {location.address}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold text-sm text-balance">Adresse sélectionnée</h3>
                <Input
                  placeholder="Entrez une adresse..."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-card flex items-center justify-between">
          <Badge variant="secondary">
            {type === 'pickup' ? 'Point de collecte' : 'Point de livraison'}
          </Badge>
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose}>
              Annuler
            </Button>
            <Button onClick={handleConfirm}>
              Confirmer
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
