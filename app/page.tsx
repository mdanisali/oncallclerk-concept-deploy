"use client";

import { useState, useEffect } from "react";
import {
  Phone,
  PhoneIncoming,
  PhoneForwarded,
  Zap,
  Clock,
  Moon,
  GitBranch,
  Settings,
  DollarSign,
  PhoneMissed,
  Stethoscope,
  Scale,
  UtensilsCrossed,
  Building2,
  Wrench,
  Shield,
  Smile,
  ShoppingBag,
  ArrowRight,
  Twitter,
  Linkedin,
  Github,
  Mail,
  Search,
  Brain,
  MessageSquare,
  Check,
  X,
  Minus,
} from "lucide-react";
import { Button } from "@/components/ui/button";

/* ──────────────────── LOGO COMPONENT ──────────────────────── */

function Logo({ size = "default" }: { size?: "default" | "sm" }) {
  const iconSize = size === "sm" ? "h-5 w-5" : "h-5 w-5";
  const boxSize = size === "sm" ? "h-7 w-7" : "h-8 w-8";
  const textSize = size === "sm" ? "text-base" : "text-lg";

  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`${boxSize} flex items-center justify-center rounded-lg bg-emerald-500/15`}
      >
        <PhoneForwarded className={`${iconSize} text-emerald-400`} />
      </div>
      <span className={`font-cal ${textSize} font-bold tracking-tight text-white`}>
        OnCallClerk
      </span>
    </div>
  );
}

/* ─────────────────────────── NAV ─────────────────────────── */

function Navbar() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4">
      <nav className="w-full max-w-[900px] rounded-full border border-white/[0.08] bg-[#0a0a0a]/60 px-6 shadow-lg shadow-black/20 backdrop-blur-2xl">
        <div className="flex h-14 items-center justify-between">
          {/* Logo */}
          <a href="#" id="nav-logo">
            <Logo />
          </a>

          {/* Links */}
          <div className="hidden items-center gap-7 md:flex">
            <a
              href="#features"
              className="text-[14px] text-zinc-400 transition-colors hover:text-white"
              id="nav-features"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-[14px] text-zinc-400 transition-colors hover:text-white"
              id="nav-how"
            >
              How It Works
            </a>
            <a
              href="#use-cases"
              className="text-[14px] text-zinc-400 transition-colors hover:text-white"
              id="nav-use-cases"
            >
              Use Cases
            </a>
            <a
              href="#comparison"
              className="text-[14px] text-zinc-400 transition-colors hover:text-white"
              id="nav-comparison"
            >
              Compare
            </a>
          </div>

          {/* CTA */}
          <a href="#final-cta" id="nav-cta">
            <Button className="h-8 cursor-pointer rounded-full bg-emerald-500 px-5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-400 hover:shadow-emerald-500/30">
              Start Free
            </Button>
          </a>
        </div>
      </nav>
    </div>
  );
}

/* ─────────────────────── PHONE CARD ANIMATION ──────────────── */

function PhoneCallCard() {
  const [activeStep, setActiveStep] = useState(0);
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    // Cycle steps every 2 seconds (3 steps × 2s = 6s loop)
    const stepInterval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 2000);

    // Count up timer every second
    const timerInterval = setInterval(() => {
      setTimer((prev) => (prev + 1) % 60);
    }, 1000);

    return () => {
      clearInterval(stepInterval);
      clearInterval(timerInterval);
    };
  }, []);

  const formatTime = (s: number) =>
    `0:${s.toString().padStart(2, "0")}`;

  const statusSteps = [
    {
      icon: Search,
      iconBg: "bg-emerald-500/10",
      iconColor: "text-emerald-400",
      title: "Identifying caller...",
      subtitle: "Matching to patient records",
    },
    {
      icon: Brain,
      iconBg: "bg-blue-500/10",
      iconColor: "text-blue-400",
      title: "Retrieving context...",
      subtitle: "Last appointment: Feb 14",
    },
    {
      icon: MessageSquare,
      iconBg: "bg-violet-500/10",
      iconColor: "text-violet-400",
      title: 'Answering call',
      subtitle: '"Hello, how can I help?"',
    },
  ];

  return (
    <div className="relative" id="hero-animation">
      {/* Glow behind card */}
      <div className="absolute -inset-6 rounded-3xl bg-emerald-500/[0.07] blur-3xl" />

      {/* Main card */}
      <div className="relative w-[340px] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111111] shadow-2xl sm:w-[380px]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/15">
                <PhoneIncoming className="h-5 w-5 text-emerald-400" />
              </div>
              <div className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-[#111111] bg-emerald-400 animate-pulse" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Incoming Call</p>
              <p className="text-xs text-zinc-500">(555) 847-2931</p>
            </div>
          </div>
          <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-400">
            LIVE
          </span>
        </div>

        {/* Status Steps */}
        <div className="space-y-0 px-5 py-4">
          {statusSteps.map((step, i) => {
            const isActive = activeStep === i;
            const isPast = activeStep > i;
            const StepIcon = step.icon;

            return (
              <div
                key={i}
                className={`flex items-start gap-3 py-2.5 transition-all duration-500 ${
                  isActive
                    ? "opacity-100"
                    : isPast
                    ? "opacity-40"
                    : "opacity-20"
                }`}
              >
                <div
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${step.iconBg}`}
                >
                  <StepIcon className={`h-3.5 w-3.5 ${step.iconColor}`} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-white">{step.title}</p>
                    {isActive && (
                      <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    )}
                  </div>
                  <p className="text-xs text-zinc-500">
                    {step.subtitle}
                    {isActive && i < 2 && (
                      <span className="inline-flex ml-1 gap-0.5">
                        <span className="animate-typing-1">.</span>
                        <span className="animate-typing-2">.</span>
                        <span className="animate-typing-3">.</span>
                      </span>
                    )}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-white/[0.06] bg-white/[0.02] px-5 py-3">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-zinc-500">AI Agent Active</span>
          </div>
          <span className="text-xs text-zinc-600">{formatTime(timer)}</span>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── HERO ─────────────────────────── */

function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-14 sm:pt-36 sm:pb-20" id="hero">
      {/* Background gradient */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-emerald-500/[0.04] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center gap-16 lg:flex-row lg:items-center lg:gap-20">
          {/* Left — Copy */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="font-cal text-4xl leading-[1.1] font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
              Every missed call is a
              <span className="bg-gradient-to-r from-emerald-400 to-emerald-300 bg-clip-text text-transparent">
                {" "}lost customer.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400 sm:text-xl lg:mx-0 mx-auto">
              Your AI phone agent never sleeps, never misses a call, and costs a
              fraction of a human receptionist.
            </p>

            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start justify-center">
              <a href="#final-cta" id="hero-cta-primary">
                <Button className="h-12 cursor-pointer rounded-xl bg-emerald-500 px-7 text-base font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all hover:bg-emerald-400 hover:shadow-emerald-500/40 hover:-translate-y-0.5">
                  Start Free <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              </a>
              <a href="#how-it-works" id="hero-cta-demo">
                <Button
                  variant="outline"
                  className="h-12 cursor-pointer rounded-xl border-white/10 bg-transparent px-7 text-base font-semibold text-zinc-300 transition-all hover:border-white/20 hover:bg-white/[0.04] hover:text-white"
                >
                  See Live Demo
                </Button>
              </a>
            </div>
          </div>

          {/* Right — Animated Phone Card */}
          <div className="flex-shrink-0">
            <PhoneCallCard />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── TRUSTED BY BAR ─────────────────────── */

const industries = [
  { icon: Stethoscope, label: "Medical Offices" },
  { icon: Scale, label: "Law Firms" },
  { icon: UtensilsCrossed, label: "Restaurants" },
  { icon: Building2, label: "Real Estate" },
  { icon: Wrench, label: "Home Services" },
  { icon: Shield, label: "Insurance Agencies" },
  { icon: Smile, label: "Dental Offices" },
  { icon: ShoppingBag, label: "Retail" },
];

function TrustedBy() {
  const items = [...industries, ...industries];

  return (
    <section className="border-y border-white/[0.06] bg-white/[0.01] py-8" id="trusted-by">
      <p className="mb-6 text-center text-sm font-medium uppercase tracking-widest text-zinc-500">
        Trusted by businesses nationwide
      </p>

      <div className="relative overflow-hidden">
        {/* Left / Right fade masks */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-[#0a0a0a] to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-[#0a0a0a] to-transparent" />

        <div className="animate-marquee flex w-max gap-12 px-6">
          {items.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-3 whitespace-nowrap"
            >
              <item.icon className="h-5 w-5 text-zinc-500" />
              <span className="text-base font-medium text-zinc-400">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────── PROBLEM SECTION ────────────────────── */

const problems = [
  {
    icon: PhoneMissed,
    title: "Lost customers",
    description:
      "62% of calls to small businesses go unanswered. Each one is a potential customer choosing your competitor instead.",
  },
  {
    icon: DollarSign,
    title: "Receptionist costs",
    description:
      "A full-time receptionist costs $35,000+ per year. That budget could grow your business in other ways.",
  },
  {
    icon: Moon,
    title: "After-hours gap",
    description:
      "Customers call when it is convenient for them — evenings, weekends, holidays. If nobody answers, they move on.",
  },
];

function ProblemSection() {
  return (
    <section className="py-14 sm:py-20" id="problem">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            The Problem
          </p>
          <h2 className="font-cal mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Phone calls keep small businesses stuck
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((p) => (
            <div
              key={p.title}
              className="group rounded-2xl border border-[#1f1f1f] bg-[#111111] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-lg hover:shadow-emerald-500/[0.05]"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10">
                <p.icon className="h-6 w-6 text-red-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-zinc-400">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── FEATURES SECTION ───────────────────── */

const features = [
  {
    icon: Phone,
    title: "Never misses a call",
    description:
      "Every ring gets answered, every time. No voicemail limbo, no callbacks, no lost leads.",
  },
  {
    icon: Zap,
    title: "Answers instantly",
    description:
      "Your AI agent picks up in under a second. Callers talk to someone immediately, not a phone tree.",
  },
  {
    icon: Clock,
    title: "Works while you sleep",
    description:
      "24/7 coverage including nights, weekends, and holidays. Your business is always reachable.",
  },
  {
    icon: GitBranch,
    title: "Smart routing",
    description:
      "Routes calls to the right person or handles them directly based on caller intent and history.",
  },
  {
    icon: Settings,
    title: "Easy setup",
    description:
      "Get a phone number, customize your agent, and start taking calls — all in under 10 minutes.",
  },
  {
    icon: DollarSign,
    title: "Transparent pricing",
    description:
      "No hidden fees, no long contracts. Pay only for what you use with clear per-minute pricing.",
  },
];

function FeaturesSection() {
  return (
    <section className="py-14 sm:py-20" id="features">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            Features
          </p>
          <h2 className="font-cal mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Your never-sleeping receptionist
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-[#1f1f1f] bg-[#111111] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-lg hover:shadow-emerald-500/[0.05]"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10">
                <f.icon className="h-6 w-6 text-emerald-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">{f.title}</h3>
              <p className="mt-2 leading-relaxed text-zinc-400">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────── HOW IT WORKS SECTION ─────────────────── */

const steps = [
  {
    number: "01",
    title: "Get a phone number",
    description:
      "Choose a local or toll-free number in seconds. Port your existing number or pick a new one.",
    example: "Local or toll-free — port your existing number in minutes.",
  },
  {
    number: "02",
    title: "Customize your agent",
    description:
      "Set your greeting, business hours, FAQs, and call routing rules with a simple visual builder.",
    example: "\"Thanks for calling Dr. Smith's office. How can I help?\"",
  },
  {
    number: "03",
    title: "Start receiving calls",
    description:
      "Your AI agent handles calls immediately. Review transcripts, analytics, and follow-up actions in real time.",
    example: "Live transcripts, analytics, and follow-ups — all automatic.",
  },
];

function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-14 sm:py-20" id="how-it-works">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            How It Works
          </p>
          <h2 className="font-cal mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Up and running in minutes
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {steps.map((step, i) => {
            const isActive = activeStep === i;

            return (
              <div
                key={step.number}
                className={`group relative rounded-2xl border p-8 transition-all duration-500 ${
                  isActive
                    ? "border-emerald-500/40 bg-[#111111] shadow-lg shadow-emerald-500/[0.08] -translate-y-1"
                    : "border-[#1f1f1f] bg-[#111111] hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-lg hover:shadow-emerald-500/[0.05]"
                }`}
              >
                {/* Connective arrow (desktop, between cards) */}
                {i < steps.length - 1 && (
                  <div className="pointer-events-none absolute top-1/2 -right-3 z-10 hidden -translate-y-1/2 lg:block">
                    <ArrowRight className={`h-5 w-5 transition-colors duration-500 ${isActive ? "text-emerald-400" : "text-zinc-700"}`} />
                  </div>
                )}

                <p
                  className={`font-cal text-7xl font-bold transition-colors duration-500 sm:text-8xl ${
                    isActive ? "text-emerald-500/40" : "text-emerald-500/10"
                  }`}
                >
                  {step.number}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-3 leading-relaxed text-zinc-400">
                  {step.description}
                </p>
                <p className={`mt-3 text-sm italic transition-colors duration-500 ${isActive ? "text-emerald-400/70" : "text-zinc-600"}`}>
                  {step.example}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────── USE CASES SECTION ────────────────────── */

const useCases = [
  {
    icon: Stethoscope,
    iconColor: "text-blue-400",
    iconBg: "bg-blue-500/10",
    title: "Medical Offices",
    bullets: [
      "Schedule, reschedule, and confirm appointments automatically",
      "Answer insurance and office-hours questions 24/7",
      "Route urgent calls to on-call staff instantly",
    ],
  },
  {
    icon: Scale,
    iconColor: "text-amber-400",
    iconBg: "bg-amber-500/10",
    title: "Law Firms",
    bullets: [
      "Capture new client intake details over the phone",
      "Screen calls and route to the right attorney",
      "Never miss a potential case, even after 6 PM",
    ],
  },
  {
    icon: UtensilsCrossed,
    iconColor: "text-rose-400",
    iconBg: "bg-rose-500/10",
    title: "Restaurants",
    bullets: [
      "Handle reservation requests during peak hours",
      "Answer menu and allergy questions accurately",
      "Take takeout and delivery orders by phone",
    ],
  },
  {
    icon: Building2,
    iconColor: "text-violet-400",
    iconBg: "bg-violet-500/10",
    title: "Real Estate",
    bullets: [
      "Qualify buyer and seller leads around the clock",
      "Schedule property showings automatically",
      "Provide listing details and availability instantly",
    ],
  },
];

function UseCases() {
  return (
    <section className="py-14 sm:py-20" id="use-cases">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            Use Cases
          </p>
          <h2 className="font-cal mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Built for real businesses
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {useCases.map((uc) => (
            <div
              key={uc.title}
              className="group rounded-2xl border border-[#1f1f1f] bg-[#111111] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-lg hover:shadow-emerald-500/[0.05]"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${uc.iconBg}`}
                >
                  <uc.icon className={`h-6 w-6 ${uc.iconColor}`} />
                </div>
                <h3 className="text-xl font-semibold text-white">
                  {uc.title}
                </h3>
              </div>
              <ul className="mt-5 space-y-3">
                {uc.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-3 text-zinc-400">
                    <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500/60" />
                    <span className="leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────── COMPARISON TABLE ─────────────────────── */

const comparisonRows = [
  { label: "Available 24/7", oncallclerk: true, human: false, voicemail: true },
  { label: "Cost per month", oncallclerk: "From $29", human: "$3,000+", voicemail: "Free" },
  { label: "Setup time", oncallclerk: "< 10 min", human: "2–4 weeks", voicemail: "5 min" },
  { label: "Misses calls", oncallclerk: false, human: true, voicemail: true },
  { label: "Handles multiple calls", oncallclerk: true, human: false, voicemail: false },
  { label: "No training needed", oncallclerk: true, human: false, voicemail: true },
];

function ComparisonTable() {
  return (
    <section className="py-14 sm:py-20" id="comparison">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            How We Compare
          </p>
          <h2 className="font-cal mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            The smarter alternative
          </h2>
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-[#1f1f1f]">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#1f1f1f] bg-[#111111]">
                <th className="px-6 py-4 text-sm font-medium text-zinc-400" />
                <th className="px-6 py-4 text-center">
                  <span className="font-cal text-base font-bold text-emerald-400">
                    OnCallClerk
                  </span>
                </th>
                <th className="px-6 py-4 text-center text-sm font-medium text-zinc-400">
                  Human Receptionist
                </th>
                <th className="px-6 py-4 text-center text-sm font-medium text-zinc-400">
                  Voicemail
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row, i) => (
                <tr
                  key={row.label}
                  className={`border-b border-[#1f1f1f]/60 ${
                    i % 2 === 0 ? "bg-[#0d0d0d]" : "bg-[#111111]"
                  }`}
                >
                  <td className="px-6 py-4 font-medium text-zinc-300">
                    {row.label}
                  </td>
                  {[row.oncallclerk, row.human, row.voicemail].map(
                    (val, colIdx) => (
                      <td
                        key={colIdx}
                        className={`px-6 py-4 text-center ${
                          colIdx === 0 ? "bg-emerald-500/[0.04]" : ""
                        }`}
                      >
                        {typeof val === "boolean" ? (
                          val ? (
                            <Check className="mx-auto h-5 w-5 text-emerald-400" />
                          ) : (
                            <X className="mx-auto h-5 w-5 text-zinc-600" />
                          )
                        ) : (
                          <span
                            className={
                              colIdx === 0
                                ? "font-semibold text-emerald-400"
                                : "text-zinc-400"
                            }
                          >
                            {val}
                          </span>
                        )}
                      </td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────── FINAL CTA ───────────────────────────── */

function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24" id="final-cta">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0f1410] to-[#0a0a0a]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.06)_0%,transparent_70%)]" />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <h2 className="font-cal text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
          Your customers are calling.
        </h2>
        <p className="mt-5 text-lg text-zinc-400">
          Make sure someone answers.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href="#" id="final-cta-signup">
            <Button className="h-14 cursor-pointer rounded-xl bg-emerald-500 px-10 text-lg font-semibold text-white shadow-xl shadow-emerald-500/25 transition-all hover:bg-emerald-400 hover:shadow-emerald-500/40 hover:-translate-y-0.5">
              Sign Up Now <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </a>
          <a href="#" id="final-cta-demo">
            <Button
              variant="outline"
              className="h-14 cursor-pointer rounded-xl border-white/10 bg-transparent px-10 text-lg font-semibold text-zinc-300 transition-all hover:border-white/20 hover:bg-white/[0.04] hover:text-white"
            >
              Try Live Demo
            </Button>
          </a>
        </div>

        <p className="mt-5 text-sm text-zinc-500">
          No credit card required. 14-day trial available.
        </p>
      </div>
    </section>
  );
}

/* ──────────────────── FOOTER ──────────────────────────────── */

const footerLinks = {
  Features: [
    { label: "AI Phone Agent", href: "#features" },
    { label: "Smart Routing", href: "#features" },
    { label: "Analytics", href: "#features" },
    { label: "Integrations", href: "#features" },
  ],
  Support: [
    { label: "Documentation", href: "#" },
    { label: "API Reference", href: "#" },
    { label: "Status", href: "#" },
    { label: "Contact Us", href: "mailto:team@oncallclerk.com" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "HIPAA Compliance", href: "#" },
  ],
};

function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#0a0a0a] py-16" id="footer">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand column */}
          <div>
            <a href="#">
              <Logo size="sm" />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-500">
              The AI phone agent platform that helps small businesses never miss
              a call again.
            </p>

            {/* Social icons */}
            <div className="mt-6 flex items-center gap-4">
              <a
                href="#"
                className="text-zinc-500 transition-colors hover:text-white"
                aria-label="Twitter"
                id="social-twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-zinc-500 transition-colors hover:text-white"
                aria-label="LinkedIn"
                id="social-linkedin"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-zinc-500 transition-colors hover:text-white"
                aria-label="GitHub"
                id="social-github"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="mailto:team@oncallclerk.com"
                className="text-zinc-500 transition-colors hover:text-white"
                aria-label="Email"
                id="social-email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-white">{title}</h4>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-zinc-500 transition-colors hover:text-zinc-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 sm:flex-row">
          <p className="text-sm text-zinc-600">
            &copy; 2026 OnCallClerk. All rights reserved.
          </p>
          <p className="text-sm text-zinc-600">
            <a
              href="mailto:team@oncallclerk.com"
              className="transition-colors hover:text-zinc-400"
            >
              team@oncallclerk.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ──────────────────── PAGE ────────────────────────────────── */

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <TrustedBy />
      <ProblemSection />
      <FeaturesSection />
      <HowItWorks />
      <UseCases />
      <ComparisonTable />
      <FinalCTA />
      <Footer />
    </main>
  );
}
