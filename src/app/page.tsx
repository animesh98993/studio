import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ShieldCheck, Scan, CheckCircle2, History, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LandingPage() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg');
  
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-8 h-8 text-primary" />
          <span className="text-2xl font-bold font-headline tracking-tight text-accent">NutriSafe AI</span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-sm font-medium hover:text-primary">Features</Link>
          <Link href="#how-it-works" className="text-sm font-medium hover:text-primary">How it Works</Link>
          <Button asChild variant="ghost" className="text-sm font-medium">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild className="bg-primary text-white hover:bg-primary/90">
            <Link href="/register">Get Started</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl md:text-6xl font-black font-headline text-accent leading-tight">
              Eat with <span className="text-primary underline decoration-4 underline-offset-8">Confidence</span>.
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
              AI-powered personalized food safety analysis. Scan any label and know instantly if it matches your health conditions and allergies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button asChild size="lg" className="h-14 px-8 text-lg bg-accent text-white hover:bg-accent/90">
                <Link href="/register" className="flex items-center gap-2">
                  Start Scanning Now <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-14 px-8 text-lg border-2">
                <Link href="#features">Learn More</Link>
              </Button>
            </div>
          </div>
          <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
            <Image 
              src={heroImg?.imageUrl || ''} 
              alt={heroImg?.description || 'Healthy food'}
              fill
              className="object-cover"
              data-ai-hint="healthy food"
            />
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="bg-white py-24">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
              <h2 className="text-3xl font-bold font-headline text-accent">Intelligent Nutrition Companion</h2>
              <p className="text-muted-foreground">Everything you need to navigate packaged foods safely and healthily.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-12">
              <FeatureCard 
                icon={<Scan className="w-10 h-10 text-primary" />}
                title="AI Label Scanner"
                description="Snap a photo of any nutrition label and our AI instantly extracts ingredients and values."
              />
              <FeatureCard 
                icon={<ShieldCheck className="w-10 h-10 text-primary" />}
                title="Personalized Verdicts"
                description="Analysis tailored to your specific health conditions, allergies, and dietary goals."
              />
              <FeatureCard 
                icon={<History className="w-10 h-10 text-primary" />}
                title="Scan History"
                description="Revisit past scans and track your nutrition choices over time with an interactive log."
              />
            </div>
          </div>
        </section>

        {/* Benefits List */}
        <section className="py-24 container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
             <div className="space-y-6">
                <h2 className="text-3xl font-bold font-headline text-accent">Why NutriSafe AI?</h2>
                <ul className="space-y-4">
                  {[
                    "Instant allergen detection",
                    "Blood sugar impact analysis for diabetics",
                    "Sodium monitoring for heart health",
                    "Clear 'Safe', 'Moderate', or 'Not Recommended' verdicts",
                    "No more squinting at tiny ingredient lists"
                  ].map((benefit, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                      <span className="text-lg text-muted-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
             </div>
             <div className="bg-accent rounded-3xl p-8 text-white space-y-6 shadow-xl">
                <h3 className="text-2xl font-bold">Trusted by Thousands</h3>
                <p className="text-accent-foreground/90 italic">
                  "As a celiac with Type 2 diabetes, grocery shopping used to be a nightmare. NutriSafe changed everything. It's like having a nutritionist in my pocket."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/20" />
                  <div>
                    <p className="font-bold">Sarah Jenkins</p>
                    <p className="text-sm opacity-80">Verified User</p>
                  </div>
                </div>
             </div>
          </div>
        </section>
      </main>

      <footer className="bg-accent text-white py-12">
        <div className="container mx-auto px-6 text-center space-y-6">
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold">NutriSafe AI</span>
          </div>
          <p className="text-accent-foreground/70 max-w-md mx-auto">
            Empowering individuals to make safer, healthier food choices through accessible AI technology.
          </p>
          <div className="pt-6 border-t border-white/10 text-sm opacity-60">
            © 2024 NutriSafe AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-8 rounded-2xl border bg-white shadow-sm hover:shadow-md transition-shadow space-y-4">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-accent">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}