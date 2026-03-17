"use client"

import React from 'react'
import { Shell } from '@/components/layout/Shell'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Search, Filter, Calendar, ChevronRight, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react'
import Link from 'next/link'

const MOCK_HISTORY = [
  { id: '1', name: 'Almond Milk (Organic)', date: 'Oct 24, 2024', verdict: 'safe', brand: 'Silk' },
  { id: '2', name: 'Greek Yogurt (Honey)', date: 'Oct 24, 2024', verdict: 'moderate', brand: 'Chobani' },
  { id: '3', name: 'Granola Bars', date: 'Oct 23, 2024', verdict: 'not recommended', brand: 'Nature Valley' },
  { id: '4', name: 'Peanut Butter', date: 'Oct 22, 2024', verdict: 'not recommended', brand: 'Jif' },
  { id: '5', name: 'Oatmeal Cups', date: 'Oct 21, 2024', verdict: 'safe', brand: 'Quaker' },
  { id: '6', name: 'Chicken Broth', date: 'Oct 20, 2024', verdict: 'safe', brand: 'Pacific Foods' },
]

export default function HistoryPage() {
  return (
    <Shell>
      <div className="space-y-8 animate-in fade-in duration-700">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold font-headline text-accent">Scan History</h1>
            <p className="text-muted-foreground">Revisit your past food safety analyses.</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search products..." className="pl-10" />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </header>

        <div className="space-y-4">
          {MOCK_HISTORY.map((item) => (
            <Link key={item.id} href={`/results/${item.id}`}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer border-muted mb-3">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <VerdictBadge verdict={item.verdict} />
                    <div>
                      <h3 className="font-bold text-accent">{item.name}</h3>
                      <p className="text-xs text-muted-foreground">{item.brand} • {item.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                     <div className="hidden sm:block text-right">
                        <span className={`text-xs font-bold uppercase tracking-widest ${getVerdictTextColor(item.verdict)}`}>
                          {item.verdict}
                        </span>
                     </div>
                     <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="flex justify-center pt-8">
           <Button variant="ghost" className="text-primary font-bold">Load More Scans</Button>
        </div>
      </div>
    </Shell>
  )
}

function VerdictBadge({ verdict }: { verdict: string }) {
  if (verdict === 'safe') return <div className="p-2 bg-green-100 rounded-lg text-green-600"><CheckCircle2 className="w-6 h-6" /></div>
  if (verdict === 'moderate') return <div className="p-2 bg-yellow-100 rounded-lg text-yellow-600"><AlertTriangle className="w-6 h-6" /></div>
  return <div className="p-2 bg-red-100 rounded-lg text-red-600"><XCircle className="w-6 h-6" /></div>
}

function getVerdictTextColor(verdict: string) {
  if (verdict === 'safe') return 'text-green-600'
  if (verdict === 'moderate') return 'text-yellow-600'
  return 'text-red-600'
}