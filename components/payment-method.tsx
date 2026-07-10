'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { CreditCard, Wallet, DollarSign, AlertCircle } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'
import { Alert, AlertDescription } from '@/components/ui/alert'

export type PaymentMethod = 'cash' | 'card'

interface PaymentMethodSelectorProps {
  selectedMethod: PaymentMethod
  onMethodChange: (method: PaymentMethod) => void
  amount: number
  onPaymentComplete?: () => void
  showCardForm?: boolean
}

export function PaymentMethodSelector({
  selectedMethod,
  onMethodChange,
  amount,
  onPaymentComplete,
  showCardForm = false
}: PaymentMethodSelectorProps) {
  const { t } = useLanguage()
  const [cardNumber, setCardNumber] = useState('')
  const [cardName, setCardName] = useState('')
  const [expiryDate, setExpiryDate] = useState('')
  const [cvv, setCvv] = useState('')
  const [processing, setProcessing] = useState(false)

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '')
    const chunks = cleaned.match(/.{1,4}/g) || []
    return chunks.join(' ').substring(0, 19)
  }

  const formatExpiryDate = (value: string) => {
    const cleaned = value.replace(/\D/g, '')
    if (cleaned.length >= 2) {
      return cleaned.substring(0, 2) + '/' + cleaned.substring(2, 4)
    }
    return cleaned
  }

  const handleCardPayment = async () => {
    if (!cardNumber || !cardName || !expiryDate || !cvv) {
      return
    }

    setProcessing(true)
    
    // Simulation de paiement
    setTimeout(() => {
      setProcessing(false)
      onPaymentComplete?.()
    }, 2000)
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div
          onClick={() => onMethodChange('cash')}
          className={`relative flex flex-col items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
            selectedMethod === 'cash'
              ? 'border-primary bg-primary/5'
              : 'border-border hover:border-primary/50'
          }`}
        >
          <Wallet className="h-8 w-8" />
          <div className="text-center">
            <p className="font-semibold">{t('payment.cash')}</p>
            <p className="text-xs text-muted-foreground">{t('payment.cashDesc')}</p>
          </div>
        </div>

        <div
          onClick={() => onMethodChange('card')}
          className={`relative flex flex-col items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
            selectedMethod === 'card'
              ? 'border-primary bg-primary/5'
              : 'border-border hover:border-primary/50'
          }`}
        >
          <CreditCard className="h-8 w-8" />
          <div className="text-center">
            <p className="font-semibold">{t('payment.card')}</p>
            <p className="text-xs text-muted-foreground">{t('payment.cardDesc')}</p>
          </div>
        </div>
      </div>

      {selectedMethod === 'card' && showCardForm && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{t('payment.cardDetails')}</CardTitle>
            <CardDescription>
              {t('payment.securePayment')}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                {t('payment.testMode')}
              </AlertDescription>
            </Alert>

            <div className="space-y-2">
              <Label htmlFor="cardNumber">{t('payment.cardNumber')}</Label>
              <Input
                id="cardNumber"
                placeholder="1234 5678 9012 3456"
                value={cardNumber}
                onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                maxLength={19}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="cardName">{t('payment.cardName')}</Label>
              <Input
                id="cardName"
                placeholder="Mohammed El Amrani"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="expiryDate">{t('payment.expiryDate')}</Label>
                <Input
                  id="expiryDate"
                  placeholder="MM/AA"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(formatExpiryDate(e.target.value))}
                  maxLength={5}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cvv">CVV</Label>
                <Input
                  id="cvv"
                  type="password"
                  placeholder="123"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').substring(0, 3))}
                  maxLength={3}
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t">
              <span className="font-semibold">{t('payment.totalAmount')}:</span>
              <span className="text-2xl font-bold">{amount} {t('currency')}</span>
            </div>

            <Button 
              className="w-full" 
              size="lg"
              onClick={handleCardPayment}
              disabled={processing || !cardNumber || !cardName || !expiryDate || !cvv}
            >
              {processing ? t('payment.processing') : `${t('payment.payNow')} ${amount} ${t('currency')}`}
            </Button>
          </CardContent>
        </Card>
      )}

      {selectedMethod === 'cash' && (
        <Alert>
          <DollarSign className="h-4 w-4" />
          <AlertDescription>
            {t('payment.cashOnDelivery', { amount: amount.toString() })}
          </AlertDescription>
        </Alert>
      )}
    </div>
  )
}
