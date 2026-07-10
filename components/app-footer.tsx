'use client'

import Link from 'next/link'
import { useLanguage } from '@/lib/language-context'
import { Shield, FileText, Lock } from 'lucide-react'

export function AppFooter() {
  const { t } = useLanguage()

  return (
    <footer className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Shield className="h-4 w-4" />
            <span>© 2025 CargoExpress Maroc. Tous droits réservés.</span>
          </div>
          
          <div className="flex items-center gap-6">
            <Link 
              href="/cgu.html" 
              target="_blank"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <FileText className="h-4 w-4" />
              <span>{t('legal.cgu')}</span>
            </Link>
            
            <Link 
              href="/politique-confidentialite.html" 
              target="_blank"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Lock className="h-4 w-4" />
              <span>{t('legal.privacy')}</span>
            </Link>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t text-center text-xs text-muted-foreground">
          <p>
            CargoExpress est une plateforme de mise en relation entre expéditeurs et livreurs indépendants.
            Nous ne sommes pas un transporteur et ne sommes pas responsables de l'exécution des transports.
          </p>
          <p className="mt-2">
            <Lock className="h-3 w-3 inline mr-1" />
            Vos données sont protégées conformément à la loi marocaine 09-08
          </p>
        </div>
      </div>
    </footer>
  )
}
