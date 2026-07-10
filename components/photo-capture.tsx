'use client'

import React from "react"

import { useRef, useState } from 'react'
import { Camera as CameraIcon, Upload, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera'
import { Capacitor } from '@capacitor/core'

interface PhotoCaptureProps {
  onPhotoCapture: (photoUrl: string) => void
  currentPhoto?: string
}

export function PhotoCapture({ onPhotoCapture, currentPhoto }: PhotoCaptureProps) {
  const [previewUrl, setPreviewUrl] = useState<string | undefined>(currentPhoto)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const takePhoto = async () => {
    // Native camera on Android/iOS handles the permission prompt itself — far more
    // reliable than requesting a live getUserMedia() video stream inside the WebView,
    // which Android's WebView does not reliably grant camera access to.
    if (Capacitor.isNativePlatform()) {
      try {
        const photo = await Camera.getPhoto({
          quality: 80,
          resultType: CameraResultType.DataUrl,
          source: CameraSource.Camera,
        })
        if (photo.dataUrl) {
          setPreviewUrl(photo.dataUrl)
          onPhotoCapture(photo.dataUrl)
        }
      } catch (error) {
        // User cancelled or permission denied — nothing to show, matches native camera UX
        console.error('Erreur accès caméra:', error)
      }
    } else {
      // Plain browser (desktop dev/preview) — fall back to the file input's camera capture
      fileInputRef.current?.click()
    }
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const result = reader.result as string
        setPreviewUrl(result)
        onPhotoCapture(result)
      }
      reader.readAsDataURL(file)
    }
  }

  const removePhoto = () => {
    setPreviewUrl(undefined)
    onPhotoCapture('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="space-y-2">
      <Label>Photo de la marchandise (optionnel)</Label>

      {previewUrl ? (
        <Card className="relative p-2">
          <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
            <img
              src={previewUrl || "/placeholder.svg"}
              alt="Marchandise"
              className="w-full h-full object-cover"
            />
          </div>
          <Button
            onClick={removePhoto}
            variant="destructive"
            size="sm"
            className="absolute top-4 right-4"
          >
            <X className="h-4 w-4" />
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-2 gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={takePhoto}
            className="h-24 flex flex-col gap-2 bg-transparent"
          >
            <CameraIcon className="h-6 w-6" />
            <span className="text-sm">Prendre photo</span>
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={() => fileInputRef.current?.click()}
            className="h-24 flex flex-col gap-2 bg-transparent"
          >
            <Upload className="h-6 w-6" />
            <span className="text-sm">Charger fichier</span>
          </Button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>
      )}
    </div>
  )
}
