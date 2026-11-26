"use client";

import React, { useState } from "react";
import {
  ShieldAlert,
  AlertTriangle,
  HelpCircle,
  Check,
  Copy,
  Download,
  Printer,
  BookmarkPlus,
  RefreshCw,
  FileCheck,
  Quote,
  Lock,
} from "lucide-react";
import { AnalysisResponse, ConcernLevel, StoredAnalysisItem } from "@/types/analysis";
import { useLanguage } from "./LanguageContext";
import { saveToLocalHistory } from "@/lib/storage";
import { redactSensitiveData } from "@/lib/safety-engine";
import { createDraft, reviewedReport } from "@/lib/report";

interface AnalysisResultProps {
  result: AnalysisResponse;
  originalText?: string;
  moneySent?: boolean;
  onReset: () => void;
}

export default function AnalysisResult({
  result,
  originalText,
  moneySent = false,
  onReset,
}: AnalysisResultProps) {
  const { language, t } = useLanguage();

  const [copied, setCopied] = useState(false);
  const [savedLocally, setSavedLocally] = useState(false);

  const [editableDraft, setEditableDraft] = useState(() => createDraft(result, originalText));
  const [feedback, setFeedback] = useState("");

  // Concern level visual configuration
  const getConcernConfig = (concern: ConcernLevel) => {
    switch (concern) {
      case "HIGH_CONCERN":
        return {
          icon: ShieldAlert,
          title: t.results.concernLevels.HIGH_CONCERN.title,
          desc: t.results.concernLevels.HIGH_CONCERN.desc,
          badgeBg: "bg-concern-high/20 text-red-300 border-concern-high/40",
          glowClass: "glow-border-danger",
          iconColor: "text-red-400",
        };
      case "NEEDS_REVIEW":
        return {
          icon: AlertTriangle,
          title: t.results.concernLevels.NEEDS_REVIEW.title,
          desc: t.results.concernLevels.NEEDS_REVIEW.desc,
          badgeBg: "bg-concern-review/20 text-amber-300 border-concern-review/40",
          glowClass: "glow-border",
          iconColor: "text-amber-400",
        };
      case "INSUFFICIENT_EVIDENCE":
      default:
        return {
          icon: HelpCircle,
          title: t.results.concernLevels.INSUFFICIENT_EVIDENCE.title,
          desc: t.results.concernLevels.INSUFFICIENT_EVIDENCE.desc,
          badgeBg: "bg-concern-insufficient/20 text-slate-300 border-concern-insufficient/40",
          glowClass: "",
          iconColor: "text-slate-400",
        };
    }
  };

  const concernConfig = getConcernConfig(result.concern);
  const ConcernIcon = concernConfig.icon;

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(redactSensitiveData(editableDraft));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setFeedback(language === "hi" ? "कॉपी नहीं हो सका। ड्राफ़्ट चुनकर कॉपी करें।" : "Clipboard unavailable. Select and copy the draft manually.");
    }
  };

  const handleSaveToHistory = () => {
    const item: StoredAnalysisItem = {
      id: "scan_" + Date.now().toString(),
      createdAt: new Date().toISOString(),
      concern: result.concern,
      case_type: result.case_type,
      headline: result.headline,
      summary: result.summary,
      user_language: result.user_language,
      signalsCount: result.signals.length,
      moneySent,
    };

    const success = saveToLocalHistory(item);
    if (success) {
      setSavedLocally(true);
      setTimeout(() => setSavedLocally(false), 3000);
    } else {
      setFeedback(language === "hi" ? "इस ब्राउज़र में सेव नहीं हो सका।" : "This browser could not save the summary.");
    }
  };

  const handleDownloadJson = () => {
    const exportData = reviewedReport(editableDraft);

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `scamsathi-report-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
    <pre className="hidden print:block whitespace-pre-wrap break-words">{redactSensitiveData(editableDraft)}</pre>
    <div className="no-print w-full space-y-8 animate-fadeIn">
      {/* 1. Primary Concern Hero Banner */}
      <div
        className={`glass-panel-elevated p-6 sm:p-8 rounded-3xl border ${concernConfig.glowClass} ${concernConfig.badgeBg}`}
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center space-x-4">
            <div className="p-3 sm:p-4 rounded-2xl bg-surface/90 border border-slate-700 shrink-0">
              <ConcernIcon className={`w-8 h-8 sm:w-10 sm:h-10 ${concernConfig.iconColor}`} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="text-xs uppercase font-extrabold tracking-widest px-2.5 py-0.5 rounded-full bg-surface border border-slate-700">
                  {concernConfig.title}
                </span>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-accent-blue/20 text-accent-cyan border border-accent-cyan/20">
                  {result.case_type}
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  {t.results.evidenceQuality}: {result.evidence_quality}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                {result.headline}
              </h2>
            </div>
          </div>
        </div>

        <p className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed bg-surface/60 p-4 rounded-2xl border border-surface-border">
          {result.summary}
        </p>

        {result.concern === "INSUFFICIENT_EVIDENCE" && (
          <div className="mt-4 p-3 rounded-xl bg-slate-800/80 border border-slate-700 text-xs text-slate-300">
            {concernConfig.desc}
          </div>
        )}
      </div>

      {/* 2. Detected Red Flags / Signals */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-surface-border space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center space-x-2">
          <span>{t.results.detectedSignals}</span>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-surface-elevated text-accent-cyan border border-accent-cyan/20">
            {result.signals.length} {language === "hi" ? "संकेत" : result.signals.length === 1 ? "flag" : "flags"}
          </span>
        </h3>

        {result.signals.length === 0 ? (
          <p className="text-sm text-slate-400 italic py-2">
            {t.results.noSignals}
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {result.signals.map((sig, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-2xl bg-surface border border-surface-border space-y-2 hover:border-slate-600 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-white">
                    {sig.label}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface-elevated text-slate-400 border border-slate-800">
                    {sig.code}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {sig.explanation}
                </p>
                {sig.evidence_excerpt && (
                  <div className="pt-2">
                    <div className="flex items-center space-x-1 text-[11px] font-semibold text-accent-cyan mb-1">
                      <Quote className="w-3 h-3" />
                      <span>{t.results.evidenceQuote}:</span>
                    </div>
                    <p className="text-xs font-mono bg-surface-elevated/90 p-2.5 rounded-xl border border-slate-700 text-amber-200/90 break-words">
                      &ldquo;{sig.evidence_excerpt}&rdquo;
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 3. Urgent Action Protocol */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Immediate Steps */}
        <div className="glass-panel p-6 sm:p-7 rounded-3xl border border-red-500/20 bg-gradient-to-b from-surface via-surface to-surface space-y-3">
          <div className="flex items-center space-x-2 text-red-400 font-bold text-base">
            <AlertTriangle className="w-5 h-5" />
            <h4>{t.results.immediateActionsTitle}</h4>
          </div>
          <ul className="space-y-2.5 pt-1">
            {result.immediate_actions.map((action, i) => (
              <li
                key={i}
                className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-200 bg-surface/70 p-3 rounded-xl border border-slate-800"
              >
                <span className="font-bold text-red-400 shrink-0">{i + 1}.</span>
                <span className="leading-relaxed">{action}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Follow-up Steps */}
        <div className="glass-panel p-6 sm:p-7 rounded-3xl border border-accent-blue/20 bg-gradient-to-b from-surface via-surface to-surface space-y-3">
          <div className="flex items-center space-x-2 text-accent-cyan font-bold text-base">
            <Check className="w-5 h-5" />
            <h4>{t.results.followUpActionsTitle}</h4>
          </div>
          <ul className="space-y-2.5 pt-1">
            {result.follow_up_actions.map((action, i) => (
              <li
                key={i}
                className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-200 bg-surface/70 p-3 rounded-xl border border-slate-800"
              >
                <span className="font-bold text-accent-cyan shrink-0">{i + 1}.</span>
                <span className="leading-relaxed">{action}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 4. Uncertainties & AI Boundaries Box */}
      {result.uncertainties && result.uncertainties.length > 0 && (
        <div className="p-5 rounded-2xl bg-surface/50 border border-slate-800 space-y-2">
          <div className="flex items-center space-x-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
            <Lock className="w-4 h-4 text-slate-400" />
            <span>{t.results.uncertaintiesTitle}</span>
          </div>
          <ul className="list-disc list-inside space-y-1 text-xs text-slate-400">
            {result.uncertainties.map((u, i) => (
              <li key={i}>{u}</li>
            ))}
          </ul>
        </div>
      )}

      {/* 5. User-Reviewed Editable Incident Draft */}
      <div className="glass-panel-elevated p-6 sm:p-8 rounded-3xl border border-surface-border space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <FileCheck className="w-5 h-5 text-accent-cyan" />
              <span>{t.results.draftTitle}</span>
            </h3>
            <p className="text-xs text-slate-400">
              {t.results.draftSubtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopyDraft}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-600 text-white font-semibold text-xs shadow-glow transition-all"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-300" />
                <span>{t.results.copied}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>{t.results.copyReport}</span>
              </>
            )}
          </button>
        </div>

        <textarea
          aria-label={t.results.draftTitle}
          value={editableDraft}
          onChange={(e) => setEditableDraft(e.target.value)}
          rows={12}
          className="w-full p-4 rounded-2xl bg-surface/90 border border-surface-border text-slate-200 font-mono text-xs leading-relaxed focus:outline-none focus:border-accent-cyan resize-y"
        />

        <p role="status" className="text-xs">{feedback}</p>

        {/* Action Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 no-print">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSaveToHistory}
              disabled={savedLocally}
              className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-surface-elevated hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-colors"
            >
              <BookmarkPlus className="w-4 h-4 text-accent-cyan" />
              <span>{savedLocally ? t.results.saved : t.results.saveToHistory}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadJson}
              className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-surface-elevated hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-colors"
            >
              <Download className="w-4 h-4 text-accent-blue" />
              <span>{t.results.downloadJson}</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-surface-elevated hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-colors"
            >
              <Printer className="w-4 h-4 text-slate-300" />
              <span>{t.results.printPdf}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-surface hover:bg-surface-elevated text-accent-cyan text-xs font-semibold border border-accent-cyan/30 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{t.results.analyzeAnother}</span>
          </button>
        </div>
      </div>
    </div>
    </>
  );
}
