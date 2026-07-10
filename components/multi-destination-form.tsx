'use client'

import { useState } from 'react'
import { Plus, Trash2, MapPin, Phone, User, ChevronDown, ChevronUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import type { Destination } from '@/lib/types'
import { useLanguage } from '@/lib/language-context'

interface MultiDestinationFormProps {
  destinations: Destination[]
  onDestinationsChange: (destinations: Destination[]) => void
  onMapPickerRequest: (index: number) => void
}

export function MultiDestinationForm({
  destinations,
  onDestinationsChange,
  onMapPickerRequest,
}: MultiDestinationFormProps) {
  const { t } = useLanguage()
  const [expandedIndex, setExpandedIndex] = useState<number>(0)

  const addDestination = () => {
    const newDestination: Destination = {
      location: { address: '', lat: 0, lng: 0 },
      recipientName: '',
      recipientPhone: '',
      notes: '',
    }
    const updated = [...destinations, newDestination]
    onDestinationsChange(updated)
    setExpandedIndex(updated.length - 1)
  }

  const removeDestination = (index: number) => {
    if (destinations.length <= 1) return
    const updated = destinations.filter((_, i) => i !== index)
    onDestinationsChange(updated)
    setExpandedIndex(Math.min(expandedIndex, updated.length - 1))
  }

  const updateField = (index: number, field: keyof Destination, value: string) => {
    const updated = destinations.map((dest, i) => {
      if (i !== index) return dest
      if (field === 'location') {
        return { ...dest, location: { ...dest.location, address: value } }
      }
      return { ...dest, [field]: value }
    })
    onDestinationsChange(updated)
  }

  const isValid = (dest: Destination) =>
    dest.location.address.trim() && dest.recipientName.trim() && dest.recipientPhone.trim()

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Label className="flex items-center gap-2 text-sm font-semibold">
          <MapPin className="h-4 w-4 text-primary" />
          Points de livraison
          <Badge variant="secondary" className="text-xs">
            {destinations.length} {destinations.length > 1 ? 'destinations' : 'destination'}
          </Badge>
        </Label>
      </div>

      <div className="space-y-2">
        {destinations.map((dest, index) => {
          const expanded = expandedIndex === index
          const valid = isValid(dest)

          return (
            <Card
              key={index}
              className={`border-2 transition-colors ${valid ? 'border-green-300 bg-green-50/20' : 'border-border'}`}
            >
              {/* Ligne de titre cliquable */}
              <div
                className="flex items-center gap-3 px-3 py-2.5 cursor-pointer select-none"
                onClick={() => setExpandedIndex(expanded ? -1 : index)}
              >
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                  style={{ background: `hsl(${(index * 70 + 200) % 360}, 65%, 45%)` }}
                >
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">
                    {dest.location.address || `Destination ${index + 1}`}
                  </p>
                  {dest.recipientName && (
                    <p className="text-xs text-muted-foreground">{dest.recipientName} · {dest.recipientPhone}</p>
                  )}
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {valid && <Badge className="text-xs h-5 px-1.5">OK</Badge>}
                  {destinations.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 text-destructive bg-transparent"
                      onClick={(e) => { e.stopPropagation(); removeDestination(index) }}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  )}
                  {expanded
                    ? <ChevronUp className="h-4 w-4 text-muted-foreground" />
                    : <ChevronDown className="h-4 w-4 text-muted-foreground" />
                  }
                </div>
              </div>

              {/* Champs expanded */}
              {expanded && (
                <CardContent className="px-3 pb-3 pt-0 border-t space-y-3">
                  {/* Adresse + bouton carte */}
                  <div className="space-y-1 pt-3">
                    <Label className="text-xs">Adresse *</Label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <MapPin className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                        <Input
                          placeholder="Adresse de livraison..."
                          value={dest.location.address}
                          onChange={(e) => updateField(index, 'location', e.target.value)}
                          className="pl-8 h-9 text-sm"
                        />
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="bg-transparent h-9 px-3 gap-1.5 shrink-0"
                        onClick={() => onMapPickerRequest(index)}
                      >
                        <MapPin className="h-3.5 w-3.5" />
                        Carte
                      </Button>
                    </div>
                    {dest.location.lat !== 0 && (
                      <p className="text-xs text-muted-foreground font-mono">
                        GPS: {dest.location.lat.toFixed(4)}, {dest.location.lng.toFixed(4)}
                      </p>
                    )}
                  </div>

                  {/* Nom + Tel destinataire */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <Label className="text-xs">{t('client.recipientName')} *</Label>
                      <div className="relative">
                        <User className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                        <Input
                          placeholder="Nom complet"
                          value={dest.recipientName}
                          onChange={(e) => updateField(index, 'recipientName', e.target.value)}
                          className="pl-8 h-9 text-sm"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs">{t('client.recipientPhone')} *</Label>
                      <div className="relative">
                        <Phone className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                        <Input
                          type="tel"
                          placeholder="+212 6..."
                          value={dest.recipientPhone}
                          onChange={(e) => updateField(index, 'recipientPhone', e.target.value)}
                          className="pl-8 h-9 text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="space-y-1">
                    <Label className="text-xs text-muted-foreground">Notes (optionnel)</Label>
                    <Input
                      placeholder="Instructions speciales..."
                      value={dest.notes || ''}
                      onChange={(e) => updateField(index, 'notes', e.target.value)}
                      className="h-9 text-sm"
                    />
                  </div>
                </CardContent>
              )}
            </Card>
          )
        })}
      </div>

      {/* Ajouter destination */}
      <Button
        type="button"
        variant="outline"
        className="w-full bg-transparent border-dashed gap-2"
        onClick={addDestination}
      >
        <Plus className="h-4 w-4" />
        {t('client.addDestination')}
        <Badge variant="secondary" className="text-xs ml-auto">+20 DH</Badge>
      </Button>

      {destinations.length > 1 && (
        <p className="text-xs text-muted-foreground text-center">
          Supplement destinations : +{(destinations.length - 1) * 20} DH
        </p>
      )}
    </div>
  )
}
