"use client";

import React, { useState, useEffect } from "react";
import AnalysisForm from "@/components/AnalysisForm";
import AnalysisResult from "@/components/AnalysisResult";
import SampleScenarios from "@/components/SampleScenarios";
import { AnalysisResponse } from "@/types/analysis";
import { useLanguage } from "@/components/LanguageContext";
import { Sparkles } from "lucide-react";

export default function AnalyzePage() {
  const { t, language } = useLanguage();

  const [formVersion, setFormVersion] = useState(0);
  const [seedText, setSeedText] = useState("");
  const [seedContext, setSeedContext] = useState("");
  const [analysisResult, setAnalysisResult] = useState<AnalysisResponse | null>(null);
  const [originalText, setOriginalText] = useState<string | undefined>();
  const [moneySentFlag, setMoneySentFlag] = useState(false);

  const heading = React.useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (analysisResult) heading.current?.focus(); }, [analysisResult]);

  // Check for seeded scenario passed from home page or elsewhere
  useEffect(() => {
    try {
      const savedText = sessionStorage.getItem("scamsathi_seed_text");
      const savedContext = sessionStorage.getItem("scamsathi_seed_context");
      if (savedText) {
        setSeedText(savedText);
        sessionStorage.removeItem("scamsathi_seed_text");
      }
      if (savedContext) {
        setSeedContext(savedContext);
        sessionStorage.removeItem("scamsathi_seed_context");
      }
    } catch { /* The form also works with session storage disabled. */ }
  }, []);

  const handleSelectScenario = (text: string, context: string) => {
    setFormVersion(version => version + 1);
    setSeedText(text);
    setSeedContext(context);
    setAnalysisResult(null); // Return to form view
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAnalysisComplete = (
    result: AnalysisResponse,
    meta: { text?: string; moneySent: boolean }
  ) => {
    setAnalysisResult(result);
    setOriginalText(meta.text);
    setMoneySentFlag(meta.moneySent);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setSeedText("");
    setSeedContext("");
    setOriginalText(undefined);
    setMoneySentFlag(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      {/* Page Title */}
      <div className="no-print text-center space-y-2">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-accent-blue/10 border border-accent-blue/30 text-accent-cyan text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{language === "hi" ? "संदेश और स्क्रीनशॉट की जाँच" : "Message and screenshot analysis"}</span>
        </div>
        <h1 ref={heading} tabIndex={-1} className="text-2xl sm:text-4xl font-black text-white tracking-tight">
          {analysisResult ? t.results.title : t.form.title}
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
          {analysisResult
            ? language === "hi" ? "संकेतों की समीक्षा करें और रिपोर्ट संपादित करें।" : "Inspect evidence-grounded red flags and copy your user-reviewed incident report draft."
            : t.form.subtitle}
        </p>
      </div>

      {/* Main Container: Form or Results */}
      {!analysisResult ? (
        <div className="space-y-10">
          <AnalysisForm
            key={formVersion}
            initialText={seedText}
            initialContext={seedContext}
            onAnalysisComplete={handleAnalysisComplete}
          />

          {/* Seeded safe scenarios list below the form for quick testing */}
          <div className="pt-6 border-t border-surface-border">
            <SampleScenarios onSelectScenario={handleSelectScenario} />
          </div>
        </div>
      ) : (
        <AnalysisResult
          result={analysisResult}
          originalText={originalText}
          moneySent={moneySentFlag}
          onReset={handleReset}
        />
      )}
    </div>
  );
}
