"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Phone, 
  PhoneForwarded, 
  Clock, 
  Users, 
  Building2, 
  Stethoscope, 
  Gavel, 
  Utensils, 
  Home, 
  ArrowRight, 
  Zap,
  Shield,
  BarChart3,
  Headphones,
  Sparkles
} from "lucide-react";

function PhoneAnimation() {
  return (
    <div className="relative w-64 h-80 mx-auto">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent rounded-3xl blur-3xl" />
      <div className="relative bg-zinc-900 border border-zinc-800 rounded-3xl p-4 h-full flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
            <span className="text-xs text-zinc-400">OnCallClerk</span>
          </div>
          <div className="text-xs text-zinc-500">AI</div>
        </div>
        
        <div className="flex-1 flex flex-col justify-center items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center animate-bounce" style={{ animationDuration: '2s' }}>
            <PhoneForwarded className="w-8 h-8 text-primary" />
          </div>
          
          <div className="text-center">
            <p className="text-sm font-medium text-white">Incoming Call</p>
            <p className="text-xs text-zinc-500">+1 (555) 123-4567</p>
          </div>
          
          <div className="w-full space-y-2">
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span>Identifying caller...</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span>Retrieving context...</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span className="text-emerald-400">Answering: &quot;Hello, how can I help?&quot;</span>
            </div>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-zinc-800">
          <div className="flex justify-between text-xs text-zinc-500">
            <span>Duration</span>
            <span className="text-zinc-300 font-mono">02:34</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={`py-20 px-4 md:px-8 max-w-7xl mx-auto ${className}`}>
      {children}
    </section>
  );
}

function SectionHeader({ 
  title, 
  subtitle 
}: { 
  title: string; 
  subtitle?: string;
}) {
  return (
    <div className="text-center mb-16">
      {subtitle && (
        <p className="text-primary font-medium mb-4 text-sm tracking-wide uppercase">{subtitle}</p>
      )}
      <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-balance">{title}</h2>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Phone className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg">OnCallClerk</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="hidden md:flex">Features</Button>
            <Button variant="ghost" size="sm" className="hidden md:flex">Pricing</Button>
            <Button size="sm">Start Free</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <Section className="pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <Badge variant="secondary" className="mb-6">
              <Sparkles className="w-3 h-3 mr-1" />
              AI-Powered Receptionist
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight mb-6 text-balance">
              Every missed call is a lost customer.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
              Your AI phone agent never sleeps, never misses a call, and costs a fraction of a human receptionist.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="text-base">
                Start Free
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button size="lg" variant="outline" className="text-base">
                See Live Demo
              </Button>
            </div>
          </div>
          
          <div className="relative">
            <PhoneAnimation />
          </div>
        </div>
      </Section>

      {/* Social Proof Bar */}
      <div className="border-y border-border/40 bg-card/30">
        <Section className="py-8">
          <p className="text-center text-sm text-muted-foreground mb-6">
            Trusted by businesses nationwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-50">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Building2 className="w-5 h-5" />
              <span>Local Clinics</span>
            </div>
            <div className="flex items-center gap-2 text-sm font-medium">
              <Stethoscope className="w-5 h-5" />
              <span>Medical Practices</span>
            </div>
            <div className="flex items-center gap-2 text-sm font-medium">
              <Gavel className="w-5 h-5" />
              <span>Law Offices</span>
            </div>
            <div className="flex items-center gap-2 text-sm font-medium">
              <Home className="w-5 h-5" />
              <span>Real Estate</span>
            </div>
            <div className="flex items-center gap-2 text-sm font-medium">
              <Utensils className="w-5 h-5" />
              <span>Restaurants</span>
            </div>
          </div>
        </Section>
      </div>

      {/* Problem Section */}
      <Section>
        <SectionHeader 
          title="Phone calls keep small businesses stuck"
          subtitle="The Problem"
        />
        
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="bg-card/50 border-border/60">
            <CardContent className="pt-6">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center mb-4">
                <Phone className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Lost customers</h3>
              <p className="text-muted-foreground">
                75% of customers won&apos;t call back after a missed connection. Every unanswered call is revenue walking out the door.
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-card/50 border-border/60">
            <CardContent className="pt-6">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-amber-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Receptionist costs</h3>
              <p className="text-muted-foreground">
                Hiring a full-time receptionist costs $40,000+ annually. Most small businesses can&apos;t justify that expense.
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-card/50 border-border/60">
            <CardContent className="pt-6">
              <div className="w-12 h-12 rounded-xl bg-zinc-500/10 flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-zinc-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">After-hours gap</h3>
              <p className="text-muted-foreground">
                Nights, weekends, and holidays are when emergencies happen. Without 24/7 coverage, you&apos;re invisible when it matters most.
              </p>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Features Section */}
      <Section className="bg-card/20">
        <SectionHeader 
          title="Your never-sleeping receptionist"
          subtitle="Features"
        />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="bg-card/50 border-border/60 hover:border-primary/30 transition-colors">
            <CardContent className="pt-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <PhoneForwarded className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Never misses a call</h3>
              <p className="text-muted-foreground">
                Every call gets answered, 24/7/365. No voicemail, no waiting, no lost opportunities.
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-card/50 border-border/60 hover:border-primary/30 transition-colors">
            <CardContent className="pt-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Answers instantly</h3>
              <p className="text-muted-foreground">
                No hold music, no transfers. Your AI greets callers and handles inquiries immediately.
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-card/50 border-border/60 hover:border-primary/30 transition-colors">
            <CardContent className="pt-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Works while you sleep</h3>
              <p className="text-muted-foreground">
                Off-hours, weekends, holidays. Your business stays open even when you&apos;re closed.
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-card/50 border-border/60 hover:border-primary/30 transition-colors">
            <CardContent className="pt-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Headphones className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Smart routing</h3>
              <p className="text-muted-foreground">
                Route urgent calls to your phone, schedule appointments, or send follow-ups automatically.
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-card/50 border-border/60 hover:border-primary/30 transition-colors">
            <CardContent className="pt-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Easy setup</h3>
              <p className="text-muted-foreground">
                No code required. Choose from templates or build your custom agent in minutes.
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-card/50 border-border/60 hover:border-primary/30 transition-colors">
            <CardContent className="pt-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Transparent pricing</h3>
              <p className="text-muted-foreground">
                Pay for what you use. No hidden fees, no surprises. Start free, scale as you grow.
              </p>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* How It Works */}
      <Section>
        <SectionHeader 
          title="Up and running in minutes"
          subtitle="How It Works"
        />
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary text-2xl font-bold mb-6">
              1
            </div>
            <h3 className="text-xl font-semibold mb-3">Get a phone number</h3>
            <p className="text-muted-foreground">
              Choose a local or toll-free number. Or port your existing business line.
            </p>
          </div>
          
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary text-2xl font-bold mb-6">
              2
            </div>
            <h3 className="text-xl font-semibold mb-3">Customize your agent</h3>
            <p className="text-muted-foreground">
              Tell it about your business, hours, and how to handle different types of callers.
            </p>
          </div>
          
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary text-2xl font-bold mb-6">
              3
            </div>
            <h3 className="text-xl font-semibold mb-3">Start receiving calls</h3>
            <p className="text-muted-foreground">
              Your AI is live immediately. Answer mode, transfer calls, or schedule appointments.
            </p>
          </div>
        </div>
      </Section>

      {/* Use Cases */}
      <Section className="bg-card/20">
        <SectionHeader 
          title="Built for real businesses"
          subtitle="Use Cases"
        />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-card/50 border-border/60 hover:border-primary/30 transition-colors">
            <CardContent className="pt-6">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4">
                <Stethoscope className="w-6 h-6 text-blue-500" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Medical Offices</h3>
              <p className="text-sm text-muted-foreground">
                Schedule appointments, handle prescription refills, route urgent calls to on-call staff.
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-card/50 border-border/60 hover:border-primary/30 transition-colors">
            <CardContent className="pt-6">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mb-4">
                <Gavel className="w-6 h-6 text-amber-500" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Law Firms</h3>
              <p className="text-sm text-muted-foreground">
                Screen new clients, collect case details, schedule consultations, handle billing inquiries.
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-card/50 border-border/60 hover:border-primary/30 transition-colors">
            <CardContent className="pt-6">
              <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center mb-4">
                <Utensils className="w-6 h-6 text-green-500" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Restaurants</h3>
              <p className="text-sm text-muted-foreground">
                Take reservations, answer questions about menus and hours, handle large party requests.
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-card/50 border-border/60 hover:border-primary/30 transition-colors">
            <CardContent className="pt-6">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mb-4">
                <Home className="w-6 h-6 text-purple-500" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Real Estate</h3>
              <p className="text-sm text-muted-foreground">
                Qualify leads, schedule showings, provide property details, route to available agents.
              </p>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Pricing Teaser */}
      <Section>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
            Start free. Scale as you grow.
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            No credit card required to start. Pay only for what you use.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-base">
              Start Free
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="text-base">
              View Pricing
            </Button>
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="bg-gradient-to-b from-card/50 to-background pb-32">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight mb-6">
            Your customers are calling.
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Make sure someone answers.
          </p>
          <Button size="lg" className="text-lg px-8 py-6">
            Start Free
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <p className="mt-6 text-sm text-muted-foreground">
            No credit card required. 14-day trial available.
          </p>
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center">
              <Phone className="w-3 h-3 text-primary-foreground" />
            </div>
            <span className="font-semibold">OnCallClerk</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 OnCallClerk. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
