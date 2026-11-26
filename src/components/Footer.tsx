"use client";

import React from "react";
import Link from "next/link";
import { Shield, PhoneCall, ExternalLink, Lock, CheckCircle2 } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { OFFICIAL_RESOURCES } from "@/lib/safety-engine";

export default function Footer() {
  const { t, language } = useLanguage();
  const hi = language === "hi";

  return (
    <footer className="w-full border-t border-surface-border bg-surface/80 mt-16 text-slate-400 no-print">
      {/* Official Emergency Contact Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-accent-cyan/20 bg-gradient-to-r from-surface via-surface-elevated to-surface">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <div className="flex items-center space-x-2 text-accent-cyan font-bold text-base sm:text-lg mb-1">
                <Shield className="w-5 h-5" />
                <span>{t.emergency.title}</span>
              </div>
              <p className="text-sm text-slate-300 max-w-2xl">
                {t.emergency.helplineDesc}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
              <a
                href="tel:1930"
                className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl bg-red-700 text-white font-bold text-sm hover:bg-red-600 transition-colors shadow-glow-danger"
              >
                <PhoneCall className="w-4 h-4" />
                <span>{t.emergency.helpline1930}</span>
              </a>

              <a
                href={OFFICIAL_RESOURCES.cybercrime_portal}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl glass-panel-elevated text-slate-200 hover:text-white font-semibold text-sm border border-slate-600 hover:border-accent-cyan transition-colors"
              >
                <span>cybercrime.gov.in</span>
                <ExternalLink className="w-4 h-4 text-accent-cyan" />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Navigation & Privacy Notes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 pb-8 border-b border-surface-border">
          {/* Column 1: Brand & Promise */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-accent-cyan" />
              <span className="font-bold text-white text-base">{t.brand.name}</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t.brand.subtagline}
            </p>
            <div className="flex items-center space-x-2 text-xs text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              <span>{hi ? "Gemini से सबूत पर आधारित विश्लेषण" : "Evidence-based Multimodal Gemini Analysis"}</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-white tracking-wider uppercase">
              {hi ? "अन्य पृष्ठ" : "Quick Navigation"}
            </h2>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="hover:text-accent-cyan transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link href="/analyze" className="hover:text-accent-cyan transition-colors">
                  {t.nav.analyze}
                </Link>
              </li>
              <li>
                <Link href="/history" className="hover:text-accent-cyan transition-colors">
                  {t.nav.history}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-accent-cyan transition-colors">
                  {t.nav.about}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Trust & Boundaries */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-white tracking-wider uppercase flex items-center space-x-1.5">
              <Lock className="w-4 h-4 text-accent-blue" />
              <span>{hi ? "सुरक्षा और सीमाएँ" : "Safety & Disclaimers"}</span>
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t.emergency.disclaimer}
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400">
          <p>© {new Date().getFullYear()} ScamSathi AI. {hi ? "भारत में साइबर सुरक्षा जागरूकता के लिए।" : "Built for Indian Cyber Safety Education."}</p>
          <p className="mt-2 sm:mt-0">
            {hi ? "Google Gemini द्वारा संचालित" : "Powered by Google Gemini Multimodal Flash Model"}
          </p>
        </div>
      </div>
    </footer>
  );
}
