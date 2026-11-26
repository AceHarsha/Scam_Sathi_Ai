"use client";

import React, { useState, useRef, ChangeEvent, DragEvent } from "react";
import {
  FileText,
  Image as ImageIcon,
  UploadCloud,
  X,
  AlertTriangle,
  Lock,
  Sparkles,
  Loader2,
  CheckCircle2,
  KeyRound,
  ExternalLink,
} from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { AnalysisResponse, UserLanguage } from "@/types/analysis";

interface AnalysisFormProps {
  initialText?: string;
  initialContext?: string;
  onAnalysisComplete: (result: AnalysisResponse, inputMeta: { text?: string; moneySent: boolean }) => void;
}

export default function AnalysisForm({
  initialText = "",
  initialContext = "",
  onAnalysisComplete,
}: AnalysisFormProps) {
  const { language, setLanguage, t } = useLanguage();

  const [activeTab, setActiveTab] = useState<"text" | "image">("text");
  const [text, setText] = useState(initialText);
  const [context, setContext] = useState(initialContext);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [moneySent, setMoneySent] = useState(false);
  const [credentialsShared, setCredentialsShared] = useState(false);
  const [privacyConsent, setPrivacyConsent] = useState(true);

  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [setupRequiredInfo, setSetupRequiredInfo] = useState<any | null>(null);

  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync initialText and initialContext when sample scenario is clicked
  React.useEffect(() => {
    if (initialText) {
      setText(initialText);
      setActiveTab("text");
    }
  }, [initialText]);

  React.useEffect(() => {
    if (initialContext) {
      setContext(initialContext);
    }
  }, [initialContext]);

  const handleFileChange = (file: File) => {
    setErrorMessage(null);
    setSetupRequiredInfo(null);

    // Validate size (4 MB)
    if (file.size > 4 * 1024 * 1024) {
      setErrorMessage(t.form.errors.fileTooLarge);
      return;
    }

    // Validate type
    const validTypes = ["image/png", "image/jpeg", "image/jpg", "image/webp"];
    if (!validTypes.includes(file.type)) {
      setErrorMessage(t.form.errors.invalidFileType);
      return;
    }

    setSelectedFile(file);

    // Create thumbnail preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setFilePreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const removeSelectedFile = () => {
    setSelectedFile(null);
    setFilePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSetupRequiredInfo(null);

    // Validation
    const hasText = text.trim().length > 0;
    const hasImage = selectedFile !== null;

    if (!hasText && !hasImage) {
      setErrorMessage(t.form.errors.emptyInput);
      return;
    }

    if (!privacyConsent) {
      setErrorMessage("Please acknowledge the safety and consent notice before proceeding.");
      return;
    }

    setIsLoading(true);
    setLoadingStep(1);

    // Progress step simulation for UI feedback
    const timer1 = setTimeout(() => setLoadingStep(2), 1200);
    const timer2 = setTimeout(() => setLoadingStep(3), 2800);

    try {
      const formData = new FormData();
      if (hasText) formData.append("text", text);
      if (context.trim()) formData.append("context", context.trim());
      formData.append("language", language);
      formData.append("moneySent", String(moneySent));
      formData.append("credentialsShared", String(credentialsShared));

      if (hasImage && selectedFile) {
        formData.append("image", selectedFile);
      }

      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 503 && data.code === "GEMINI_NOT_CONFIGURED") {
          setSetupRequiredInfo(data.setupInstructions || true);
          setErrorMessage(data.error);
        } else {
          setErrorMessage(data.error || "Failed to analyze message. Please retry.");
        }
        setIsLoading(false);
        return;
      }

      onAnalysisComplete(data, { text: hasText ? text : undefined, moneySent });
    } catch (err: any) {
      console.error("Analysis network error:", err);
      setErrorMessage("Unable to connect to the analysis server. Please check your network connection.");
    } finally {
      clearTimeout(timer1);
      clearTimeout(timer2);
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full glass-panel-elevated p-6 sm:p-8 rounded-3xl border border-accent-blue/20 shadow-2xl relative overflow-hidden">
      {/* Background glow orb */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-accent-blue/15 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center space-x-2">
          <span>{t.form.title}</span>
        </h2>
        <p className="text-sm text-slate-300 mt-1">
          {t.form.subtitle}
        </p>
      </div>

      {/* Error or Setup Required Banner */}
      {errorMessage && (
        <div className="mb-6 p-5 rounded-2xl bg-concern-high/15 border border-concern-high/40 text-red-200">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
            <div className="flex-1 text-sm">
              <p className="font-semibold">{errorMessage}</p>
              {setupRequiredInfo && (
                <div className="mt-3 p-4 rounded-xl bg-surface/90 border border-slate-700 space-y-2 text-xs text-slate-300">
                  <div className="flex items-center space-x-1.5 text-accent-cyan font-bold">
                    <KeyRound className="w-4 h-4" />
                    <span>How to set up your free Gemini API Key:</span>
                  </div>
                  <ol className="list-decimal list-inside space-y-1.5 pt-1 text-slate-300">
                    <li>
                      Visit{" "}
                      <a
                        href="https://aistudio.google.com/apikey"
                        target="_blank"
                        rel="noreferrer"
                        className="text-accent-cyan underline inline-flex items-center space-x-1"
                      >
                        <span>Google AI Studio</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>{" "}
                      and generate a free Gemini API key.
                    </li>
                    <li>
                      Create a <code className="text-accent-cyan">.env.local</code> file in this project root.
                    </li>
                    <li>
                      Add: <code className="text-accent-cyan">GEMINI_API_KEY=your_key_here</code> and{" "}
                      <code className="text-accent-cyan">GEMINI_MODEL=gemini-2.5-flash</code>.
                    </li>
                    <li>Restart or reload the app to run live multimodal analyses.</li>
                  </ol>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Input Mode Tabs */}
      <div className="flex items-center space-x-2 p-1.5 rounded-2xl bg-surface border border-surface-border mb-6">
        <button
          type="button"
          onClick={() => setActiveTab("text")}
          className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl text-sm font-semibold transition-all ${
            activeTab === "text"
              ? "bg-accent-blue text-white shadow-glow"
              : "text-slate-400 hover:text-white"
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>{t.form.tabText}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("image")}
          className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl text-sm font-semibold transition-all ${
            activeTab === "image"
              ? "bg-accent-blue text-white shadow-glow"
              : "text-slate-400 hover:text-white"
          }`}
        >
          <ImageIcon className="w-4 h-4" />
          <span>{t.form.tabImage}</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Tab 1: Text Input */}
        {activeTab === "text" && (
          <div className="space-y-2">
            <div className="relative">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                maxLength={10000}
                rows={6}
                placeholder={t.form.textPlaceholder}
                className="w-full p-4 rounded-2xl bg-surface/90 border border-surface-border text-white placeholder-slate-500 focus:outline-none focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan transition-all text-sm resize-y leading-relaxed font-mono"
              />
              <div className="absolute bottom-3 right-4 text-[11px] text-slate-500">
                {text.length} / 10,000 {t.form.charCount}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Screenshot Upload */}
        {activeTab === "image" && (
          <div className="space-y-3">
            {!filePreview ? (
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center cursor-pointer transition-all ${
                  isDragging
                    ? "border-accent-cyan bg-accent-cyan/10"
                    : "border-surface-border hover:border-accent-blue/50 bg-surface/60"
                }`}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={(e) => e.target.files?.[0] && handleFileChange(e.target.files[0])}
                  accept="image/png,image/jpeg,image/webp"
                  className="hidden"
                />
                <div className="flex flex-col items-center justify-center space-y-3">
                  <div className="p-3.5 rounded-full bg-surface-elevated text-accent-cyan shadow-glow-cyan">
                    <UploadCloud className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {t.form.uploadTitle}
                    </p>
                    <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                      {t.form.uploadHint}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-surface border border-surface-border flex items-center justify-between">
                <div className="flex items-center space-x-3 overflow-hidden">
                  {/* Thumbnail */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={filePreview}
                    alt="Uploaded Evidence"
                    className="w-16 h-16 object-cover rounded-xl border border-slate-700"
                  />
                  <div className="truncate">
                    <p className="text-sm font-semibold text-white truncate max-w-xs">
                      {selectedFile?.name}
                    </p>
                    <p className="text-xs text-slate-400">
                      {selectedFile ? (selectedFile.size / 1024).toFixed(1) : 0} KB •{" "}
                      {selectedFile?.type}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={removeSelectedFile}
                  className="p-2 rounded-xl text-slate-400 hover:text-red-400 hover:bg-surface-elevated transition-colors"
                  title={t.form.removeFile}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Optional Context Field */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wider">
            {t.form.contextLabel}
          </label>
          <input
            type="text"
            value={context}
            onChange={(e) => setContext(e.target.value)}
            placeholder={t.form.contextPlaceholder}
            className="w-full px-4 py-3 rounded-xl bg-surface/90 border border-surface-border text-white placeholder-slate-500 focus:outline-none focus:border-accent-cyan text-sm"
          />
        </div>

        {/* Emergency Toggles */}
        <div className="space-y-3 pt-2">
          <label className="flex items-start space-x-3 p-3.5 rounded-2xl bg-surface border border-surface-border hover:border-slate-600 transition-colors cursor-pointer">
            <input
              type="checkbox"
              checked={moneySent}
              onChange={(e) => setMoneySent(e.target.checked)}
              className="mt-1 w-4 h-4 rounded text-accent-blue focus:ring-accent-blue bg-surface-elevated border-slate-600"
            />
            <div className="text-xs">
              <span className="font-semibold text-white block">
                {t.form.moneySentLabel}
              </span>
              {moneySent && (
                <span className="text-amber-400 mt-1 block font-medium">
                  ⚠️ {t.form.moneySentWarning}
                </span>
              )}
            </div>
          </label>

          <label className="flex items-start space-x-3 p-3.5 rounded-2xl bg-surface border border-surface-border hover:border-slate-600 transition-colors cursor-pointer">
            <input
              type="checkbox"
              checked={credentialsShared}
              onChange={(e) => setCredentialsShared(e.target.checked)}
              className="mt-1 w-4 h-4 rounded text-accent-blue focus:ring-accent-blue bg-surface-elevated border-slate-600"
            />
            <div className="text-xs font-semibold text-white">
              {t.form.credentialsSharedLabel}
            </div>
          </label>
        </div>

        {/* Privacy Notice & Consent Checkbox */}
        <div className="p-4 rounded-2xl bg-surface/60 border border-surface-border text-xs text-slate-300 space-y-2">
          <div className="flex items-center space-x-2 text-accent-cyan font-semibold">
            <Lock className="w-3.5 h-3.5" />
            <span>Zero-Storage & URL Safety Guarantee</span>
          </div>
          <p className="text-[11px] text-slate-400">
            {t.form.privacyConsentNotice}
          </p>
          <label className="flex items-center space-x-2 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={privacyConsent}
              onChange={(e) => setPrivacyConsent(e.target.checked)}
              className="w-3.5 h-3.5 rounded text-accent-blue bg-surface border-slate-600"
            />
            <span className="text-[11px] text-slate-300">
              {t.form.privacyConsent}
            </span>
          </label>
        </div>

        {/* Submit Button & Loading State */}
        <div>
          {isLoading ? (
            <div className="w-full p-6 rounded-2xl bg-surface-elevated border border-accent-blue/40 text-center space-y-3">
              <div className="flex items-center justify-center space-x-3 text-accent-cyan font-semibold text-sm">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>{t.form.submittingButton}</span>
              </div>
              <div className="w-full bg-surface rounded-full h-2 overflow-hidden border border-slate-700">
                <div
                  className="bg-gradient-to-r from-accent-blue to-accent-cyan h-2 rounded-full transition-all duration-700 ease-out"
                  style={{ width: `${loadingStep * 33}%` }}
                />
              </div>
              <p className="text-xs text-slate-400 italic">
                {t.form.estimatedWait}
              </p>
            </div>
          ) : (
            <button
              type="submit"
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-accent-blue to-accent-cyan text-white font-bold text-base hover:opacity-95 transition-all shadow-glow flex items-center justify-center space-x-2 group"
            >
              <Sparkles className="w-5 h-5 text-white group-hover:rotate-12 transition-transform" />
              <span>{t.form.submitButton}</span>
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
