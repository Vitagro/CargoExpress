'use client'

import { DollarSign, Info } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { useLanguage } from '@/lib/language-context'
import type { PricingResult } from '@/lib/pricing'

interface PriceDisplayProps {
  pricing: PricingResult | null
  onAccept?: () => void
  onModify?: () => void
  showActions?: boolean
}

export function PriceDisplay({ pricing, onAccept, onModify, showActions = true }: PriceDisplayProps) {
  const { t } = useLanguage()

  if (!pricing) {
    return null
  }

  const isMinimumApplied = pricing.finalPrice === pricing.minimumPrice && pricing.subtotal < pricing.minimumPrice

  return (
    <Card className="border-primary/20 bg-primary/5">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-primary" />
            {t('client.estimatedPrice')}
          </CardTitle>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Info className="h-4 w-4" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
              <div className="space-y-2">
                <h4 className="font-semibold text-sm">{t('client.priceBreakdown')}</h4>
                <div className="space-y-1 text-sm text-muted-foreground">
                  {pricing.breakdown.map((item, index) => (
                    <p key={index} className="text-pretty">{item}</p>
                  ))}
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-baseline justify-between">
          <span className="text-3xl font-bold text-balance">
            {pricing.finalPrice} {t('currency')}
          </span>
          {isMinimumApplied && (
            <Badge variant="secondary" className="text-xs">
              {t('client.minimumPrice')}
            </Badge>
          )}
        </div>

        <p className="text-sm text-muted-foreground text-pretty">
          {t('client.calculatedPrice')}
        </p>

        <div className="rounded-lg bg-background/60 border border-primary/15 px-3 py-2 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{t('client.suggestedRange')}</span>
          <span className="text-sm font-semibold">
            {pricing.suggestedMinPrice} – {pricing.suggestedMaxPrice} {t('currency')}
          </span>
        </div>

        {showActions && (
          <div className="flex gap-2 pt-2">
            {onAccept && (
              <Button onClick={onAccept} className="flex-1">
                {t('client.acceptPrice')}
              </Button>
            )}
            {onModify && (
              <Button onClick={onModify} variant="outline" className="flex-1 bg-transparent">
                {t('client.modifyPrice')}
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
