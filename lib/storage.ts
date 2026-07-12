import type { User, Driver, Delivery } from './types'
import { supabase } from './supabase'

// Best-effort mirror into Supabase so a Super Admin has a shared, cross-device
// view of registered accounts. Never blocks or breaks the local onboarding flow
// if Supabase is unreachable or misconfigured.
function mirrorProfileToSupabase(user: User): void {
  supabase.from('profiles').insert([{
    id: user.id,
    name: user.name,
    email: user.email || null,
    phone: user.phone || null,
    role: user.role === 'both' ? 'client' : user.role,
    is_business: !!user.isBusiness,
    business_name: user.businessName || null,
    business_tax_id: user.businessTaxId || null,
    billing_address: user.billingAddress || null,
  }]).then(({ error }) => {
    if (error) console.warn('[Supabase] profile mirror failed:', error.message)
  })
}

const STORAGE_KEYS = {
  CURRENT_USER: 'cargoshare_current_user',
  USERS: 'cargoshare_users',
  DELIVERIES: 'cargoshare_deliveries',
  DRIVERS: 'cargoshare_drivers',
  RIDES: 'cargoshare_rides',
} as const

// Helper functions
function getItem<T>(key: string): T | null {
  if (typeof window === 'undefined') return null
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : null
  } catch {
    return null
  }
}

function setItem<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error('Failed to save to localStorage:', error)
  }
}

// Current User
export const getCurrentUser = (): User | null => {
  return getItem<User>(STORAGE_KEYS.CURRENT_USER)
}

export const setCurrentUser = (user: User): void => {
  setItem(STORAGE_KEYS.CURRENT_USER, user)
}

export const clearCurrentUser = (): void => {
  if (typeof window === 'undefined') return
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER)
}

// Users
export const getAllUsers = (): User[] => {
  return getItem<User[]>(STORAGE_KEYS.USERS) || []
}

export const createUser = (userData: Omit<User, 'id' | 'createdAt' | 'rating' | 'totalDeliveries'>): User => {
  const users = getAllUsers()
  const newUser: User = {
    ...userData,
    id: crypto.randomUUID(),
    rating: 5.0,
    totalDeliveries: 0,
    createdAt: new Date().toISOString(),
  }
  users.push(newUser)
  setItem(STORAGE_KEYS.USERS, users)
  mirrorProfileToSupabase(newUser)
  return newUser
}

export const updateUser = (id: string, updates: Partial<User>): User | null => {
  const users = getAllUsers()
  const index = users.findIndex(u => u.id === id)
  if (index === -1) return null
  
  users[index] = { ...users[index], ...updates }
  setItem(STORAGE_KEYS.USERS, users)
  
  // Update current user if it's the same
  const currentUser = getCurrentUser()
  if (currentUser?.id === id) {
    setCurrentUser(users[index])
  }
  
  return users[index]
}

// Drivers
export const getAllDrivers = (): Driver[] => {
  return getItem<Driver[]>(STORAGE_KEYS.DRIVERS) || []
}

export const getAvailableDrivers = (): Driver[] => {
  return getAllDrivers().filter(d => d.isAvailable)
}

export const createDriver = (driverData: Omit<Driver, 'id' | 'createdAt' | 'rating' | 'totalDeliveries'>): Driver => {
  const drivers = getAllDrivers()
  const newDriver: Driver = {
    ...driverData,
    id: crypto.randomUUID(),
    rating: 5.0,
    totalDeliveries: 0,
    createdAt: new Date().toISOString(),
  }
  drivers.push(newDriver)
  setItem(STORAGE_KEYS.DRIVERS, drivers)
  mirrorProfileToSupabase(newDriver)
  return newDriver
}

export const updateDriver = (id: string, updates: Partial<Driver>): Driver | null => {
  const drivers = getAllDrivers()
  const index = drivers.findIndex(d => d.id === id)
  if (index === -1) return null
  
  drivers[index] = { ...drivers[index], ...updates }
  setItem(STORAGE_KEYS.DRIVERS, drivers)
  return drivers[index]
}

// Deliveries
export const getAllDeliveries = (): Delivery[] => {
  return getItem<Delivery[]>(STORAGE_KEYS.DELIVERIES) || []
}

export const getDeliveriesByClient = (clientId: string): Delivery[] => {
  return getAllDeliveries().filter(d => d.clientId === clientId)
}

export const getDeliveriesByDriver = (driverId: string): Delivery[] => {
  return getAllDeliveries().filter(d => d.driverId === driverId)
}

export const getPendingDeliveries = (): Delivery[] => {
  return getAllDeliveries().filter(d => d.status === 'pending')
}

export const createDelivery = (deliveryData: Omit<Delivery, 'id' | 'status' | 'requestedAt'>): Delivery => {
  const deliveries = getAllDeliveries()
  const newDelivery: Delivery = {
    ...deliveryData,
    id: crypto.randomUUID(),
    status: 'pending',
    requestedAt: new Date().toISOString(),
  }
  deliveries.push(newDelivery)
  setItem(STORAGE_KEYS.DELIVERIES, deliveries)
  return newDelivery
}

export const updateDelivery = (id: string, updates: Partial<Delivery>): Delivery | null => {
  const deliveries = getAllDeliveries()
  const index = deliveries.findIndex(d => d.id === id)
  if (index === -1) return null
  
  deliveries[index] = { ...deliveries[index], ...updates }
  setItem(STORAGE_KEYS.DELIVERIES, deliveries)
  return deliveries[index]
}

export const deleteDelivery = (id: string): boolean => {
  const deliveries = getAllDeliveries()
  const filtered = deliveries.filter(d => d.id !== id)
  if (filtered.length === deliveries.length) return false
  setItem(STORAGE_KEYS.DELIVERIES, filtered)
  return true
}

// Initialize demo data
export const initializeDemoData = (): void => {
  // Toujours reinitialiser les drivers pour avoir les positions GPS
  const existingDrivers = getAllDrivers()
  if (existingDrivers.length === 0) {
    // Livreurs demo avec positions GPS reelles autour de Casablanca
    createDriver({
      name: 'Mohammed El Amrani',
      email: 'mohammed.amrani@example.ma',
      phone: '+212 6 12 34 56 78',
      role: 'driver',
      vehicleType: 'triporteur',
      vehiclePlate: 'A-12345-20',
      vehicleColor: 'Bleu',
      vehicleYear: 2022,
      licenseNumber: 'MA123456',
      isAvailable: true,
      maxWeight: 200,
      maxVolume: 1.5,
      currentLocation: { lat: 33.5928, lng: -7.6192 }, // Place Mohammed V
    })

    createDriver({
      name: 'Fatima Zahra Bennani',
      email: 'fatima.bennani@example.ma',
      phone: '+212 6 23 45 67 89',
      role: 'driver',
      vehicleType: 'triporteur',
      vehiclePlate: 'B-67890-21',
      vehicleColor: 'Rouge',
      vehicleYear: 2023,
      licenseNumber: 'MA234567',
      isAvailable: true,
      maxWeight: 250,
      maxVolume: 2.0,
      currentLocation: { lat: 33.5724, lng: -7.6326 }, // Maarif
    })

    createDriver({
      name: 'Youssef Idrissi',
      email: 'youssef.idrissi@example.ma',
      phone: '+212 6 34 56 78 90',
      role: 'driver',
      vehicleType: 'honda',
      vehiclePlate: 'C-11223-22',
      vehicleColor: 'Blanc',
      vehicleYear: 2021,
      licenseNumber: 'MA345678',
      isAvailable: true,
      maxWeight: 500,
      maxVolume: 4.0,
      currentLocation: { lat: 33.5883, lng: -7.6111 }, // Derb Sultan
    })

    createDriver({
      name: 'Khadija Alaoui',
      email: 'khadija.alaoui@example.ma',
      phone: '+212 6 45 67 89 01',
      role: 'driver',
      vehicleType: 'honda',
      vehiclePlate: 'D-44556-23',
      vehicleColor: 'Gris',
      vehicleYear: 2022,
      licenseNumber: 'MA456789',
      isAvailable: true,
      maxWeight: 550,
      maxVolume: 4.5,
      currentLocation: { lat: 33.5731, lng: -7.6479 }, // Ain Diab
    })

    createDriver({
      name: 'Rachid Tazi',
      email: 'rachid.tazi@example.ma',
      phone: '+212 6 56 78 90 12',
      role: 'driver',
      vehicleType: 'triporteur',
      vehiclePlate: 'E-55667-23',
      vehicleColor: 'Vert',
      vehicleYear: 2023,
      licenseNumber: 'MA567890',
      isAvailable: true,
      maxWeight: 180,
      maxVolume: 1.2,
      currentLocation: { lat: 33.6100, lng: -7.5500 }, // Ain Sebaa
    })

    createDriver({
      name: 'Aicha Berrada',
      email: 'aicha.berrada@example.ma',
      phone: '+212 6 67 89 01 23',
      role: 'driver',
      vehicleType: 'honda',
      vehiclePlate: 'F-78901-22',
      vehicleColor: 'Noir',
      vehicleYear: 2022,
      licenseNumber: 'MA678901',
      isAvailable: true,
      maxWeight: 600,
      maxVolume: 5.0,
      currentLocation: { lat: 33.5616, lng: -7.6616 }, // Hay Hassani
    })
  }
}
