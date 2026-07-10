'use client'

import { useEffect, useState } from 'react'
import { Car, User, Menu, LogOut, History } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { AuthProvider, useAuth } from '@/lib/auth-context'
import { useLanguage } from '@/lib/language-context'
import { Onboarding } from '@/components/onboarding'
import { ClientView } from '@/components/client-view'
import { DriverView } from '@/components/driver-view'
import { initializeDemoData } from '@/lib/storage'
import { Toaster } from '@/components/ui/toaster'
import { LanguageSelector } from '@/components/language-selector'
import { AppFooter } from '@/components/app-footer'

function AppContent() {
  const { user, logout, isLoading } = useAuth()
  const { t } = useLanguage()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    initializeDemoData()
  }, [])

  if (!mounted || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  if (!user) {
    return <Onboarding />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/80 shadow-sm">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-lg shadow-primary/20">
              <Car className="h-6 w-6" />
            </div>
            <h1 className="text-xl font-bold text-balance bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              {t('app.title')}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <LanguageSelector />
            <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary/10 transition-colors">
                <Avatar className="ring-2 ring-primary/20">
                  <AvatarFallback className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground font-semibold">
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 bg-background/95 backdrop-blur-xl">
              <DropdownMenuLabel>
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none text-balance">{user.name}</p>
                  <p className="text-xs leading-none text-muted-foreground text-pretty">{user.email}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer">
                <User className="mr-2 h-4 w-4" />
                <span>{t('menu.profile')}</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <History className="mr-2 h-4 w-4" />
                <span>{t('menu.history')}</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={logout} className="cursor-pointer text-destructive focus:text-destructive">
                <LogOut className="mr-2 h-4 w-4" />
                <span>{t('menu.logout')}</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          </div>
        </div>
      </header>

      <main className="container max-w-4xl mx-auto p-4 py-8">
        <Tabs defaultValue="client" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8 p-1 h-auto bg-muted/50 backdrop-blur-sm">
            <TabsTrigger 
              value="client" 
              className="flex items-center gap-2 data-[state=active]:bg-background data-[state=active]:shadow-md rounded-lg py-3"
            >
              <User className="h-5 w-5" />
              <span className="font-semibold">{t('tabs.sender')}</span>
            </TabsTrigger>
            <TabsTrigger 
              value="driver" 
              className="flex items-center gap-2 data-[state=active]:bg-background data-[state=active]:shadow-md rounded-lg py-3"
            >
              <Car className="h-5 w-5" />
              <span className="font-semibold">{t('tabs.driver')}</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="client" className="mt-0">
            <ClientView />
          </TabsContent>

          <TabsContent value="driver" className="mt-0">
            <DriverView />
          </TabsContent>
        </Tabs>
      </main>

      <AppFooter />
    </div>
  )
}

export default function Page() {
  return (
    <AuthProvider>
      <AppContent />
      <Toaster />
    </AuthProvider>
  )
}
