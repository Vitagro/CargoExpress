'use client'

import { useState, useEffect } from 'react'
import { MapPin, Navigation, DollarSign, Clock, Star, Check, X, User, Package, Scale, Truck as TruckIcon, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { useAuth } from '@/lib/auth-context'
import { useLanguage } from '@/lib/language-context'
import { getPendingDeliveries, updateDelivery, getDeliveriesByDriver, getAllUsers, updateDriver, getAllDrivers } from '@/lib/storage'
import type { Delivery, User as UserType, Driver as DriverType, VehicleType } from '@/lib/types'
import { useToast } from '@/hooks/use-toast'
import { CommunicationButtons } from '@/components/communication-buttons'

export function DriverView() {
  const { user } = useAuth()
  const { t } = useLanguage()
  const { toast } = useToast()
  const [isAvailable, setIsAvailable] = useState(false)
  const [pendingDeliveries, setPendingDeliveries] = useState<Delivery[]>([])
  const [activeDelivery, setActiveDelivery] = useState<Delivery | null>(null)
  const [myDeliveries, setMyDeliveries] = useState<Delivery[]>([])
  const [earnings, setEarnings] = useState(0)
  const [driverInfo, setDriverInfo] = useState<DriverType | null>(null)
  const [client, setClient] = useState<UserType | undefined>(undefined)

  useEffect(() => {
    if (user) {
      // Load driver info
      const drivers = getAllDrivers()
      const driver = drivers.find(d => d.id === user.id)
      if (driver) {
        setDriverInfo(driver)
        setIsAvailable(driver.isAvailable)
      }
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
      updateDriver(user.id, { isAvailable: checked })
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
      price: delivery.proposedPrice || Math.floor(delivery.distance * 3 + 15),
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
        updateDriver(user.id, {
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
    const client = users.find(u => u.id === clientId)
    setClient(client)
    return client
  }

  const getVehicleLabel = (type: VehicleType): string => {
    return type === 'triporteur' ? 'Triporteur' : 'Honda (Mini-camionnette)'
  }

  const getVehicleIcon = (type: VehicleType) => {
    return type === 'triporteur' ? Package : TruckIcon
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-balance">{t('driver.dashboard')}</CardTitle>
              <CardDescription className="text-pretty">Gérez vos livraisons et vos gains</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Label htmlFor="availability" className="text-sm">
                {isAvailable ? t('driver.available') : t('driver.unavailable')}
              </Label>
              <Switch
                id="availability"
                checked={isAvailable}
                onCheckedChange={handleToggleAvailability}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {driverInfo && (
            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-3 mb-3">
                {(() => {
                  const VehicleIcon = getVehicleIcon(driverInfo.vehicleType)
                  return <VehicleIcon className="h-6 w-6 text-primary" />
                })()}
                <div>
                  <p className="font-semibold text-balance">{getVehicleLabel(driverInfo.vehicleType)}</p>
                  <p className="text-sm text-muted-foreground">{driverInfo.vehiclePlate} - {driverInfo.vehicleColor}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <p className="text-muted-foreground">Capacité max</p>
                  <p className="font-medium">{driverInfo.maxWeight} kg</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Volume max</p>
                  <p className="font-medium">{driverInfo.maxVolume} m³</p>
                </div>
              </div>
            </div>
          )}
          
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-muted rounded-lg">
              <p className="text-2xl font-bold text-balance">{myDeliveries.filter(d => d.status === 'completed').length}</p>
              <p className="text-sm text-muted-foreground text-pretty">{t('driver.todayDeliveries')}</p>
            </div>
            <div className="text-center p-4 bg-muted rounded-lg">
              <p className="text-2xl font-bold text-balance">{user?.rating.toFixed(1) || '5.0'}</p>
              <p className="text-sm text-muted-foreground text-pretty">{t('driver.rating')}</p>
            </div>
            <div className="text-center p-4 bg-muted rounded-lg">
              <p className="text-2xl font-bold text-balance">{earnings} {t('currency')}</p>
              <p className="text-sm text-muted-foreground text-pretty">{t('driver.todayEarnings')}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {activeDelivery && (
        <Card>
          <CardHeader>
            <CardTitle className="text-balance">{t('driver.activeDelivery')}</CardTitle>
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
                      <span className="text-sm text-muted-foreground">
                        ({client.totalDeliveries} envois)
                      </span>
                    </div>
                  </div>
                  <Button variant="outline" size="icon">
                    <Phone className="h-4 w-4" />
                  </Button>
                </div>
              ) : null
            })()}

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="bg-primary text-primary-foreground rounded-full p-2 mt-0.5">
                  <MapPin className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-muted-foreground">{t('client.pickupPoint')}</p>
                  <p className="font-medium text-pretty">{activeDelivery.pickup.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-accent text-accent-foreground rounded-full p-2 mt-0.5">
                  <Navigation className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-muted-foreground">{t('client.deliveryPoint')}</p>
                  <p className="font-medium text-pretty">{activeDelivery.destination.address}</p>
                  {activeDelivery.recipientName && (
                    <p className="text-sm text-muted-foreground mt-1">
                      Destinataire: {activeDelivery.recipientName}
                      {activeDelivery.recipientPhone && ` - ${activeDelivery.recipientPhone}`}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-muted text-foreground rounded-full p-2 mt-0.5">
                  <Package className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-muted-foreground">{t('client.cargo')}</p>
                  <p className="font-medium text-pretty">{activeDelivery.cargoType}</p>
                  {activeDelivery.cargoDescription && (
                    <p className="text-sm text-muted-foreground">{activeDelivery.cargoDescription}</p>
                  )}
                  {activeDelivery.cargoWeight && (
                    <div className="flex items-center gap-1 mt-1">
                      <Scale className="h-3 w-3" />
                      <span className="text-sm">{activeDelivery.cargoWeight} kg</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t">
              <div className="text-center">
                <p className="text-2xl font-bold text-balance">{activeDelivery.distance} {t('unit.km')}</p>
                <p className="text-sm text-muted-foreground text-pretty">{t('client.distance')}</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-balance">{activeDelivery.duration} {t('unit.min')}</p>
                <p className="text-sm text-muted-foreground text-pretty">{t('client.duration')}</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-balance">{activeDelivery.price} {t('currency')}</p>
                <p className="text-sm text-muted-foreground text-pretty">{t('client.price')}</p>
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t">
              <CommunicationButtons
                phoneNumber={client?.phone || ''}
                name={client?.name}
                defaultMessage={`Bonjour ${client?.name}, je suis votre livreur pour la livraison`}
                variant="horizontal"
                showWhatsApp={true}
              />
            </div>

            {activeDelivery.status === 'accepted' && (
              <Button className="w-full" size="lg" onClick={handleStartDelivery}>
                {t('driver.startDelivery')}
              </Button>
            )}

            {activeDelivery.status === 'in-progress' && (
              <Button className="w-full" size="lg" onClick={handleCompleteDelivery}>
                {t('driver.completeDelivery')}
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {isAvailable && !activeDelivery && pendingDeliveries.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-balance">{t('driver.newRequests')}</CardTitle>
            <CardDescription className="text-pretty">{pendingDeliveries.length} {t('client.deliveries')}</CardDescription>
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
                          <p className="text-xs text-muted-foreground">{client.phone}</p>
                        </div>
                      </div>
                    )}

                    <div className="space-y-3">
                      <div className="flex items-start gap-2">
                        <Package className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-medium">{delivery.cargoType}</p>
                          {delivery.cargoWeight && (
                            <p className="text-xs text-muted-foreground">{delivery.cargoWeight} kg</p>
                          )}
                          {delivery.vehiclePreference && (
                            <Badge variant="outline" className="mt-1">
                              {getVehicleLabel(delivery.vehiclePreference)}
                            </Badge>
                          )}
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-start gap-2">
                          <MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                          <p className="text-sm text-pretty">{delivery.pickup.address}</p>
                        </div>
                        <div className="flex items-start gap-2">
                          <Navigation className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                          <p className="text-sm text-pretty">{delivery.destination.address}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm pt-2 border-t">
                      <span className="text-muted-foreground">{delivery.distance} km</span>
                      <span className="text-muted-foreground">{delivery.duration} min</span>
                      <span className="font-semibold text-lg text-balance">
                        {delivery.proposedPrice || Math.floor(delivery.distance * 3 + 15)} {t('currency')}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        className="flex-1 bg-transparent"
                        variant="outline"
                        onClick={() => handleRejectDelivery(delivery)}
                      >
                        <X className="h-4 w-4 mr-2" />
                        {t('driver.reject')}
                      </Button>
                      <Button
                        className="flex-1"
                        onClick={() => handleAcceptDelivery(delivery)}
                      >
                        <Check className="h-4 w-4 mr-2" />
                        {t('driver.accept')}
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
              <User className="h-8 w-8 text-muted-foreground" />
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
