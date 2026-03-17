"use client"

import React, { useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Shell } from '@/components/layout/Shell'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  ArrowLeft, 
  Share2, 
  Info,
  ShieldCheck,
  Zap,
  Flame
} from 'lucide-react'
import { analyzeFoodSafety, AnalyzeFoodSafetyOutput } from '@/ai/flows/personalized-food-safety-analysis'
import { FoodLabelDataExtractionOutput } from '@/ai/flows/food-label-data-extraction'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'

export default function ResultPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  
  const [analysis, setAnalysis] = useState<AnalyzeFoodSafetyOutput | null>(null)
  const [labelData, setLabelData] = useState<FoodLabelDataExtractionOutput | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const dataStr = searchParams.get('data')
    if (dataStr) {
      try {
        const parsedData = JSON.parse(decodeURIComponent(dataStr)) as FoodLabelDataExtractionOutput
        setLabelData(parsedData)
        
        // Trigger safety analysis
        performSafetyAnalysis(parsedData)
      } catch (e) {
        console.error("Failed to parse label data", e)
      }
    }
  }, [searchParams])

  const performSafetyAnalysis = async (data: FoodLabelDataExtractionOutput) => {
    try {
      const result = await analyzeFoodSafety({
        foodLabelData: {
          ingredients: data.ingredients.join(', '),
          nutritionalInfo: JSON.stringify(data.nutritionalInformation)
        },
        userHealthProfile: {
          healthConditions: ['Diabetes Type 2'],
          dietaryPreferences: ['Nut Allergy']
        }
      })
      setAnalysis(result)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  const getVerdictStyles = (verdict: string) => {
    switch (verdict) {
      case 'safe': return { bg: 'bg-green-500', text: 'text-green-500', icon: CheckCircle2, label: 'Safe to Consume' }
      case 'moderate': return { bg: 'bg-yellow-500', text: 'text-yellow-500', icon: AlertTriangle, label: 'Moderate Consumption' }
      case 'not recommended': return { bg: 'bg-red-500', text: 'text-red-500', icon: XCircle, label: 'Not Recommended' }
      default: return { bg: 'bg-gray-500', text: 'text-gray-500', icon: Info, label: 'Unknown' }
    }
  }

  if (loading) {
    return (
      <Shell>
        <div className="space-y-6 max-w-2xl mx-auto">
          <Skeleton className="h-12 w-48" />
          <Skeleton className="h-64 w-full" />
          <div className="grid grid-cols-2 gap-4">
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-32 w-full" />
          </div>
        </div>
      </Shell>
    )
  }

  const styles = getVerdictStyles(analysis?.safetyVerdict || '')
  const Icon = styles.icon

  return (
    <Shell>
      <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-12">
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => router.back()}>
            <ArrowLeft className="w-5 h-5 mr-2" /> Back
          </Button>
          <Button variant="outline" size="icon">
            <Share2 className="w-4 h-4" />
          </Button>
        </div>

        {/* Big Verdict Header */}
        <Card className={`overflow-hidden border-t-8 ${styles.bg.replace('bg-', 'border-')}`}>
          <CardContent className="p-8 text-center space-y-6">
             <div className="flex justify-center">
                <div className={`p-4 rounded-full ${styles.bg} text-white`}>
                   <Icon className="w-12 h-12" />
                </div>
             </div>
             <div className="space-y-2">
                <h1 className={`text-4xl font-black ${styles.text}`}>{styles.label}</h1>
                <p className="text-xl font-medium text-accent px-4">{analysis?.explanation}</p>
             </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
           {/* Warnings Section */}
           <Card className="border-red-100 bg-red-50/30">
              <CardHeader>
                 <CardTitle className="text-lg font-bold flex items-center gap-2 text-red-700">
                    <AlertTriangle className="w-5 h-5" /> Warnings & Alerts
                 </CardTitle>
              </CardHeader>
              <CardContent>
                 <ul className="space-y-3">
                    {analysis?.warnings.map((warning, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-red-900 font-medium bg-white/60 p-2 rounded-lg border border-red-100">
                         <Zap className="w-4 h-4 flex-shrink-0 mt-0.5 text-red-600" />
                         {warning}
                      </li>
                    ))}
                 </ul>
              </CardContent>
           </Card>

           {/* Nutritional Highlights */}
           <Card>
              <CardHeader>
                 <CardTitle className="text-lg font-bold flex items-center gap-2 text-accent">
                    <ShieldCheck className="w-5 h-5 text-primary" /> Key Nutrients
                 </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                 <NutrientTile icon={<Flame className="w-4 h-4 text-orange-500" />} label="Calories" value={labelData?.nutritionalInformation.calories || 'N/A'} />
                 <NutrientTile icon={<Zap className="w-4 h-4 text-yellow-500" />} label="Sodium" value={labelData?.nutritionalInformation.sodium || 'N/A'} />
                 <NutrientTile icon={<Info className="w-4 h-4 text-blue-500" />} label="Sugars" value={labelData?.nutritionalInformation.totalSugars || 'N/A'} />
                 <NutrientTile icon={<Info className="w-4 h-4 text-green-500" />} label="Protein" value={labelData?.nutritionalInformation.protein || 'N/A'} />
              </CardContent>
           </Card>
        </div>

        {/* Detailed Ingredients */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-bold text-accent">Full Ingredients List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
               {labelData?.ingredients.map((ing, i) => (
                 <Badge key={i} variant="secondary" className="px-3 py-1 bg-muted text-xs font-normal">
                    {ing}
                 </Badge>
               ))}
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-4">
          <Button variant="outline" className="flex-1" onClick={() => router.push('/dashboard')}>Done</Button>
          <Button className="flex-1 bg-accent" onClick={() => router.push('/scan')}>New Scan</Button>
        </div>
      </div>
    </Shell>
  )
}

function NutrientTile({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="p-3 bg-muted/40 rounded-xl space-y-1">
      <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
        {icon} {label}
      </div>
      <div className="text-lg font-bold text-accent">{value}</div>
    </div>
  )
}