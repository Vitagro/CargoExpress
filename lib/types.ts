export type VehicleType = 'triporteur' | 'honda'

export interface User {
  id: string
  name: string
  email: string
  phone: string
  role: 'client' | 'driver' | 'both' | 'super_admin'
  isBusiness?: boolean
  businessName?: string
  businessTaxId?: string // ICE / identifiant fiscal
  billingAddress?: string
  avatar?: string
  rating: number
  totalDeliveries: number
  createdAt: string
}

export interface Driver extends User {
  vehicleType: VehicleType
  vehiclePlate: string
  vehicleColor: string
  vehicleYear: number
  licenseNumber: string
  isAvailable: boolean
  currentLocation?: { lat: number; lng: number }
  maxWeight: number // en kg
  maxVolume: number // en m³
}

export type DeliveryType = 'direct' | 'distribution'

export interface Destination {
  location: Location
  recipientName: string
  recipientPhone: string
  notes?: string
}

export interface Delivery {
  id: string
  clientId: string
  driverId?: string
  deliveryType: DeliveryType
  pickup: Location
  destination: Location // Pour livraison directe
  destinations?: Destination[] // Pour distribution multiple
  status: 'pending' | 'accepted' | 'in-progress' | 'completed' | 'cancelled'
  price?: number
  proposedPrice?: number
  calculatedPrice?: number
  distance: number
  duration: number
  requestedAt: string
  acceptedAt?: string
  completedAt?: string
  rating?: number
  review?: string
  cargoType: string
  cargoWeight?: number
  cargoVolume?: number
  cargoDescription?: string
  recipientName?: string
  recipientPhone?: string
  vehiclePreference?: VehicleType
  needsHandling?: boolean
  handlingPeople?: number
}

export interface Location {
  address: string
  lat: number
  lng: number
}

export interface DeliveryRequest {
  deliveryType: DeliveryType
  pickup: Location
  destination: Location
  destinations?: Destination[]
  proposedPrice?: number
  calculatedPrice?: number
  cargoType: string
  cargoWeight?: number
  cargoVolume?: number
  cargoDescription?: string
  recipientName?: string
  recipientPhone?: string
  vehiclePreference?: VehicleType
  needsHandling?: boolean
  handlingPeople?: number
}
