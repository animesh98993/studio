"use client"

import React, { useState, useEffect } from 'react'
import { Shell } from '@/components/layout/Shell'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Scan, History, ArrowRight, ShieldAlert, CheckCircle2, AlertTriangle, AlertCircle } from 'lucide-react'
import Link from 'next/link'

// Mock data for initial state
const MOCK_RECENT_SCANS = [
  { id: '1', name: 'Almond Milk (Organic)', date: '2 hours ago', verdict: 'safe' },
  { id: '2', name: 'Greek Yogurt (Honey)', date: '5 hours ago', verdict: 'moderate' },
  { id: '3', name: 'Granola Bars', date: 'Yesterday', verdict: 'not recommended' },
]

export default function Dashboard() {
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <Shell>
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <header>
          <h1 className="text-3xl font-bold font-headline text-accent">Welcome back, Alex</h1>
          <p className="text-muted-foreground">Ready to check your food safety today?</p>
        </header>

        {/* Quick Action: Scan */}
        <Card className="bg-primary text-white border-none shadow-xl overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
            <Scan className="w-32 h-32" />
          </div>
          <CardContent className="p-8 space-y-6 relative z-10">
            <div className="space-y-2">
              <h2 className="text-3xl font-black">Scan New Label</h2>
              <p className="text-primary-foreground/80 max-w-md">
                Get an instant, personalized safety analysis for any food product label.
              </p>
            </div>
            <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 font-bold px-8">
              <Link href="/scan" className="flex items-center gap-2">
                <Scan className="w-5 h-5" /> Start Scanning
              </Link>
            </Button>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Recent Scans */}
          <Card className="shadow-sm border-muted">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xl font-bold text-accent">Recent Scans</CardTitle>
              <Button variant="ghost" size="sm" asChild className="text-primary hover:text-primary/80">
                <Link href="/history" className="flex items-center gap-1">
                  View all <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {MOCK_RECENT_SCANS.map((scan) => (
                <div key={scan.id} className="flex items-center justify-between p-3 rounded-xl border border-muted hover:bg-muted/50 transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <VerdictIcon verdict={scan.verdict} />
                    <div>
                      <p className="font-semibold text-sm">{scan.name}</p>
                      <p className="text-xs text-muted-foreground">{scan.date}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Health Profile Status */}
          <Card className="shadow-sm border-muted">
             <CardHeader>
               <CardTitle className="text-xl font-bold text-accent">Your Health Profile</CardTitle>
               <CardDescription>2 active conditions tracked</CardDescription>
             </CardHeader>
             <CardContent className="space-y-6">
                <div className="flex flex-wrap gap-2">
                   <div className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-semibold">Diabetes Type 2</div>
                   <div className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-semibold">Nut Allergy</div>
                </div>
                <div className="p-4 bg-muted/30 rounded-xl space-y-3">
                   <div className="flex items-center gap-2 text-sm">
                      <ShieldAlert className="w-4 h-4 text-orange-500" />
                      <span>Analysis prioritizes <strong>Sugar</strong> and <strong>Allergens</strong>.</span>
                   </div>
                </div>
                <Button variant="outline" asChild className="w-full">
                  <Link href="/profile">Update Profile</Link>
                </Button>
             </CardContent>
          </Card>
        </div>
      </div>
    </Shell>
  )
}

function VerdictIcon({ verdict }: { verdict: string }) {
  if (verdict === 'safe') return <CheckCircle2 className="w-6 h-6 text-green-500" />
  if (verdict === 'moderate') return <AlertTriangle className="w-6 h-6 text-yellow-500" />
  return <AlertCircle className="w-6 h-6 text-red-500" />
}