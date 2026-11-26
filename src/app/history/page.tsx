"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Bookmark,
  Trash2,
  Calendar,
  AlertTriangle,
  ShieldAlert,
  HelpCircle,
  ArrowRight,
  Lock,
  Info,
} from "lucide-react";
import { StoredAnalysisItem } from "@/types/analysis";
import {
  getLocalHistory,
  deleteLocalHistoryItem,
  clearAllLocalHistory,
} from "@/lib/storage";
import { useLanguage } from "@/components/LanguageContext";

export default function HistoryPage() {
  const { t, language } = useLanguage();
  const [historyItems, setHistoryItems] = useState<StoredAnalysisItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setHistoryItems(getLocalHistory());
    setLoaded(true);
  }, []);

  const handleDeleteItem = (id: string) => {
    deleteLocalHistoryItem(id);
    setHistoryItems(getLocalHistory());
  };

  const handleClearAll = () => {
    if (window.confirm(language === "hi" ? "इस ब्राउज़र की सभी रिपोर्ट हटाएँ?" : "Are you sure you want to delete all saved reports from this browser?")) {
      if (clearAllLocalHistory()) setHistoryItems([]);
    }
  };

  const getConcernBadge = (concern: string) => {
    switch (concern) {
      case "HIGH_CONCERN":
        return {
          icon: ShieldAlert,
          bg: "bg-red-500/20 text-red-300 border-red-500/40",
          text: t.results.concernLevels.HIGH_CONCERN.title,
        };
      case "NEEDS_REVIEW":
        return {
          icon: AlertTriangle,
          bg: "bg-amber-500/20 text-amber-300 border-amber-500/40",
          text: t.results.concernLevels.NEEDS_REVIEW.title,
        };
      case "INSUFFICIENT_EVIDENCE":
      default:
        return {
          icon: HelpCircle,
          bg: "bg-slate-700 text-slate-300 border-slate-600",
          text: t.results.concernLevels.INSUFFICIENT_EVIDENCE.title,
        };
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center space-x-2">
            <Bookmark className="w-7 h-7 text-accent-cyan" />
            <span>{language === "hi" ? "सहेजी गई रिपोर्ट" : "Saved Incident Summaries"}</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            {language === "hi" ? "इस डिवाइस पर सहेजे गए सारांश।" : "Locally stored reports on this device. No data is stored on remote servers."}
          </p>
        </div>

        {historyItems.length > 0 && (
          <button
            type="button"
            onClick={handleClearAll}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-red-500/15 hover:bg-red-500/25 text-red-300 text-xs font-semibold border border-red-500/30 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            <span>{language === "hi" ? "सभी रिपोर्ट हटाएँ" : "Delete All Reports"}</span>
          </button>
        )}
      </div>

      {/* Privacy Guarantee Note */}
      <div className="p-4 rounded-2xl glass-panel border border-slate-700/60 flex items-start space-x-3 text-xs text-slate-300">
        <Lock className="w-4 h-4 text-accent-cyan shrink-0 mt-0.5" />
        <div>
          {language === "hi" ? "केवल इस ब्राउज़र में सारांश सहेजे जाते हैं। साझा डिवाइस पर उपयोग के बाद इतिहास हटाएँ।" : "Summaries stay in this browser. On a shared device, delete them after use."}
        </div>
      </div>

      {/* History Items List */}
      {!loaded ? (
        <div className="p-12 text-center text-slate-400 text-sm">
          {language === "hi" ? "सहेजी गई रिपोर्ट लोड हो रही हैं…" : "Loading saved summaries..."}
        </div>
      ) : historyItems.length === 0 ? (
        <div className="glass-panel p-12 text-center rounded-3xl border border-surface-border space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-surface-elevated text-slate-400 mx-auto flex items-center justify-center">
            <Info className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">{language === "hi" ? "कोई रिपोर्ट सहेजी नहीं गई है" : "No Saved Reports Yet"}</h2>
            <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1">
              {language === "hi" ? "विश्लेषण के बाद सारांश रखने के लिए स्थानीय इतिहास में सेव करें।" : "After analyzing any suspicious message or screenshot, click ‘Save to Local History’ to keep a reference draft."}
            </p>
          </div>
          <Link
            href="/analyze"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-blue-700 text-white text-xs font-bold shadow-glow hover:bg-blue-600 transition-all"
          >
            <span>{language === "hi" ? "संदेश की जाँच करें" : "Analyze a Message"}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {historyItems.map((item) => {
            const badge = getConcernBadge(item.concern);
            const Icon = badge.icon;
            const dateStr = new Date(item.createdAt).toLocaleString(language === "hi" ? "hi-IN" : "en-IN", {
              dateStyle: "medium",
              timeStyle: "short",
            });

            return (
              <div
                key={item.id}
                className="glass-panel p-5 sm:p-6 rounded-2xl border border-surface-border hover:border-slate-600 transition-all space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center space-x-2.5">
                    <span
                      className={`inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${badge.bg}`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{badge.text}</span>
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-surface-elevated text-accent-cyan border border-accent-cyan/20">
                      {item.case_type}
                    </span>
                    {item.moneySent && (
                      <span className="text-[10px] uppercase font-bold text-red-400 bg-red-950/60 px-2 py-0.5 rounded border border-red-800">
                        {language === "hi" ? "पैसे भेजे गए" : "Funds Transferred"}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center space-x-3 text-xs text-slate-400">
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{dateStr}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDeleteItem(item.id)}
                      className="p-1 rounded text-slate-400 hover:text-red-400 hover:bg-surface-elevated transition-colors"
                      title={language === "hi" ? "रिपोर्ट हटाएँ" : "Delete report"}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <h2 className="text-base font-bold text-white mb-1">
                    {item.headline}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-surface/50 p-3 rounded-xl border border-surface-border">
                    {item.summary}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
