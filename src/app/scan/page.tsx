"use client"

import React, { useState, useRef } from 'react'
import { Shell } from '@/components/layout/Shell'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Camera, Upload, Loader2, X, RefreshCcw } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { extractFoodLabelData } from '@/ai/flows/food-label-data-extraction'
import { useToast } from '@/hooks/use-toast'

export default function ScanPage() {
  const [image, setImage] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()
  const { toast } = useToast()

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setImage(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleScan = async () => {
    if (!image) return

    setIsProcessing(true)
    try {
      // In a real app, we'd store the image or pass it to our AI flow
      const result = await extractFoodLabelData({ photoDataUri: image })
      
      // Navigate to results page with mock ID
      // Realistically we'd save this to Firestore first
      router.push(`/results/new?data=${encodeURIComponent(JSON.stringify(result))}&img=${encodeURIComponent(image)}`)
    } catch (error) {
      console.error(error)
      toast({
        title: "Scan failed",
        description: "Could not analyze the label. Please try again with a clearer photo.",
        variant: "destructive"
      })
      setIsProcessing(false)
    }
  }

  const reset = () => {
    setImage(null)
    setIsProcessing(false)
  }

  return (
    <Shell>
      <div className="max-w-xl mx-auto space-y-8 animate-in fade-in duration-500">
        <header className="text-center space-y-2">
          <h1 className="text-3xl font-bold font-headline text-accent">Label Scanner</h1>
          <p className="text-muted-foreground">Position the nutrition facts label within the frame</p>
        </header>

        <Card className="overflow-hidden border-dashed border-2 bg-muted/30">
          <CardContent className="p-0">
            {image ? (
              <div className="relative aspect-[3/4] w-full">
                <Image src={image} alt="Label scan" fill className="object-contain" />
                {!isProcessing && (
                  <Button 
                    variant="destructive" 
                    size="icon" 
                    className="absolute top-4 right-4 rounded-full"
                    onClick={reset}
                  >
                    <X className="w-5 h-5" />
                  </Button>
                )}
              </div>
            ) : (
              <div 
                className="aspect-[3/4] flex flex-col items-center justify-center p-12 space-y-4 cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="p-6 bg-white rounded-full shadow-sm text-primary">
                  <Camera className="w-12 h-12" />
                </div>
                <div className="text-center">
                  <p className="font-bold text-accent">Take a photo</p>
                  <p className="text-xs text-muted-foreground">or tap to upload from gallery</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept="image/*" 
          onChange={handleFileUpload}
          capture="environment"
        />

        <div className="space-y-4">
          {image ? (
            <Button 
              className="w-full h-14 text-lg font-bold bg-primary text-white" 
              onClick={handleScan}
              disabled={isProcessing}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin mr-2" />
                  Analyzing Label...
                </>
              ) : (
                <>
                  Analyze This Product
                </>
              )}
            </Button>
          ) : (
            <div className="flex gap-4">
              <Button 
                variant="outline" 
                className="flex-1 h-14 font-bold border-2"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="w-5 h-5 mr-2" /> Upload
              </Button>
              <Button 
                className="flex-1 h-14 font-bold bg-accent"
                onClick={() => fileInputRef.current?.click()}
              >
                <Camera className="w-5 h-5 mr-2" /> Camera
              </Button>
            </div>
          )}
        </div>

        {isProcessing && (
          <div className="text-center p-4 rounded-xl bg-primary/10 space-y-2 animate-pulse">
            <p className="text-sm font-medium text-primary">Our AI is extracting nutrients and ingredients...</p>
          </div>
        )}
      </div>
    </Shell>
  )
}