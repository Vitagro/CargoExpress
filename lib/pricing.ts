// Système de tarification automatique pour CargoExpress

export interface PricingFactors {
  distance: number // en km
  weight?: number // en kg
  volume?: number // en m³
  vehicleType?: 'triporteur' | 'honda'
  needsHandling?: boolean
  handlingPeople?: number
  isMultipleDestinations?: boolean
  numberOfDestinations?: number
  urgency?: 'normal' | 'express'
}

export interface PricingResult {
  basePrice: number
  distancePrice: number
  weightPrice: number
  volumePrice: number
  handlingPrice: number
  multiDestinationPrice: number
  urgencyPrice: number
  subtotal: number
  minimumPrice: number
  finalPrice: number
  /** Fourchette de prix suggérée (négociable) autour du prix calculé, selon poids + trajet */
  suggestedMinPrice: number
  suggestedMaxPrice: number
  breakdown: string[]
}

// Configuration des prix
const PRICING_CONFIG = {
  // Prix minimaux
  MINIMUM_PRICE: 70, // 70 DH minimum pour triporteur
  MINIMUM_PRICE_HONDA: 150, // 150 DH pour Honda
  
  // Prix de base
  BASE_PRICE: 15, // Prix de départ
  
  // Prix par kilomètre
  PRICE_PER_KM_TRIPORTEUR: 3, // 3 DH/km pour triporteur
  PRICE_PER_KM_HONDA: 5, // 5 DH/km pour Honda
  
  // Prix par poids (au-delà de 50kg)
  PRICE_PER_KG_EXTRA: 0.5, // 0.5 DH/kg au-delà de 50kg
  WEIGHT_THRESHOLD: 50, // Seuil de poids gratuit
  
  // Prix par volume (au-delà de 1m³)
  PRICE_PER_M3_EXTRA: 10, // 10 DH/m³ au-delà de 1m³
  VOLUME_THRESHOLD: 1, // Seuil de volume gratuit
  
  // Manutention
  HANDLING_BASE: 15, // Prix de base manutention
  HANDLING_PER_PERSON: 10, // Prix par personne supplémentaire
  
  // Distribution multiple
  MULTI_DEST_FIRST: 0, // Première destination incluse
  MULTI_DEST_ADDITIONAL: 20, // 20 DH par destination supplémentaire
  
  // Express
  EXPRESS_MULTIPLIER: 1.5, // 50% de supplément pour livraison express
}

/**
 * Calcule le prix automatiquement en fonction des paramètres
 */
export function calculatePrice(factors: PricingFactors): PricingResult {
  const breakdown: string[] = []
  
  // 1. Prix de base
  let basePrice = PRICING_CONFIG.BASE_PRICE
  breakdown.push(`Prix de base: ${basePrice} DH`)
  
  // 2. Prix distance
  const pricePerKm = factors.vehicleType === 'honda' 
    ? PRICING_CONFIG.PRICE_PER_KM_HONDA 
    : PRICING_CONFIG.PRICE_PER_KM_TRIPORTEUR
  const distancePrice = Math.round(factors.distance * pricePerKm)
  breakdown.push(`Distance (${factors.distance}km × ${pricePerKm} DH): ${distancePrice} DH`)
  
  // 3. Supplément poids
  let weightPrice = 0
  if (factors.weight && factors.weight > PRICING_CONFIG.WEIGHT_THRESHOLD) {
    const extraWeight = factors.weight - PRICING_CONFIG.WEIGHT_THRESHOLD
    weightPrice = Math.round(extraWeight * PRICING_CONFIG.PRICE_PER_KG_EXTRA)
    breakdown.push(`Poids supplémentaire (${extraWeight}kg): ${weightPrice} DH`)
  }
  
  // 4. Supplément volume
  let volumePrice = 0
  if (factors.volume && factors.volume > PRICING_CONFIG.VOLUME_THRESHOLD) {
    const extraVolume = factors.volume - PRICING_CONFIG.VOLUME_THRESHOLD
    volumePrice = Math.round(extraVolume * PRICING_CONFIG.PRICE_PER_M3_EXTRA)
    breakdown.push(`Volume supplémentaire (${extraVolume.toFixed(1)}m³): ${volumePrice} DH`)
  }
  
  // 5. Manutention
  let handlingPrice = 0
  if (factors.needsHandling) {
    handlingPrice = PRICING_CONFIG.HANDLING_BASE
    if (factors.handlingPeople && factors.handlingPeople > 1) {
      const extraPeople = factors.handlingPeople - 1
      handlingPrice += extraPeople * PRICING_CONFIG.HANDLING_PER_PERSON
      breakdown.push(`Manutention (${factors.handlingPeople} personnes): ${handlingPrice} DH`)
    } else {
      breakdown.push(`Manutention: ${handlingPrice} DH`)
    }
  }
  
  // 6. Destinations multiples
  let multiDestinationPrice = 0
  if (factors.isMultipleDestinations && factors.numberOfDestinations && factors.numberOfDestinations > 1) {
    const extraDestinations = factors.numberOfDestinations - 1
    multiDestinationPrice = extraDestinations * PRICING_CONFIG.MULTI_DEST_ADDITIONAL
    breakdown.push(`Destinations supplémentaires (${extraDestinations}): ${multiDestinationPrice} DH`)
  }
  
  // 7. Sous-total
  const subtotal = basePrice + distancePrice + weightPrice + volumePrice + handlingPrice + multiDestinationPrice
  
  // 8. Express
  let urgencyPrice = 0
  let finalSubtotal = subtotal
  if (factors.urgency === 'express') {
    urgencyPrice = Math.round(subtotal * (PRICING_CONFIG.EXPRESS_MULTIPLIER - 1))
    finalSubtotal = subtotal + urgencyPrice
    breakdown.push(`Express (+50%): ${urgencyPrice} DH`)
  }
  
  // 9. Prix minimal
  const minimumPrice = factors.vehicleType === 'honda' 
    ? PRICING_CONFIG.MINIMUM_PRICE_HONDA 
    : PRICING_CONFIG.MINIMUM_PRICE
  
  // 10. Prix final
  const finalPrice = Math.max(finalSubtotal, minimumPrice)

  if (finalPrice === minimumPrice && finalSubtotal < minimumPrice) {
    breakdown.push(`Prix minimum appliqué: ${minimumPrice} DH`)
  }

  // 11. Fourchette de prix suggérée (négociable) — la marge s'élargit avec le
  // poids et la distance : plus le trajet est long/lourd, plus il y a de
  // variabilité réelle (trafic, manutention, carburant), donc plus de marge
  // de négociation des deux côtés.
  const roundTo5 = (n: number) => Math.round(n / 5) * 5
  const distanceSpread = Math.min(0.15, (factors.distance / 100) * 0.05)
  const weightSpread = Math.min(0.15, ((factors.weight ?? 0) / 200) * 0.05)
  const spread = 0.10 + distanceSpread + weightSpread
  const suggestedMinPrice = Math.max(minimumPrice, roundTo5(finalPrice * (1 - spread)))
  const suggestedMaxPrice = Math.max(suggestedMinPrice + 5, roundTo5(finalPrice * (1 + spread)))

  return {
    basePrice,
    distancePrice,
    weightPrice,
    volumePrice,
    handlingPrice,
    multiDestinationPrice,
    urgencyPrice,
    subtotal,
    minimumPrice,
    finalPrice,
    suggestedMinPrice,
    suggestedMaxPrice,
    breakdown,
  }
}

/**
 * Obtient le prix minimal selon le type de véhicule
 */
export function getMinimumPrice(vehicleType?: 'triporteur' | 'honda'): number {
  return vehicleType === 'honda' 
    ? PRICING_CONFIG.MINIMUM_PRICE_HONDA 
    : PRICING_CONFIG.MINIMUM_PRICE
}

/**
 * Formate le prix pour l'affichage
 */
export function formatPrice(price: number): string {
  return `${Math.round(price)} DH`
}
