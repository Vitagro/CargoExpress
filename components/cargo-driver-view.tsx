'use client'

import { useState, useEffect } from 'react'
import { MapPin, Navigation, DollarSign, Clock, Star, Check, X, Package, User as UserIcon, Weight, Truck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { useAuth } from '@/lib/auth-context'
import { getPendingDeliveries, updateDelivery, getDeliveriesByDriver, getAllUsers, updateUser } from '@/lib/storage'
import type { Delivery, User as UserType, VehicleType } from '@/lib/types'
import { useToast } from '@/hooks/use-toast'

export function CargoDriverView() {
  const { user } = useAuth()
  const { toast } = useToast()
  const [isAvailable, setIsAvailable] = useState(false)
  const [pendingDeliveries, setPendingDeliveries] = useState<Delivery[]>([])
  const [activeDelivery, setActiveDelivery] = useState<Delivery | null>(null)
  const [myDeliveries, setMyDeliveries] = useState<Delivery[]>([])
  const [earnings, setEarnings] = useState(0)

  useEffect(() => {
    if (user) {
      loadData()
      const interval = setInterval(loadData, 3000)
      return () => clearInterval(interval)
    }
  }, [user])

  const loadData = () => {
    if (!user) return

    const pending = getPendingDeliveries()
    setPendingDeliveries(pending)

    const myDeliveriesList = getDeliveriesByDriver(user.id)
    setMyDeliveries(myDeliveriesList)

    const active = myDeliveriesList.find(d => d.status === 'accepted' || d.status === 'in-progress')
    setActiveDelivery(active || null)

    const totalEarnings = myDeliveriesList
      .filter(d => d.status === 'completed')
      .reduce((sum, d) => sum + (d.price || 0), 0)
    setEarnings(totalEarnings)
  }

  const handleToggleAvailability = (checked: boolean) => {
    setIsAvailable(checked)
    if (user) {
      updateUser(user.id, { role: checked ? 'driver' : 'both' })
      toast({
        title: checked ? 'Vous êtes maintenant disponible' : 'Vous êtes maintenant indisponible',
        description: checked ? 'Vous recevrez des demandes de livraison' : 'Vous ne recevrez plus de demandes',
      })
    }
  }

  const handleAcceptDelivery = (delivery: Delivery) => {
    if (!user) return

    updateDelivery(delivery.id, {
      status: 'accepted',
      driverId: user.id,
      price: delivery.proposedPrice || Math.floor(delivery.distance * 2 + 5),
      acceptedAt: new Date().toISOString(),
    })

    setActiveDelivery(delivery)
    toast({
      title: 'Livraison acceptée',
      description: 'Le client a été notifié',
    })
  }

  const handleRejectDelivery = (delivery: Delivery) => {
    toast({
      title: 'Livraison refusée',
      description: 'La livraison a été refusée',
    })
  }

  const handleStartDelivery = () => {
    if (activeDelivery) {
      updateDelivery(activeDelivery.id, { status: 'in-progress' })
      toast({
        title: 'Livraison démarrée',
        description: 'Bonne route!',
      })
    }
  }

  const handleCompleteDelivery = () => {
    if (activeDelivery) {
      updateDelivery(activeDelivery.id, {
        status: 'completed',
        completedAt: new Date().toISOString(),
        rating: 5,
      })

      if (user) {
        updateUser(user.id, {
          totalDeliveries: user.totalDeliveries + 1,
        })
      }

      setActiveDelivery(null)
      toast({
        title: 'Livraison terminée',
        description: 'Paiement reçu!',
      })
    }
  }

  const getClient = (clientId: string): UserType | undefined => {
    const users = getAllUsers()
    return users.find(u => u.id === clientId)
  }

  const getVehicleLabel = (type: VehicleType): string => {
    return type === 'triporteur' ? 'Triporteur' : 'Honda (Mini camionnette)'
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-balance">Mode Livreur</CardTitle>
              <CardDescription className="text-pretty">Gérez vos livraisons et vos gains</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Label htmlFor="availability" className="text-sm">
                {isAvailable ? 'Disponible' : 'Indisponible'}
              </Label>
              <Switch
                id="availability"
                checked={isAvailable}
                onCheckedChange={handleToggleAvailability}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-muted rounded-lg">
              <p className="text-2xl font-bold text-balance">{myDeliveries.filter(d => d.status === 'completed').length}</p>
              <p className="text-sm text-muted-foreground text-pretty">Livraisons</p>
            </div>
            <div className="text-center p-4 bg-muted rounded-lg">
              <p className="text-2xl font-bold text-balance">{user?.rating.toFixed(1) || '5.0'}</p>
              <p className="text-sm text-muted-foreground text-pretty">Note</p>
            </div>
            <div className="text-center p-4 bg-muted rounded-lg">
              <p className="text-2xl font-bold text-balance">{earnings}€</p>
              <p className="text-sm text-muted-foreground text-pretty">Gains</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {activeDelivery && (
        <Card>
          <CardHeader>
            <CardTitle className="text-balance">Livraison active</CardTitle>
            <CardDescription className="text-pretty">
              <Badge variant={activeDelivery.status === 'accepted' ? 'default' : 'secondary'}>
                {activeDelivery.status === 'accepted' ? 'Acceptée' : 'En cours'}
              </Badge>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {(() => {
              const client = getClient(activeDelivery.clientId)
              return client ? (
                <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                  <Avatar className="h-16 w-16">
                    <AvatarFallback className="text-lg bg-accent text-accent-foreground">
                      {client.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg text-balance">{client.name}</h3>
                    <p className="text-sm text-muted-foreground text-pretty">{client.phone}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{client.rating.toFixed(1)}</span>
                    </div>
                  </div>
                </div>
              ) : null
            })()}

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="bg-muted text-foreground rounded-full p-2 mt-0.5">
                  <Package className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-muted-foreground">Marchandise</p>
                  <p className="font-medium text-pretty">{activeDelivery.cargoType}</p>
                  {activeDelivery.cargoWeight && (
                    <p className="text-sm text-muted-foreground">{activeDelivery.cargoWeight} kg</p>
                  )}
                  {activeDelivery.cargoDescription && (
                    <p className="text-sm text-muted-foreground text-pretty">{activeDelivery.cargoDescription}</p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-primary text-primary-foreground rounded-full p-2 mt-0.5">
                  <MapPin className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-muted-foreground">Point de collecte</p>
                  <p className="font-medium text-pretty">{activeDelivery.pickup.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-accent text-accent-foreground rounded-full p-2 mt-0.5">
                  <Navigation className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-muted-foreground">Point de livraison</p>
                  <p className="font-medium text-pretty">{activeDelivery.destination.address}</p>
                  {activeDelivery.recipientName && (
                    <p className="text-sm text-muted-foreground">
                      Destinataire: {activeDelivery.recipientName}
                      {activeDelivery.recipientPhone && ` - ${activeDelivery.recipientPhone}`}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t">
              <div className="text-center">
                <p className="text-2xl font-bold text-balance">{activeDelivery.distance} km</p>
                <p className="text-sm text-muted-foreground text-pretty">Distance</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-balance">{activeDelivery.duration} min</p>
                <p className="text-sm text-muted-foreground text-pretty">Durée</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-balance">{activeDelivery.price}€</p>
                <p className="text-sm text-muted-foreground text-pretty">Prix</p>
              </div>
            </div>

            {activeDelivery.status === 'accepted' && (
              <Button className="w-full" size="lg" onClick={handleStartDelivery}>
                Démarrer la livraison
              </Button>
            )}

            {activeDelivery.status === 'in-progress' && (
              <Button className="w-full" size="lg" onClick={handleCompleteDelivery}>
                Terminer la livraison
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {isAvailable && !activeDelivery && pendingDeliveries.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-balance">Nouvelles demandes</CardTitle>
            <CardDescription className="text-pretty">{pendingDeliveries.length} livraisons disponibles</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {pendingDeliveries.map((delivery) => {
              const client = getClient(delivery.clientId)
              return (
                <Card key={delivery.id} className="overflow-hidden">
                  <CardContent className="p-4 space-y-4">
                    {client && (
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback className="bg-accent text-accent-foreground">
                            {client.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-balance">{client.name}</p>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm">{client.rating.toFixed(1)}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="space-y-2">
                      <div className="flex items-start gap-2">
                        <Package className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-pretty">{delivery.cargoType}</p>
                          {delivery.cargoWeight && (
                            <p className="text-xs text-muted-foreground">{delivery.cargoWeight} kg</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                        <p className="text-sm text-pretty">{delivery.pickup.address}</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <Navigation className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                        <p className="text-sm text-pretty">{delivery.destination.address}</p>
                      </div>
                      {delivery.vehiclePreference && (
                        <div className="flex items-start gap-2">
                          <Truck className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                          <p className="text-sm text-muted-foreground text-pretty">
                            Véhicule souhaité: {getVehicleLabel(delivery.vehiclePreference)}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{delivery.distance} km</span>
                      <span className="text-muted-foreground">{delivery.duration} min</span>
                      <span className="font-semibold text-lg text-balance">
                        {delivery.proposedPrice || Math.floor(delivery.distance * 2 + 5)}€
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        className="flex-1 bg-transparent"
                        variant="outline"
                        onClick={() => handleRejectDelivery(delivery)}
                      >
                        <X className="h-4 w-4 mr-2" />
                        Refuser
                      </Button>
                      <Button
                        className="flex-1"
                        onClick={() => handleAcceptDelivery(delivery)}
                      >
                        <Check className="h-4 w-4 mr-2" />
                        Accepter
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </CardContent>
        </Card>
      )}

      {isAvailable && !activeDelivery && pendingDeliveries.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
              <Clock className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="font-semibold text-lg mb-2 text-balance">En attente de livraisons</h3>
            <p className="text-sm text-muted-foreground text-pretty">
              Vous recevrez une notification dès qu'un client demandera une livraison
            </p>
          </CardContent>
        </Card>
      )}

      {!isAvailable && (
        <Card>
          <CardContent className="py-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
              <UserIcon className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="font-semibold text-lg mb-2 text-balance">Mode hors ligne</h3>
            <p className="text-sm text-muted-foreground text-pretty">
              Activez le mode disponible pour recevoir des demandes de livraison
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
