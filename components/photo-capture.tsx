'use client'

import React from "react"

import { useState, useRef } from 'react'
import { Camera, Upload, X, ImageIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Label } from '@/components/ui/label'

interface PhotoCaptureProps {
  onPhotoCapture: (photoUrl: string) => void
  currentPhoto?: string
}

export function PhotoCapture({ onPhotoCapture, currentPhoto }: PhotoCaptureProps) {
  const [showCamera, setShowCamera] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | undefined>(currentPhoto)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        videoRef.current.play()
      }
      setShowCamera(true)
    } catch (error) {
      console.error('Erreur accès caméra:', error)
      alert('Impossible d\'accéder à la caméra. Veuillez vérifier les permissions.')
    }
  }

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
    setShowCamera(false)
  }

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current
      const canvas = canvasRef.current
      
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.drawImage(video, 0, 0)
        const photoUrl = canvas.toDataURL('image/jpeg', 0.8)
        setPreviewUrl(photoUrl)
        onPhotoCapture(photoUrl)
        stopCamera()
      }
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

  if (showCamera) {
    return (
      <Card className="p-4 space-y-4">
        <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            autoPlay
            playsInline
            muted
          />
          <canvas ref={canvasRef} className="hidden" />
        </div>
        <div className="flex gap-2">
          <Button onClick={capturePhoto} className="flex-1">
            <Camera className="mr-2 h-4 w-4" />
            Prendre la photo
          </Button>
          <Button onClick={stopCamera} variant="outline" className="bg-transparent">
            <X className="h-4 w-4" />
          </Button>
        </div>
      </Card>
    )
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
            onClick={startCamera}
            className="h-24 flex flex-col gap-2 bg-transparent"
          >
            <Camera className="h-6 w-6" />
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
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>
      )}
    </div>
  )
}
