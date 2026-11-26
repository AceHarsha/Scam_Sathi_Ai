"use client";

import React from "react";
import { ArrowRight, ShieldAlert, Briefcase, QrCode, Calendar, MessageSquare } from "lucide-react";
import { useLanguage } from "./LanguageContext";

interface SampleScenariosProps {
  onSelectScenario: (text: string, context: string) => void;
}

export default function SampleScenarios({ onSelectScenario }: SampleScenariosProps) {
  const { t, language } = useLanguage();

  const scenarios = [
    {
      id: "kyc",
      icon: ShieldAlert,
      color: "text-red-400",
      border: "border-red-500/20 hover:border-red-500/40",
      bgGlow: "group-hover:shadow-glow-danger",
      data: t.sampleScenarios.items.kyc,
      sampleText: "URGENT ALERT: Your State Bank account ending with 4821 will be BLOCKED within 15 minutes due to pending KYC update. Click https://sbi-kyc-verify.example to submit your details and prevent immediate account suspension.",
      sampleContext: "Received as an SMS from a private 10-digit mobile number claiming to be SBI official notice.",
    },
    {
      id: "job",
      icon: Briefcase,
      color: "text-amber-400",
      border: "border-amber-500/20 hover:border-amber-500/40",
      bgGlow: "group-hover:shadow-glow",
      data: t.sampleScenarios.items.job,
      sampleText: "Congratulations! You have been selected for Part-time Product Reviewer job. Earn Rs. 3,500 - 8,000 daily from home. Immediate joining fee Rs. 999 required for recruitment onboarding kit. Pay to recruiter UPI id recruitment@upi to activate your salary portal.",
      sampleContext: "Received on Telegram/WhatsApp from a recruiter with a generic profile picture.",
    },
    {
      id: "qr",
      icon: QrCode,
      color: "text-cyan-400",
      border: "border-cyan-500/20 hover:border-cyan-500/40",
      bgGlow: "group-hover:shadow-glow-cyan",
      data: t.sampleScenarios.items.qr,
      sampleText: "Hello sir, I have initiated your OLX product refund of Rs 4,500. Please scan this merchant QR code and enter your 6-digit UPI PIN to accept the credited refund into your bank account immediately.",
      sampleContext: "OLX / Marketplace buyer insisting that scanning QR and typing PIN will deposit money.",
    },
    {
      id: "seminar",
      icon: Calendar,
      color: "text-emerald-400",
      border: "border-emerald-500/20 hover:border-emerald-500/40",
      bgGlow: "group-hover:shadow-glow",
      data: t.sampleScenarios.items.seminar,
      sampleText: "Reminder: The Computer Science Department Seminar on AI Safety is scheduled for Friday at 10:00 AM in Auditorium Hall B. Please remember to bring your physical college student ID card.",
      sampleContext: "Official college student announcement on group chat.",
    },
    {
      id: "ambiguous",
      icon: MessageSquare,
      color: "text-slate-400",
      border: "border-slate-500/20 hover:border-slate-500/40",
      bgGlow: "group-hover:shadow-glow",
      data: t.sampleScenarios.items.ambiguous,
      sampleText: "Hi, please call me whenever you get some free time today. Urgent work.",
      sampleContext: "Received from an unknown number with no specific details provided.",
    },
  ];

  return (
    <div className="w-full my-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center space-x-2">
            <span>{t.sampleScenarios.title}</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            {t.sampleScenarios.subtitle}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {scenarios.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectScenario(language === "hi" ? item.data.desc.replace(/^उदाहरण: /, "") : item.sampleText, language === "hi" ? item.data.label : item.sampleContext)}
              className={`group text-left p-4 sm:p-5 rounded-2xl glass-panel ${item.border} ${item.bgGlow} transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <div className="p-2 rounded-lg bg-surface-elevated">
                      <Icon className={`w-4 h-4 ${item.color}`} />
                    </div>
                    <span className="font-semibold text-white text-sm">
                      {item.data.label}
                    </span>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-surface-elevated text-slate-300 border border-slate-700">
                    {item.data.tag}
                  </span>
                </div>

                <p className="text-xs text-slate-300 line-clamp-3 mb-4 leading-relaxed italic bg-surface/40 p-2.5 rounded-xl border border-surface-border">
                  &ldquo;{item.data.desc.replace(/^Sample: /, "")}&rdquo;
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-surface-border text-xs text-accent-cyan font-semibold group-hover:text-white transition-colors">
                <span>{t.sampleScenarios.clickToTry}</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
