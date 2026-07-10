// Communication utilities for calls and messages

/**
 * Initiate a phone call to the given number
 * Opens the native phone app on mobile devices
 */
export function makePhoneCall(phoneNumber: string) {
  if (!phoneNumber) {
    console.error('[v0] No phone number provided for call')
    return
  }
  
  // Clean phone number (remove spaces and special characters except +)
  const cleanNumber = phoneNumber.replace(/[^\d+]/g, '')
  
  // Use tel: protocol to open native phone app
  window.location.href = `tel:${cleanNumber}`
}

/**
 * Send an SMS to the given number
 * Opens the native SMS app on mobile devices
 */
export function sendSMS(phoneNumber: string, message?: string) {
  if (!phoneNumber) {
    console.error('[v0] No phone number provided for SMS')
    return
  }
  
  // Clean phone number
  const cleanNumber = phoneNumber.replace(/[^\d+]/g, '')
  
  // Use sms: protocol to open native SMS app
  // On iOS: sms:number&body=message
  // On Android: sms:number?body=message
  const separator = /iPhone|iPad|iPod/.test(navigator.userAgent) ? '&' : '?'
  const smsUrl = message 
    ? `sms:${cleanNumber}${separator}body=${encodeURIComponent(message)}`
    : `sms:${cleanNumber}`
  
  window.location.href = smsUrl
}

/**
 * Open WhatsApp chat with the given number
 * Opens WhatsApp app if installed, or web.whatsapp.com
 */
export function openWhatsApp(phoneNumber: string, message?: string) {
  if (!phoneNumber) {
    console.error('[v0] No phone number provided for WhatsApp')
    return
  }
  
  // Clean phone number and remove leading + if present
  let cleanNumber = phoneNumber.replace(/[^\d+]/g, '')
  if (cleanNumber.startsWith('+')) {
    cleanNumber = cleanNumber.substring(1)
  }
  
  // Use WhatsApp URL scheme
  const whatsappUrl = message
    ? `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${cleanNumber}`
  
  window.open(whatsappUrl, '_blank')
}

/**
 * Check if the device supports phone calls
 */
export function canMakePhoneCalls(): boolean {
  // Check if running on mobile device
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
}

/**
 * Format phone number for display (e.g., +212 6 12 34 56 78)
 */
export function formatPhoneNumber(phoneNumber: string): string {
  if (!phoneNumber) return ''
  
  // If it's a Moroccan number
  if (phoneNumber.startsWith('+212') || phoneNumber.startsWith('212')) {
    const digits = phoneNumber.replace(/\D/g, '')
    if (digits.length === 12 && digits.startsWith('212')) {
      // Format: +212 6 12 34 56 78
      return `+${digits.slice(0, 3)} ${digits.slice(3, 4)} ${digits.slice(4, 6)} ${digits.slice(6, 8)} ${digits.slice(8, 10)} ${digits.slice(10, 12)}`
    }
  }
  
  return phoneNumber
}
