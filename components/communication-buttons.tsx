'use client'

import { Phone, MessageSquare, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { makePhoneCall, sendSMS, openWhatsApp } from '@/lib/communication'
import { useLanguage } from '@/lib/language-context'

interface CommunicationButtonsProps {
  phoneNumber: string
  name?: string
  defaultMessage?: string
  variant?: 'horizontal' | 'vertical'
  showWhatsApp?: boolean
}

export function CommunicationButtons({ 
  phoneNumber, 
  name,
  defaultMessage,
  variant = 'horizontal',
  showWhatsApp = true
}: CommunicationButtonsProps) {
  const { t } = useLanguage()

  const handleCall = () => {
    makePhoneCall(phoneNumber)
  }

  const handleSMS = () => {
    const message = defaultMessage || `Bonjour ${name || ''}`
    sendSMS(phoneNumber, message)
  }

  const handleWhatsApp = () => {
    const message = defaultMessage || `Bonjour ${name || ''}`
    openWhatsApp(phoneNumber, message)
  }

  if (variant === 'vertical') {
    return (
      <div className="flex flex-col gap-2 w-full">
        <Button
          onClick={handleCall}
          className="w-full gap-2"
          variant="default"
        >
          <Phone className="h-4 w-4" />
          {t('communication.call')}
        </Button>
        
        <Button
          onClick={handleSMS}
          className="w-full gap-2 bg-transparent"
          variant="outline"
        >
          <MessageSquare className="h-4 w-4" />
          {t('communication.sms')}
        </Button>
        
        {showWhatsApp && (
          <Button
            onClick={handleWhatsApp}
            className="w-full gap-2 bg-green-600 hover:bg-green-700 text-white"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </Button>
        )}
      </div>
    )
  }

  return (
    <div className="flex gap-2 flex-wrap">
      <Button
        onClick={handleCall}
        size="sm"
        className="gap-2 flex-1"
        variant="default"
      >
        <Phone className="h-4 w-4" />
        {t('communication.call')}
      </Button>
      
      <Button
        onClick={handleSMS}
        size="sm"
        className="gap-2 flex-1 bg-transparent"
        variant="outline"
      >
        <MessageSquare className="h-4 w-4" />
        SMS
      </Button>
      
      {showWhatsApp && (
        <Button
          onClick={handleWhatsApp}
          size="sm"
          className="gap-2 bg-green-600 hover:bg-green-700 text-white"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </Button>
      )}
    </div>
  )
}
