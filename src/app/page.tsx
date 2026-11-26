"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  Zap,
  ArrowRight,
  Lock,
  EyeOff,
  FileCheck2,
  PhoneCall,
  CheckCircle,
  ExternalLink,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import SampleScenarios from "@/components/SampleScenarios";
import { OFFICIAL_RESOURCES } from "@/lib/safety-engine";

export default function HomePage() {
  const router = useRouter();
  const { t } = useLanguage();

  const handleSelectScenario = (text: string, context: string) => {
    // Store in sessionStorage and navigate to /analyze
    if (typeof window !== "undefined") {
      sessionStorage.setItem("scamsathi_seed_text", text);
      sessionStorage.setItem("scamsathi_seed_context", context);
    }
    router.push("/analyze");
  };

  return (
    <div className="space-y-16">
      {/* 1. Hero Section */}
      <section className="relative text-center py-8 sm:py-16 overflow-hidden">
        {/* Glow ambient background effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-accent-blue/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-1/4 right-1/4 w-[250px] h-[250px] bg-accent-cyan/10 rounded-full blur-[80px] pointer-events-none" />

        {/* Hero Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-panel border border-accent-cyan/30 text-accent-cyan text-xs font-semibold mb-6 shadow-glow-cyan animate-pulse">
          <Zap className="w-3.5 h-3.5" />
          <span>{t.hero.badge}</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight max-w-4xl mx-auto leading-tight sm:leading-tight">
          {t.hero.title}{" "}
          <span className="bg-gradient-to-r from-accent-blue via-sky-400 to-accent-cyan bg-clip-text text-transparent">
            {t.hero.titleHighlight}
          </span>
        </h1>

        {/* Hero Subtitle */}
        <p className="mt-6 text-sm sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          {t.hero.subtitle}
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/analyze"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-accent-blue to-accent-cyan text-white font-bold text-base shadow-glow hover:opacity-95 hover:scale-[1.02] transition-all group"
          >
            <span>{t.hero.analyzeButton}</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="/about"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-7 py-4 rounded-2xl glass-panel text-slate-200 hover:text-white font-semibold text-base border border-slate-700 hover:border-slate-500 transition-all"
          >
            <span>{t.hero.learnMoreButton}</span>
          </Link>
        </div>

        {/* Quick Helpline Pill */}
        <div className="mt-6 inline-flex items-center space-x-2 text-xs text-red-300 bg-concern-high/10 border border-concern-high/20 px-4 py-2 rounded-xl">
          <PhoneCall className="w-3.5 h-3.5 text-red-400" />
          <span>Lost money to fraud? Call National Helpline <strong>1930</strong> immediately.</span>
        </div>
      </section>

      {/* 2. Core Pillars & Safety Guarantees */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="glass-panel p-6 rounded-3xl border border-surface-border hover:border-accent-blue/40 transition-all group">
          <div className="w-12 h-12 rounded-2xl bg-surface-elevated flex items-center justify-center text-accent-cyan mb-4 group-hover:scale-110 transition-transform shadow-glow-cyan">
            <Lock className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-white text-base mb-1">
            {t.hero.guarantees.privacy}
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            {t.hero.guarantees.privacySub}
          </p>
        </div>

        <div className="glass-panel p-6 rounded-3xl border border-surface-border hover:border-accent-blue/40 transition-all group">
          <div className="w-12 h-12 rounded-2xl bg-surface-elevated flex items-center justify-center text-accent-blue mb-4 group-hover:scale-110 transition-transform shadow-glow">
            <Zap className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-white text-base mb-1">
            {t.hero.guarantees.multimodal}
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            {t.hero.guarantees.multimodalSub}
          </p>
        </div>

        <div className="glass-panel p-6 rounded-3xl border border-surface-border hover:border-accent-blue/40 transition-all group">
          <div className="w-12 h-12 rounded-2xl bg-surface-elevated flex items-center justify-center text-emerald-400 mb-4 group-hover:scale-110 transition-transform">
            <EyeOff className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-white text-base mb-1">
            {t.hero.guarantees.zeroTracking}
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            {t.hero.guarantees.zeroTrackingSub}
          </p>
        </div>

        <div className="glass-panel p-6 rounded-3xl border border-surface-border hover:border-accent-blue/40 transition-all group">
          <div className="w-12 h-12 rounded-2xl bg-surface-elevated flex items-center justify-center text-indigo-400 mb-4 group-hover:scale-110 transition-transform">
            <FileCheck2 className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-white text-base mb-1">
            {t.hero.guarantees.officialDraft}
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            {t.hero.guarantees.officialDraftSub}
          </p>
        </div>
      </section>

      {/* 3. Interactive Sample Scenarios */}
      <section className="pt-4">
        <SampleScenarios onSelectScenario={handleSelectScenario} />
      </section>

      {/* 4. How It Works: 3 Simple Steps */}
      <section className="glass-panel-elevated p-8 sm:p-12 rounded-3xl border border-accent-blue/20">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            How ScamSathi Protects You
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            A real-time safety layer between fraudulent messages and your hard-earned savings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="relative space-y-3 p-6 rounded-2xl bg-surface/80 border border-surface-border">
            <div className="w-9 h-9 rounded-xl bg-accent-blue/20 text-accent-cyan font-bold flex items-center justify-center text-sm border border-accent-cyan/30">
              1
            </div>
            <h3 className="font-bold text-white text-base">Provide Evidence</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Paste the suspicious message text or upload a screenshot from WhatsApp, SMS, or email. Select English or Hindi.
            </p>
          </div>

          <div className="relative space-y-3 p-6 rounded-2xl bg-surface/80 border border-surface-border">
            <div className="w-9 h-9 rounded-xl bg-accent-blue/20 text-accent-cyan font-bold flex items-center justify-center text-sm border border-accent-cyan/30">
              2
            </div>
            <h3 className="font-bold text-white text-base">Multimodal Gemini Scan</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              The AI highlights specific deceptive patterns, extracted quotes, fake urgency, and unverified payment authorization traps.
            </p>
          </div>

          <div className="relative space-y-3 p-6 rounded-2xl bg-surface/80 border border-surface-border">
            <div className="w-9 h-9 rounded-xl bg-accent-blue/20 text-accent-cyan font-bold flex items-center justify-center text-sm border border-accent-cyan/30">
              3
            </div>
            <h3 className="font-bold text-white text-base">Prepare Official Action</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Export an official incident report draft pre-formatted for cybercrime.gov.in and dial 1930 with all key details ready.
            </p>
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/analyze"
            className="inline-flex items-center space-x-2 px-8 py-3.5 rounded-xl bg-accent-blue text-white font-bold text-sm shadow-glow hover:bg-blue-600 transition-all"
          >
            <span>Start Analysis Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
