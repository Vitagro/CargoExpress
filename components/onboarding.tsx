'use client'

import { useState } from 'react'
import { Package, Truck, User, Car } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useAuth } from '@/lib/auth-context'
import { useLanguage } from '@/lib/language-context'
import { createUser, createDriver } from '@/lib/storage'
import { useToast } from '@/hooks/use-toast'
import type { VehicleType } from '@/lib/types'
import { DocumentUploader } from '@/components/document-uploader'
import { LanguageSelector } from '@/components/language-selector'

type Role = 'client' | 'driver'

export function Onboarding() {
  const { login } = useAuth()
  const { t } = useLanguage()
  const { toast } = useToast()
  const [step, setStep] = useState<'role' | 'details'>('role')
  const [selectedRole, setSelectedRole] = useState<Role | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    isBusiness: false,
    businessName: '',
    businessTaxId: '',
    billingAddress: '',
    vehicleType: '' as VehicleType | '',
    vehiclePlate: '',
    vehicleColor: '',
    vehicleYear: '',
    licenseNumber: '',
    maxWeight: '',
    maxVolume: '',
  })

  // Email is optional everywhere except for a business account (client or driver) —
  // needed to send invoices.
  const emailRequired = formData.isBusiness
  
  const [documents, setDocuments] = useState({
    cin: '',
    license: '',
    registration: '',
    vehiclePhoto: '',
    driverPhoto: '',
  })

  const handleRoleSelect = (role: Role) => {
    setSelectedRole(role)
    setStep('details')
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = () => {
    if (!formData.name || !formData.phone) {
      toast({
        title: t('errors.error'),
        description: t('errors.fillRequired'),
        variant: 'destructive',
      })
      return
    }

    if (emailRequired && !formData.email) {
      toast({
        title: t('errors.error'),
        description: t('errors.fillRequired'),
        variant: 'destructive',
      })
      return
    }

    if (formData.isBusiness && (!formData.businessName || !formData.billingAddress)) {
      toast({
        title: t('errors.error'),
        description: "Merci de renseigner la raison sociale et l'adresse de facturation.",
        variant: 'destructive',
      })
      return
    }

    if (selectedRole === 'driver') {
      if (!formData.vehicleType || !formData.vehiclePlate || !formData.vehicleColor || 
          !formData.vehicleYear || !formData.licenseNumber || !formData.maxWeight || !formData.maxVolume) {
        toast({
          title: t('errors.error'),
          description: t('errors.fillVehicle'),
          variant: 'destructive',
        })
        return
      }
      
      if (!documents.cin || !documents.license || !documents.registration || !documents.vehiclePhoto || !documents.driverPhoto) {
        toast({
          title: t('errors.error'),
          description: t('errors.uploadDocuments'),
          variant: 'destructive',
        })
        return
      }

      const newDriver = createDriver({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        role: 'driver',
        isBusiness: formData.isBusiness,
        businessName: formData.isBusiness ? formData.businessName : undefined,
        businessTaxId: formData.isBusiness ? formData.businessTaxId : undefined,
        billingAddress: formData.isBusiness ? formData.billingAddress : undefined,
        vehicleType: formData.vehicleType as VehicleType,
        vehiclePlate: formData.vehiclePlate,
        vehicleColor: formData.vehicleColor,
        vehicleYear: parseInt(formData.vehicleYear),
        licenseNumber: formData.licenseNumber,
        isAvailable: false,
        maxWeight: parseFloat(formData.maxWeight),
        maxVolume: parseFloat(formData.maxVolume),
      })

      login(newDriver)
    } else {
      const newUser = createUser({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        role: 'client',
        isBusiness: formData.isBusiness,
        businessName: formData.isBusiness ? formData.businessName : undefined,
        businessTaxId: formData.isBusiness ? formData.businessTaxId : undefined,
        billingAddress: formData.isBusiness ? formData.billingAddress : undefined,
      })

      login(newUser)
    }

    toast({
      title: t('success.welcome'),
      description: t('success.accountCreated'),
    })
  }

  if (step === 'role') {
    return (
      <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden bg-gradient-to-br from-primary/5 via-background to-background">
        <div className="absolute top-4 right-4 z-20">
          <LanguageSelector />
        </div>
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle,hsl(var(--primary)) 1.5px,transparent 1.5px)",
            backgroundSize: "26px 26px",
          }} />
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: "rgba(245,158,11,0.10)", filter: "blur(64px)" }} />

        <div className="relative w-full max-w-4xl space-y-8 animate-slide-up">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-2 shadow-lg shadow-primary/25"
              style={{ background: "linear-gradient(135deg,#6366f1,#818cf8)" }}>
              <Package className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-balance bg-gradient-to-r from-primary via-primary/80 to-primary bg-clip-text text-transparent">
              {t('onboarding.welcome')}
            </h1>
            <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
              {t('onboarding.subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card
              className="cursor-pointer transition-all hover:shadow-xl hover:border-primary hover:scale-[1.02] hover:shadow-primary/10 group"
              onClick={() => handleRoleSelect('client')}
            >
              <CardHeader className="text-center pb-4">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 mb-4 mx-auto group-hover:from-primary/20 group-hover:to-primary/10 transition-colors">
                  <Package className="h-10 w-10 text-primary" />
                </div>
                <CardTitle className="text-2xl text-balance font-bold">{t('onboarding.sender')}</CardTitle>
                <CardDescription className="text-pretty">
                  {t('onboarding.senderDesc')}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                  <p className="text-pretty">{t('onboarding.feature1')}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                  <p className="text-pretty">{t('onboarding.feature2')}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                  <p className="text-pretty">{t('onboarding.feature3')}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                  <p className="text-pretty">{t('onboarding.feature4')}</p>
                </div>
              </CardContent>
            </Card>

            <Card
              className="cursor-pointer transition-all hover:shadow-xl hover:scale-[1.02] group"
              style={{ borderColor: "transparent" }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#f59e0b")}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "transparent")}
              onClick={() => handleRoleSelect('driver')}
            >
              <CardHeader className="text-center pb-4">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-4 mx-auto transition-colors"
                  style={{ background: "linear-gradient(135deg,rgba(245,158,11,0.14),rgba(245,158,11,0.06))" }}>
                  <Truck className="h-10 w-10" style={{ color: "#f59e0b" }} />
                </div>
                <CardTitle className="text-2xl text-balance font-bold">{t('onboarding.driver')}</CardTitle>
                <CardDescription className="text-pretty">
                  {t('onboarding.driverDesc')}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "#f59e0b" }} />
                  <p className="text-pretty">{t('onboarding.driverFeature1')}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "#f59e0b" }} />
                  <p className="text-pretty">{t('onboarding.driverFeature2')}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "#f59e0b" }} />
                  <p className="text-pretty">{t('onboarding.driverFeature3')}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "#f59e0b" }} />
                  <p className="text-pretty">{t('onboarding.driverFeature4')}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-background to-accent/10">
      <div className="absolute top-4 right-4 z-20">
        <LanguageSelector />
      </div>
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-2xl text-balance">
            {selectedRole === 'client' ? t('onboarding.create.sender') : t('onboarding.create.driver')}
          </CardTitle>
          <CardDescription className="text-pretty">
            {t('onboarding.enterInfo')}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">{t('form.fullName')} *</Label>
              <Input
                id="name"
                placeholder={t('form.fullNamePlaceholder')}
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">{t('form.email')} {emailRequired ? '*' : '(facultatif)'}</Label>
              <Input
                id="email"
                type="email"
                placeholder={t('form.emailPlaceholder')}
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="phone">{t('form.phone')} *</Label>
              <Input
                id="phone"
                type="tel"
                placeholder={t('form.phonePlaceholder')}
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="isBusiness"
              className="h-4 w-4 rounded border-gray-300"
              checked={formData.isBusiness}
              onChange={(e) => setFormData((prev) => ({ ...prev, isBusiness: e.target.checked }))}
            />
            <Label htmlFor="isBusiness" className="cursor-pointer font-normal">
              Je m'inscris en tant qu'entreprise (email professionnel requis)
            </Label>
          </div>

          {formData.isBusiness && (
            <div className="pt-2 border-t pt-4">
              <h3 className="font-semibold mb-4 text-balance">Informations de facturation</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="businessName">Raison sociale *</Label>
                  <Input
                    id="businessName"
                    placeholder="Nom de l'entreprise"
                    value={formData.businessName}
                    onChange={(e) => handleInputChange('businessName', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="businessTaxId">ICE / identifiant fiscal</Label>
                  <Input
                    id="businessTaxId"
                    placeholder="000000000000000"
                    value={formData.businessTaxId}
                    onChange={(e) => handleInputChange('businessTaxId', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="billingAddress">Adresse de facturation *</Label>
                  <Input
                    id="billingAddress"
                    placeholder="Rue, ville, code postal"
                    value={formData.billingAddress}
                    onChange={(e) => handleInputChange('billingAddress', e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {selectedRole === 'driver' && (
            <>
              <div className="pt-4 border-t">
                <h3 className="font-semibold mb-4 text-balance">{t('form.vehicleInfo')}</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="vehicleType">{t('form.vehicleType')} *</Label>
                    <Select 
                      value={formData.vehicleType} 
                      onValueChange={(value) => handleInputChange('vehicleType', value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder={t('form.chooseVehicle')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="triporteur">{t('vehicle.tricycle')}</SelectItem>
                        <SelectItem value="honda">{t('vehicle.honda')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="vehiclePlate">{t('form.licensePlate')} *</Label>
                    <Input
                      id="vehiclePlate"
                      placeholder="TR-123-AB"
                      value={formData.vehiclePlate}
                      onChange={(e) => handleInputChange('vehiclePlate', e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="vehicleColor">{t('form.color')} *</Label>
                    <Input
                      id="vehicleColor"
                      placeholder={t('form.colorPlaceholder')}
                      value={formData.vehicleColor}
                      onChange={(e) => handleInputChange('vehicleColor', e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="vehicleYear">{t('form.year')} *</Label>
                    <Input
                      id="vehicleYear"
                      type="number"
                      placeholder="2022"
                      value={formData.vehicleYear}
                      onChange={(e) => handleInputChange('vehicleYear', e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="maxWeight">{t('form.maxWeight')} *</Label>
                    <Input
                      id="maxWeight"
                      type="number"
                      placeholder="200"
                      value={formData.maxWeight}
                      onChange={(e) => handleInputChange('maxWeight', e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="maxVolume">{t('form.maxVolume')} *</Label>
                    <Input
                      id="maxVolume"
                      type="number"
                      step="0.1"
                      placeholder="1.5"
                      value={formData.maxVolume}
                      onChange={(e) => handleInputChange('maxVolume', e.target.value)}
                    />
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="licenseNumber">{t('form.licenseNumber')} *</Label>
                    <Input
                      id="licenseNumber"
                      placeholder="MA123456"
                      value={formData.licenseNumber}
                      onChange={(e) => handleInputChange('licenseNumber', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <h3 className="font-semibold mb-4 text-balance">{t('form.requiredDocuments')}</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <DocumentUploader
                    label={t('form.driverPhoto')}
                    documentType="driverPhoto"
                    onUpload={(base64) => setDocuments(prev => ({ ...prev, driverPhoto: base64 }))}
                    currentDocument={documents.driverPhoto}
                    required
                  />

                  <DocumentUploader
                    label={t('form.cin')}
                    documentType="cin"
                    onUpload={(base64) => setDocuments(prev => ({ ...prev, cin: base64 }))}
                    currentDocument={documents.cin}
                    required
                  />

                  <DocumentUploader
                    label={t('form.driverLicense')}
                    documentType="license"
                    onUpload={(base64) => setDocuments(prev => ({ ...prev, license: base64 }))}
                    currentDocument={documents.license}
                    required
                  />

                  <DocumentUploader
                    label={t('form.registration')}
                    documentType="registration"
                    onUpload={(base64) => setDocuments(prev => ({ ...prev, registration: base64 }))}
                    currentDocument={documents.registration}
                    required
                  />

                  <DocumentUploader
                    label={t('form.vehiclePhoto')}
                    documentType="vehiclePhoto"
                    onUpload={(base64) => setDocuments(prev => ({ ...prev, vehiclePhoto: base64 }))}
                    currentDocument={documents.vehiclePhoto}
                    required
                  />
                </div>
              </div>
            </>
          )}

          <div className="flex gap-4 pt-4">
            <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setStep('role')}>
              {t('back')}
            </Button>
            <Button className="flex-1" onClick={handleSubmit}>
              {t('form.createAccount')}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
