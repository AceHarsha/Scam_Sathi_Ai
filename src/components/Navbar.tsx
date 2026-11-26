"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Shield, PhoneCall, Menu, X } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export default function Navbar() {
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/analyze", label: t.nav.analyze },
    { href: "/history", label: t.nav.history },
    { href: "/about", label: t.nav.about },
  ];

  return (
    <header className="no-print sticky top-0 z-50 w-full glass-panel border-b border-surface-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-tr from-accent-blue via-indigo-600 to-accent-cyan p-[2px] transition-transform duration-300 group-hover:scale-105 shadow-glow">
              <div className="w-full h-full bg-surface rounded-[10px] flex items-center justify-center">
                <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-accent-cyan group-hover:text-white transition-colors" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-lg sm:text-xl font-bold tracking-tight text-white">
                  {t.brand.name}
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-accent-blue/20 text-accent-cyan border border-accent-cyan/30 rounded-full uppercase tracking-wider">
                  AI MVP
                </span>
              </div>
              <p className="hidden sm:block text-[11px] text-slate-400 font-medium">
                {t.brand.tagline}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  aria-current={isActive ? "page" : undefined}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? "text-accent-cyan bg-surface-elevated/80 border border-accent-cyan/20 shadow-sm"
                      : "text-slate-300 hover:text-white hover:bg-surface/60"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Area */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Language Toggle */}
            <div className="flex items-center bg-surface-elevated p-1 rounded-xl border border-surface-border">
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-all ${
                  language === "en"
                    ? "bg-blue-700 text-white shadow-glow"
                    : "text-slate-400 hover:text-white"
                }`}
                aria-label="EN — English" aria-pressed={language === "en"}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage("hi")}
                className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-all ${
                  language === "hi"
                    ? "bg-blue-700 text-white shadow-glow"
                    : "text-slate-400 hover:text-white"
                }`}
                aria-label="हिंदी" aria-pressed={language === "hi"}
              >
                हिंदी
              </button>
            </div>

            {/* Emergency Helpline Pill */}
            <a
              href="tel:1930"
              className="hidden sm:inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-concern-high/15 text-red-300 border border-concern-high/30 hover:bg-concern-high/25 hover:border-concern-high transition-all shadow-glow-danger animate-pulse"
              title="Call National Cyber Financial Fraud Helpline 1930"
            >
              <PhoneCall className="w-3.5 h-3.5 text-red-400" />
              <span>{t.nav.emergencyPill}</span>
            </a>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-surface-elevated focus:outline-none"
              aria-label={language === "hi" ? "नेविगेशन मेन्यू" : "Toggle navigation menu"} aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel-elevated border-b border-surface-border px-4 pt-3 pb-6 space-y-3">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  aria-current={isActive ? "page" : undefined}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? "text-accent-cyan bg-surface-elevated border border-accent-cyan/20"
                      : "text-slate-300 hover:text-white hover:bg-surface/80"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="pt-2 border-t border-surface-border">
            <a
              href="tel:1930"
              className="flex items-center justify-center space-x-2 w-full py-2.5 rounded-xl text-sm font-bold bg-concern-high/20 text-red-300 border border-concern-high/40 hover:bg-concern-high/30"
            >
              <PhoneCall className="w-4 h-4 text-red-400" />
              <span>{t.nav.emergencyPill}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
