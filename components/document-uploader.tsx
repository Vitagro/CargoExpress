'use client'

import React from "react"

import { useState, useRef } from 'react'
import { Upload, Camera, FileText, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { useToast } from '@/hooks/use-toast'

interface DocumentUploaderProps {
  label: string
  documentType: string
  onUpload: (base64: string) => void
  currentDocument?: string
  required?: boolean
}

export function DocumentUploader({ 
  label, 
  documentType, 
  onUpload, 
  currentDocument,
  required = true 
}: DocumentUploaderProps) {
  const [preview, setPreview] = useState<string>(currentDocument || '')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)
  const { toast } = useToast()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, source: 'file' | 'camera') => {
    const file = e.target.files?.[0]
    if (!file) return

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: 'Erreur',
        description: 'Le fichier est trop volumineux (max 5MB)',
        variant: 'destructive',
      })
      return
    }

    // Check file type
    if (!file.type.startsWith('image/')) {
      toast({
        title: 'Erreur',
        description: 'Veuillez sélectionner une image',
        variant: 'destructive',
      })
      return
    }

    const reader = new FileReader()
    reader.onloadend = () => {
      const base64 = reader.result as string
      setPreview(base64)
      onUpload(base64)
      toast({
        title: 'Succès',
        description: 'Document téléchargé avec succès',
      })
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="space-y-2">
      <Label className="flex items-center gap-2">
        <FileText className="h-4 w-4" />
        {label} {required && <span className="text-destructive">*</span>}
      </Label>
      
      {preview ? (
        <Card className="relative overflow-hidden">
          <img 
            src={preview || "/placeholder.svg"} 
            alt={label}
            className="w-full h-48 object-cover"
          />
          <div className="absolute top-2 right-2 bg-accent text-accent-foreground p-2 rounded-full">
            <Check className="h-4 w-4" />
          </div>
          <div className="p-2 flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 bg-transparent"
            >
              <Upload className="h-4 w-4 mr-2" />
              Changer
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => cameraInputRef.current?.click()}
              className="flex-1 bg-transparent"
            >
              <Camera className="h-4 w-4 mr-2" />
              Photo
            </Button>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-2 gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => fileInputRef.current?.click()}
            className="h-32 flex-col gap-2 bg-transparent"
          >
            <Upload className="h-8 w-8 text-muted-foreground" />
            <span className="text-sm">Télécharger</span>
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => cameraInputRef.current?.click()}
            className="h-32 flex-col gap-2 bg-transparent"
          >
            <Camera className="h-8 w-8 text-muted-foreground" />
            <span className="text-sm">Prendre une photo</span>
          </Button>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={(e) => handleFileChange(e, 'file')}
        className="hidden"
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={(e) => handleFileChange(e, 'camera')}
        className="hidden"
      />
    </div>
  )
}
