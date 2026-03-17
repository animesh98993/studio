"use client"

import React, { useState } from 'react'
import { Shell } from '@/components/layout/Shell'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useToast } from '@/hooks/use-toast'
import { User, ShieldCheck, Heart, Trash2, Plus } from 'lucide-react'

const HEALTH_CONDITIONS = [
  "Diabetes Type 1",
  "Diabetes Type 2",
  "High Blood Pressure",
  "Celiac Disease",
  "Lactose Intolerance",
  "Chronic Kidney Disease"
]

const DIETARY_PREFERENCES = [
  "Vegan",
  "Vegetarian",
  "Gluten-Free",
  "Keto",
  "Paleo",
  "Low Sodium"
]

const COMMON_ALLERGIES = [
  "Peanuts",
  "Tree Nuts",
  "Milk",
  "Eggs",
  "Fish",
  "Shellfish",
  "Soy",
  "Wheat"
]

export default function ProfilePage() {
  const [selectedConditions, setSelectedConditions] = useState(["Diabetes Type 2"])
  const [selectedAllergies, setSelectedAllergies] = useState(["Peanuts"])
  const { toast } = useToast()

  const handleSave = () => {
    toast({
      title: "Profile Updated",
      description: "Your health preferences have been saved securely.",
    })
  }

  const toggleItem = (item: string, list: string[], setter: (val: string[]) => void) => {
    if (list.includes(item)) {
      setter(list.filter(i => i !== item))
    } else {
      setter([...list, item])
    }
  }

  return (
    <Shell>
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <header className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold font-headline text-accent">Your Health Profile</h1>
            <p className="text-muted-foreground">Manage conditions and preferences for personalized analysis.</p>
          </div>
          <Button onClick={handleSave} className="bg-primary text-white">Save Changes</Button>
        </header>

        <div className="grid md:grid-cols-3 gap-8">
           <div className="md:col-span-1 space-y-6">
              <Card>
                <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
                   <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                      <User className="w-12 h-12" />
                   </div>
                   <div>
                      <h3 className="text-xl font-bold">Alex Johnson</h3>
                      <p className="text-sm text-muted-foreground">alex.j@example.com</p>
                   </div>
                   <Button variant="outline" size="sm" className="w-full">Change Password</Button>
                </CardContent>
              </Card>

              <Card className="bg-accent text-white border-none">
                 <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                       <ShieldCheck className="w-5 h-5 text-primary" /> Data Privacy
                    </CardTitle>
                 </CardHeader>
                 <CardContent className="text-sm text-accent-foreground/90">
                    Your health data is encrypted and stored securely. It is only used to provide your personalized food safety analysis.
                 </CardContent>
              </Card>
           </div>

           <div className="md:col-span-2 space-y-6">
              <Card>
                 <CardHeader>
                    <CardTitle className="text-xl font-bold flex items-center gap-2">
                       <Heart className="w-5 h-5 text-red-500" /> Health Conditions
                    </CardTitle>
                    <CardDescription>Select any medical conditions that affect your dietary needs.</CardDescription>
                 </CardHeader>
                 <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {HEALTH_CONDITIONS.map(condition => (
                      <div key={condition} className="flex items-center space-x-2">
                        <Checkbox 
                          id={condition} 
                          checked={selectedConditions.includes(condition)}
                          onCheckedChange={() => toggleItem(condition, selectedConditions, setSelectedConditions)}
                        />
                        <Label htmlFor={condition} className="text-sm font-medium">{condition}</Label>
                      </div>
                    ))}
                 </CardContent>
              </Card>

              <Card>
                 <CardHeader>
                    <CardTitle className="text-xl font-bold flex items-center gap-2">
                       <Plus className="w-5 h-5 text-primary" /> Food Allergies
                    </CardTitle>
                    <CardDescription>Our AI will flag any ingredients that match these selections.</CardDescription>
                 </CardHeader>
                 <CardContent className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {COMMON_ALLERGIES.map(allergy => (
                      <div key={allergy} className="flex items-center space-x-2">
                        <Checkbox 
                          id={allergy} 
                          checked={selectedAllergies.includes(allergy)}
                          onCheckedChange={() => toggleItem(allergy, selectedAllergies, setSelectedAllergies)}
                        />
                        <Label htmlFor={allergy} className="text-sm font-medium">{allergy}</Label>
                      </div>
                    ))}
                 </CardContent>
              </Card>

              <div className="flex justify-end pt-4">
                 <Button onClick={handleSave} size="lg" className="px-12 bg-primary">Save All Preferences</Button>
              </div>
           </div>
        </div>
      </div>
    </Shell>
  )
}