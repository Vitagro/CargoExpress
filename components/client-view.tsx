'use client'

import { useState, useEffect } from 'react'
import { MapPin, Navigation, DollarSign, Package, Weight, Truck, Phone, Star, User as UserIcon, Map, Box } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useAuth } from '@/lib/auth-context'
import { useLanguage } from '@/lib/language-context'
import { createDelivery, getAvailableDrivers, updateDelivery, getDeliveriesByClient } from '@/lib/storage'
import type { Driver, Delivery, Location, VehicleType, DeliveryType, Destination } from '@/lib/types'
import { useToast } from '@/hooks/use-toast'
import { MapPicker } from '@/components/map-picker-enhanced'
import { PhotoCapture } from '@/components/photo-capture'
import { CommunicationButtons } from '@/components/communication-buttons'
import { MultiDestinationForm } from '@/components/multi-destination-form'
import { PriceDisplay } from '@/components/price-display'
import { calculatePrice, type PricingResult } from '@/lib/pricing'
import dynamic from 'next/dynamic'

// Import maps dynamically to avoid SSR issues
const TrackingMap = dynamic(() => import('@/components/tracking-map').then(mod => ({ default: mod.TrackingMap })), {
  ssr: false,
  loading: () => <div className="h-[400px] bg-muted rounded-lg animate-pulse" />
})

const DriversMap = dynamic(() => import('@/components/drivers-map').then(mod => ({ default: mod.DriversMap })), {
  ssr: false,
  loading: () => <div className="h-[500px] bg-muted rounded-lg animate-pulse" />
})

export function ClientView() {
  const { user } = useAuth()
  const { t } = useLanguage()
  const { toast } = useToast()
  
  // Delivery type
  const [deliveryType, setDeliveryType] = useState<DeliveryType>('direct')
  
  // Location states
  const [pickup, setPickup] = useState('')
  const [destination, setDestination] = useState('')
  const [pickupLocation, setPickupLocation] = useState<Location | null>(null)
  const [destinationLocation, setDestinationLocation] = useState<Location | null>(null)
  const [destinations, setDestinations] = useState<Destination[]>([{
    location: { address: '', lat: 0, lng: 0 },
    recipientName: '',
    recipientPhone: '',
    notes: '',
  }])
  const [showMapPicker, setShowMapPicker] = useState<'pickup' | 'destination' | null>(null)
  const [mapPickerDestIndex, setMapPickerDestIndex] = useState<number | null>(null)
  
  // Pricing
  const [proposedPrice, setProposedPrice] = useState('')
  const [calculatedPricing, setCalculatedPricing] = useState<PricingResult | null>(null)
  const [showPriceModification, setShowPriceModification] = useState(false)
  
  // Cargo details
  const [cargoType, setCargoType] = useState('')
  const [cargoWeight, setCargoWeight] = useState('')
  const [cargoVolume, setCargoVolume] = useState('')
  const [cargoDescription, setCargoDescription] = useState('')
  const [cargoPhoto, setCargoPhoto] = useState('')
  
  // Handling
  const [needsHandling, setNeedsHandling] = useState(false)
  const [handlingPeople, setHandlingPeople] = useState('1')
  
  // Recipient (for direct delivery)
  const [recipientName, setRecipientName] = useState('')
  const [recipientPhone, setRecipientPhone] = useState('')
  
  // Vehicle preference
  const [vehiclePreference, setVehiclePreference] = useState<VehicleType | ''>('')
  
  // Delivery management
  const [availableDrivers, setAvailableDrivers] = useState<Driver[]>([])
  const [currentDelivery, setCurrentDelivery] = useState<Delivery | null>(null)
  const [myDeliveries, setMyDeliveries] = useState<Delivery[]>([])
  const [step, setStep] = useState<'search' | 'waiting' | 'in-delivery' | 'history'>('search')

  useEffect(() => {
    if (user) {
      loadData()
      const interval = setInterval(loadData, 3000)
      return () => clearInterval(interval)
    }
  }, [user])

  // Recalculate price when relevant fields change
  useEffect(() => {
    if (pickupLocation && (destinationLocation || (deliveryType === 'distribution' && destinations.length > 0))) {
      const distance = deliveryType === 'direct' && destinationLocation
        ? calculateDistance(pickupLocation, destinationLocation)
        : calculateTotalDistanceForDistribution()
      
      const pricing = calculatePrice({
        distance,
        weight: cargoWeight ? parseFloat(cargoWeight) : undefined,
        volume: cargoVolume ? parseFloat(cargoVolume) : undefined,
        vehicleType: vehiclePreference || undefined,
        needsHandling,
        handlingPeople: needsHandling ? parseInt(handlingPeople) : undefined,
        isMultipleDestinations: deliveryType === 'distribution',
        numberOfDestinations: deliveryType === 'distribution' ? destinations.length : 1,
      })
      
      setCalculatedPricing(pricing)
    }
  }, [pickupLocation, destinationLocation, destinations, deliveryType, cargoWeight, cargoVolume, vehiclePreference, needsHandling, handlingPeople])

  const calculateDistance = (from: Location, to: Location): number => {
    const R = 6371
    const dLat = (to.lat - from.lat) * Math.PI / 180
    const dLon = (to.lng - from.lng) * Math.PI / 180
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(from.lat * Math.PI / 180) * Math.cos(to.lat * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
    return Math.round(R * c * 10) / 10
  }

  const calculateTotalDistanceForDistribution = (): number => {
    if (!pickupLocation || destinations.length === 0) return 0
    let totalDistance = 0
    let currentLocation = pickupLocation
    
    destinations.forEach(dest => {
      if (dest.location.lat !== 0 && dest.location.lng !== 0) {
        totalDistance += calculateDistance(currentLocation, dest.location)
        currentLocation = dest.location
      }
    })
    
    return Math.round(totalDistance * 10) / 10
  }

  const loadData = () => {
    const drivers = getAvailableDrivers()
    setAvailableDrivers(drivers)

    if (user) {
      const deliveries = getDeliveriesByClient(user.id)
      setMyDeliveries(deliveries)

      const activeDelivery = deliveries.find(d => d.status === 'pending' || d.status === 'accepted' || d.status === 'in-progress')
      if (activeDelivery) {
        setCurrentDelivery(activeDelivery)
        if (activeDelivery.status === 'pending') {
          setStep('waiting')
        } else if (activeDelivery.status === 'accepted' || activeDelivery.status === 'in-progress') {
          setStep('in-delivery')
        }
      }
    }
  }

  const handleRequestDelivery = () => {
    // Validation
    if (!pickup || !cargoType) {
      toast({
        title: t('errors.error'),
        description: t('errors.fillRequired'),
        variant: 'destructive',
      })
      return
    }

    if (deliveryType === 'direct' && !destination) {
      toast({
        title: t('errors.error'),
        description: 'Veuillez saisir une destination',
        variant: 'destructive',
      })
      return
    }

    if (deliveryType === 'distribution') {
      const hasEmptyDestination = destinations.some(d => !d.location.address || !d.recipientName || !d.recipientPhone)
      if (hasEmptyDestination) {
        toast({
          title: t('errors.error'),
          description: 'Veuillez remplir toutes les destinations',
          variant: 'destructive',
        })
        return
      }
    }

    if (!user) return

    const finalPickupLocation: Location = pickupLocation || {
      address: pickup,
      lat: 33.5731 + Math.random() * 0.1,
      lng: -7.5898 + Math.random() * 0.1,
    }

    let finalDestinationLocation: Location
    let finalDestinations: Destination[] | undefined
    let distance: number

    if (deliveryType === 'direct') {
      finalDestinationLocation = destinationLocation || {
        address: destination,
        lat: 33.5731 + Math.random() * 0.1,
        lng: -7.5898 + Math.random() * 0.1,
      }
      distance = calculateDistance(finalPickupLocation, finalDestinationLocation)
    } else {
      finalDestinationLocation = destinations[0].location
      finalDestinations = destinations
      distance = calculateTotalDistanceForDistribution()
    }

    const duration = Math.floor(distance * 3)
    const finalPrice = calculatedPricing?.finalPrice || (proposedPrice ? parseFloat(proposedPrice) : undefined)

    const newDelivery = createDelivery({
      clientId: user.id,
      deliveryType,
      pickup: finalPickupLocation,
      destination: finalDestinationLocation,
      destinations: finalDestinations,
      distance,
      duration,
      proposedPrice: showPriceModification && proposedPrice ? parseFloat(proposedPrice) : undefined,
      calculatedPrice: calculatedPricing?.finalPrice,
      price: finalPrice,
      cargoType,
      cargoWeight: cargoWeight ? parseFloat(cargoWeight) : undefined,
      cargoVolume: cargoVolume ? parseFloat(cargoVolume) : undefined,
      cargoDescription: cargoDescription || undefined,
      recipientName: deliveryType === 'direct' ? (recipientName || undefined) : undefined,
      recipientPhone: deliveryType === 'direct' ? (recipientPhone || undefined) : undefined,
      vehiclePreference: vehiclePreference || undefined,
      needsHandling,
      handlingPeople: needsHandling ? parseInt(handlingPeople) : undefined,
    })

    setCurrentDelivery(newDelivery)
    setStep('waiting')

    toast({
      title: t('client.searchingDriver'),
      description: `${t('client.estimatedPrice')}: ${finalPrice} ${t('currency')}`,
    })

    // Simulate driver acceptance after 5 seconds
    setTimeout(() => {
      let filteredDrivers = availableDrivers
      if (vehiclePreference) {
        filteredDrivers = availableDrivers.filter(d => d.vehicleType === vehiclePreference)
      }
      const randomDriver = filteredDrivers[Math.floor(Math.random() * filteredDrivers.length)]
      if (randomDriver && newDelivery) {
        const updatedDelivery = updateDelivery(newDelivery.id, {
          status: 'accepted',
          driverId: randomDriver.id,
          price: proposedPrice ? parseFloat(proposedPrice) : Math.floor(distance * 2 + 5),
          acceptedAt: new Date().toISOString(),
        })
        if (updatedDelivery) {
          setCurrentDelivery(updatedDelivery)
          setStep('in-delivery')
          toast({
            title: 'Livreur trouvé!',
            description: `${randomDriver.name} a accepté votre livraison`,
          })
        }
      }
    }, 5000)
  }

  const handleCancelDelivery = () => {
    if (currentDelivery) {
      updateDelivery(currentDelivery.id, { status: 'cancelled' })
      setCurrentDelivery(null)
      setStep('search')
      setPickup('')
      setDestination('')
      setProposedPrice('')
      setCargoType('')
      setCargoWeight('')
      setCargoDescription('')
      setRecipientName('')
      setRecipientPhone('')
      setVehiclePreference('')
      toast({
        title: 'Livraison annulée',
        description: 'Votre livraison a été annulée',
      })
    }
  }

  const getCurrentDriver = (): Driver | undefined => {
    if (!currentDelivery?.driverId) return undefined
    return availableDrivers.find(d => d.id === currentDelivery.driverId)
  }

  const getVehicleLabel = (type: VehicleType): string => {
    return type === 'triporteur' ? 'Triporteur' : 'Honda (Mini camionnette)'
  }

  if (step === 'history') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-balance">Mes livraisons</h2>
          <Button variant="outline" onClick={() => setStep('search')}>
            Nouvelle livraison
          </Button>
        </div>

        <div className="space-y-4">
          {myDeliveries.filter(d => d.status === 'completed').map((delivery) => (
            <Card key={delivery.id}>
              <CardContent className="pt-6">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Package className="h-5 w-5 text-primary mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-pretty">{delivery.cargoType}</p>
                      <p className="text-sm text-muted-foreground text-pretty">{delivery.cargoDescription}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-pretty">{delivery.pickup.address}</p>
                      <p className="text-sm text-muted-foreground text-pretty">{delivery.destination.address}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      {new Date(delivery.completedAt || delivery.requestedAt).toLocaleDateString()}
                    </span>
                    <span className="font-semibold">{delivery.price} {t('currency')}</span>
                  </div>
                  {delivery.rating && (
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{delivery.rating}/5</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  if (step === 'in-delivery' && currentDelivery) {
    const driver = getCurrentDriver()
    if (!driver) return null
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-balance">{t('client.deliveryInProgress')}</CardTitle>
            <CardDescription className="text-pretty">{t('client.driverOnWay')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {driver && (
              <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="text-lg bg-primary text-primary-foreground">
                    {driver.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-lg text-balance">{driver.name}</h3>
                  <p className="text-sm text-muted-foreground text-pretty">
                    {getVehicleLabel(driver.vehicleType)}
                  </p>
                  <p className="text-sm font-medium text-pretty">{driver.vehiclePlate}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{driver.rating.toFixed(1)}</span>
                    <span className="text-sm text-muted-foreground">
                      ({driver.totalDeliveries} livraisons)
                    </span>
                  </div>
                </div>
                <Button variant="outline" size="icon">
                  <Phone className="h-4 w-4" />
                </Button>
              </div>
            )}

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="bg-primary text-primary-foreground rounded-full p-2 mt-0.5">
                  <MapPin className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-muted-foreground">{t('client.pickupPoint')}</p>
                  <p className="font-medium text-pretty">{currentDelivery.pickup.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-accent text-accent-foreground rounded-full p-2 mt-0.5">
                  <Navigation className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-muted-foreground">{t('client.deliveryPoint')}</p>
                  <p className="font-medium text-pretty">{currentDelivery.destination.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-muted text-foreground rounded-full p-2 mt-0.5">
                  <Package className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-muted-foreground">{t('client.cargo')}</p>
                  <p className="font-medium text-pretty">{currentDelivery.cargoType}</p>
                  {currentDelivery.cargoWeight && (
                    <p className="text-sm text-muted-foreground">{currentDelivery.cargoWeight} kg</p>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t">
              <div className="text-center">
                <p className="text-2xl font-bold text-balance">{currentDelivery.distance} km</p>
                <p className="text-sm text-muted-foreground text-pretty">Distance</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-balance">{currentDelivery.duration} min</p>
                <p className="text-sm text-muted-foreground text-pretty">Durée</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-balance">{currentDelivery.price} {t('currency')}</p>
                <p className="text-sm text-muted-foreground text-pretty">{t('client.price')}</p>
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t">
              <CommunicationButtons
                phoneNumber={driver.phone}
                name={driver.name}
                defaultMessage={`Bonjour ${driver.name}, je suis votre client pour la livraison vers ${currentDelivery.destination.address}`}
                variant="horizontal"
                showWhatsApp={true}
              />
            </div>

            <Button 
              className="w-full bg-transparent" 
              variant="outline"
              onClick={handleCancelDelivery}
            >
              {t('client.cancelDelivery')}
            </Button>
          </CardContent>
        </Card>

        {/* Carte de suivi GPS en temps réel */}
        <TrackingMap
          delivery={currentDelivery}
          driverLocation={driver?.currentLocation}
        />
      </div>
    )
  }

  if (step === 'waiting' && currentDelivery) {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-balance">{t('client.searchingDriver')}</CardTitle>
            <CardDescription className="text-pretty">{t('client.searchingDescription')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary border-t-transparent" />
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Package className="h-5 w-5 text-primary mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-muted-foreground">Marchandise</p>
                  <p className="font-medium text-pretty">{currentDelivery.cargoType}</p>
                  {currentDelivery.cargoWeight && (
                    <p className="text-sm text-muted-foreground">{currentDelivery.cargoWeight} kg</p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-muted-foreground">Point de collecte</p>
                  <p className="font-medium text-pretty">{currentDelivery.pickup.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Navigation className="h-5 w-5 text-accent mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-muted-foreground">Point de livraison</p>
                  <p className="font-medium text-pretty">{currentDelivery.destination.address}</p>
                </div>
              </div>

              {currentDelivery.proposedPrice && (
                <div className="flex items-start gap-3">
                  <DollarSign className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-muted-foreground">Votre prix proposé</p>
                    <p className="font-medium text-pretty">{currentDelivery.proposedPrice} {t('currency')}</p>
                  </div>
                </div>
              )}
            </div>

            <Button 
              className="w-full" 
              variant="destructive"
              onClick={handleCancelDelivery}
            >
              {t('client.cancelSearch')}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-balance">Livreurs disponibles</CardTitle>
            <CardDescription className="text-pretty">{availableDrivers.length} {t('client.driversNearby')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {availableDrivers.slice(0, 3).map((driver) => (
              <div key={driver.id} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <Avatar>
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {driver.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-balance">{driver.name}</p>
                  <p className="text-sm text-muted-foreground text-pretty">
                    {getVehicleLabel(driver.vehicleType)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t('client.max')}: {driver.maxWeight}{t('unit.kg')} / {driver.maxVolume}{t('unit.m3')}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{driver.rating.toFixed(1)}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Carte montrant les livreurs disponibles */}
        <DriversMap
          drivers={availableDrivers}
          pickupLocation={currentDelivery.pickup}
        />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
          <CardHeader>
            <CardTitle className="text-balance">{t('client.newRequest')}</CardTitle>
            <CardDescription className="text-pretty">{t('client.requestDescription')}</CardDescription>
          </CardHeader>
        <CardContent className="space-y-4">
          {/* Delivery Type Selection */}
          <div className="space-y-3">
            <Label>{t('client.deliveryType')} *</Label>
            <div className="grid grid-cols-2 gap-3">
              <div
                onClick={() => setDeliveryType('direct')}
                className={`relative flex flex-col gap-2 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  deliveryType === 'direct'
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Navigation className="h-5 w-5" />
                  <span className="font-semibold">{t('client.directDelivery')}</span>
                </div>
                <span className="text-sm text-muted-foreground">{t('client.directDeliveryDesc')}</span>
              </div>
              
              <div
                onClick={() => setDeliveryType('distribution')}
                className={`relative flex flex-col gap-2 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  deliveryType === 'distribution'
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  <span className="font-semibold">{t('client.distribution')}</span>
                </div>
                <span className="text-sm text-muted-foreground">{t('client.distributionDesc')}</span>
              </div>
            </div>
          </div>

          {/* Pickup Location */}
          <div className="space-y-2">
            <Label htmlFor="pickup">{t('client.pickupPoint')} *</Label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="pickup"
                  placeholder="Adresse de départ"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowMapPicker('pickup')}
                className="bg-transparent"
              >
                <Map className="h-4 w-4" />
              </Button>
            </div>
            {pickupLocation && (
              <p className="text-xs text-muted-foreground">
                Coordonnées: {pickupLocation.lat.toFixed(4)}, {pickupLocation.lng.toFixed(4)}
              </p>
            )}
          </div>

          {/* Destination(s) based on delivery type */}
          {deliveryType === 'direct' ? (
            <div className="space-y-2">
              <Label htmlFor="destination">{t('client.deliveryPoint')} *</Label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Navigation className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="destination"
                    placeholder="Adresse de destination"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowMapPicker('destination')}
                  className="bg-transparent"
                >
                  <Map className="h-4 w-4" />
                </Button>
              </div>
              {destinationLocation && (
                <p className="text-xs text-muted-foreground">
                  Coordonnées: {destinationLocation.lat.toFixed(4)}, {destinationLocation.lng.toFixed(4)}
                </p>
              )}
            </div>
          ) : (
            <MultiDestinationForm
              destinations={destinations}
              onDestinationsChange={setDestinations}
              onMapPickerRequest={(index) => {
                setMapPickerDestIndex(index)
                setShowMapPicker('destination')
              }}
            />
          )}

          <div className="space-y-2">
            <Label htmlFor="cargoType">Type de produit *</Label>
            <Select value={cargoType} onValueChange={setCargoType}>
              <SelectTrigger>
                <SelectValue placeholder="Sélectionnez le type de produit" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="electromenager">Électroménager</SelectItem>
                <SelectItem value="mobilier">Mobilier / Meubles</SelectItem>
                <SelectItem value="electronique">Électronique</SelectItem>
                <SelectItem value="nourriture">Nourriture / Alimentation</SelectItem>
                <SelectItem value="vetements">Vêtements / Textiles</SelectItem>
                <SelectItem value="construction">Matériaux de construction</SelectItem>
                <SelectItem value="cartons">Cartons / Colis</SelectItem>
                <SelectItem value="fragile">Articles fragiles</SelectItem>
                <SelectItem value="autre">Autre</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
                  <Label htmlFor="cargoWeight">{t('client.cargoWeight')} ({t('unit.kg')})</Label>
              <div className="relative">
                <Weight className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="cargoWeight"
                  type="number"
                  placeholder="100"
                  value={cargoWeight}
                  onChange={(e) => setCargoWeight(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
                  <Label htmlFor="cargoVolume">{t('client.cargoVolume')} ({t('unit.m3')})</Label>
              <div className="relative">
                <Box className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="cargoVolume"
                  type="number"
                  step="0.1"
                  placeholder="1.5"
                  value={cargoVolume}
                  onChange={(e) => setCargoVolume(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="vehiclePreference">Type de véhicule</Label>
              <Select value={vehiclePreference} onValueChange={(value) => setVehiclePreference(value as VehicleType | '')}>
                <SelectTrigger>
                  <SelectValue placeholder="Tous" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value=" ">Tous</SelectItem>
                  <SelectItem value="triporteur">Triporteur</SelectItem>
                  <SelectItem value="honda">Honda</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
                  <Label htmlFor="cargoDescription">{t('client.cargoDescription')}</Label>
                  <Textarea
                    id="cargoDescription"
                    placeholder={t('client.cargoDescriptionPlaceholder')}
                    value={cargoDescription}
                    onChange={(e) => setCargoDescription(e.target.value)}
              rows={3}
            />
          </div>

          <PhotoCapture 
            onPhotoCapture={setCargoPhoto}
            currentPhoto={cargoPhoto}
          />

          <div className="space-y-4 p-4 border rounded-lg bg-muted/20">
            <div className="flex items-center justify-between">
              <Label htmlFor="needsHandling" className="text-base font-semibold">Manutention requise</Label>
              <div className="flex items-center gap-4">
                <Button
                  type="button"
                  variant={needsHandling ? "default" : "outline"}
                  size="sm"
                  onClick={() => setNeedsHandling(true)}
                  className={!needsHandling ? "bg-transparent" : ""}
                >
                  Oui
                </Button>
                <Button
                  type="button"
                  variant={!needsHandling ? "default" : "outline"}
                  size="sm"
                  onClick={() => setNeedsHandling(false)}
                  className={needsHandling ? "bg-transparent" : ""}
                >
                  Non
                </Button>
              </div>
            </div>
            
            {needsHandling && (
              <div className="space-y-2 pl-4 border-l-2 border-primary">
                <Label htmlFor="handlingPeople">Nombre de personnes nécessaires</Label>
                <Select value={handlingPeople} onValueChange={setHandlingPeople}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 personne</SelectItem>
                    <SelectItem value="2">2 personnes</SelectItem>
                    <SelectItem value="3">3 personnes</SelectItem>
                    <SelectItem value="4+">4 personnes ou plus</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  La manutention inclut le chargement et le déchargement de la marchandise
                </p>
              </div>
            )}
          </div>

          {deliveryType === 'direct' && (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="recipientName">{t('client.recipientName')}</Label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="recipientName"
                    placeholder="Nom complet"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="recipientPhone">{t('client.recipientPhone')}</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="recipientPhone"
                    type="tel"
                    placeholder="+212 6 12 34 56 78"
                    value={recipientPhone}
                    onChange={(e) => setRecipientPhone(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Price Display */}
          {calculatedPricing && (
            <PriceDisplay
              pricing={calculatedPricing}
              onModify={() => setShowPriceModification(!showPriceModification)}
            />
          )}

          {showPriceModification && (
            <div className="space-y-2">
              <Label htmlFor="price">{t('client.proposedPriceOptional')}</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="price"
                  type="number"
                  placeholder={calculatedPricing
                    ? `${calculatedPricing.suggestedMinPrice} - ${calculatedPricing.suggestedMaxPrice}`
                    : "Proposez votre prix"}
                  value={proposedPrice}
                  onChange={(e) => setProposedPrice(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          )}

          <Button className="w-full" size="lg" onClick={handleRequestDelivery}>
            {calculatedPricing 
              ? `${t('client.requestDelivery')} - ${proposedPrice || calculatedPricing.finalPrice} ${t('currency')}`
              : t('client.requestDelivery')}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-balance">Livreurs disponibles</CardTitle>
          <CardDescription className="text-pretty">{availableDrivers.length} livreurs à proximité</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {availableDrivers.slice(0, 4).map((driver) => (
            <div key={driver.id} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
              <Avatar>
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {driver.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-balance">{driver.name}</p>
                <p className="text-sm text-muted-foreground text-pretty">
                  {getVehicleLabel(driver.vehicleType)} - {driver.vehicleColor}
                </p>
                <p className="text-xs text-muted-foreground">
                  Capacité: {driver.maxWeight}kg / {driver.maxVolume}m³
                </p>
              </div>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium">{driver.rating.toFixed(1)}</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {myDeliveries.length > 0 && (
        <Button variant="outline" className="w-full bg-transparent" onClick={() => setStep('history')}>
          Voir mes livraisons ({myDeliveries.filter(d => d.status === 'completed').length})
        </Button>
      )}

      {showMapPicker && (
        <MapPicker
          onLocationSelect={(location) => {
            if (showMapPicker === 'pickup') {
              setPickupLocation(location)
              setPickup(location.address)
            } else if (deliveryType === 'direct') {
              setDestinationLocation(location)
              setDestination(location.address)
            } else if (mapPickerDestIndex !== null) {
              const updatedDestinations = [...destinations]
              updatedDestinations[mapPickerDestIndex].location = location
              setDestinations(updatedDestinations)
            }
            setShowMapPicker(null)
            setMapPickerDestIndex(null)
          }}
          onClose={() => {
            setShowMapPicker(null)
            setMapPickerDestIndex(null)
          }}
        />
      )}
    </div>
  )
}
