# ScamSathi AI (स्कैमसाथी AI)

**India's Digital Scam Awareness & Incident-Preparation Assistant**  
*From suspicious message to safer next steps, with evidence-grounded AI explanations in English and Hindi.*

[![Version](https://img.shields.io/badge/version-MVP%201.0-blue.svg)](#)
[![Next.js](https://img.shields.io/badge/Next.js-15.5-black.svg)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8.svg)](https://tailwindcss.com/)
[![Tests](https://img.shields.io/badge/Vitest-21%20Passed-brightgreen.svg)](#)
[![Gemini Multimodal](https://img.shields.io/badge/Google%20Gen%20AI-SDK%20v3.6-blueviolet.svg)](https://aistudio.google.com/)

---

## 🛡️ Mission & Overview

Every day, millions of Indian students, senior citizens, UPI users, and small business owners receive deceptive SMS, WhatsApp forwards, fake work-from-home offers, and electricity disconnection threats. 

**ScamSathi AI** provides a fast, privacy-preserving, and evidence-grounded assistant that:
1. Analyzes suspicious text and screenshots via **multimodal Google Gemini Flash**.
2. Highlights exact evidence-backed red flags (artificial urgency, advance fees, OTP/PIN manipulation).
3. Prepares an official, user-reviewed **Incident Report Draft** with personal credentials automatically redacted.
4. Guides victims directly to verified national resources: **Helpline 1930** and **[cybercrime.gov.in](https://cybercrime.gov.in)**.

---

## ⚡ Key Features & Safety Guarantees

- **Trendy Cyber-Safety UI:** High-contrast dark theme (`#080D18`), neon accents, glassmorphic headers, responsive mobile layout (375px+).
- **Multimodal Analysis:** Handles pasted messages (up to 10,000 characters) and screenshots (PNG, JPEG, WebP up to 4 MB).
- **Strictly Grounded (No False Safety):** Uses categories `HIGH_CONCERN`, `NEEDS_REVIEW`, and `INSUFFICIENT_EVIDENCE`. *Never displays a false "100% Safe" badge.*
- **Zero URL Visiting (SSRF Prevention):** Suspicious links are defanged into inert text (e.g. `[Suspicious Link: hxxp://...]`). ScamSathi never visits, opens, or previews external links.
- **Sensitive Data Redaction:** Automatically strips OTPs, UPI PINs, 16-digit card numbers, and 12-digit Aadhaar IDs from drafts and saved summaries.
- **Opt-in Local History:** Saved reports live exclusively in browser `localStorage`. No remote database storage of screenshots or incident data.
- **Bilingual Interface:** Full toggle between English and Hindi (हिंदी) across navigation, forms, results, and action steps.
- **Truthful Setup State:** When `GEMINI_API_KEY` is not configured, ScamSathi transparently displays setup instructions instead of inventing fake AI responses.

---

## 🚀 Quickstart Guide

### 1. Prerequisites
- **Node.js** >= 18.x (Node 22+ recommended)
- **npm** or **pnpm**

### 2. Clone & Install Dependencies
```bash
git clone https://github.com/your-username/scam-sathi-ai.git
cd scam-sathi-ai
npm install
```

### 3. Configure Environment Variables
Copy the sample environment file:
```bash
cp .env.example .env.local
```
Add your free Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey):
```env
GEMINI_API_KEY=your_actual_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash
```

### 4. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Testing & Verification

Run the comprehensive unit test suite:
```bash
npm test
```
*Executes 21 Vitest tests covering magic bytes, sensitive number redactions, inert URL transformations, Zod schemas, and 12 benchmark evaluation scenarios.*

Run the TypeScript typecheck:
```bash
npx tsc --noEmit
```

Build the production bundle:
```bash
npm run build
```

Verify the health check endpoint:
```bash
curl http://localhost:3000/api/health
```

---

## 🏛️ Application Architecture & Routes

| Route | Purpose |
|-------|---------|
| `/` | Landing page featuring cyber hero, sample scenarios, and core safety guarantees. |
| `/analyze` | Interactive analysis workspace supporting text paste, screenshot upload, urgent flags, and live result dashboard. |
| `/history` | Opt-in local session storage manager with single-item deletion, clear-all, and local-only disclosures. |
| `/about` | Threat model, operational boundaries, anti-phishing disclosures, and verified reporting links. |
| `/api/analyze` | Server-side Gemini multimodal analysis endpoint with magic byte validation and deterministic safety engine. |
| `/api/health` | App readiness and model status check (never exposes secret keys). |

---

## 📞 Official Emergency Resources

- **National Cybercrime Helpline:** `1930` (Toll-free emergency helpline for financial fraud in India).
- **National Cybercrime Reporting Portal:** [https://cybercrime.gov.in](https://cybercrime.gov.in)
- **Bank Golden Hour Protocol:** If money was transferred, immediately contact your bank's verified customer care number (printed on your debit card or inside your official banking app) to freeze transactions.

---

## ⚖️ Boundaries & Disclaimers

> **Disclaimer:** ScamSathi AI is an educational awareness and incident-preparation tool developed independently. It is **NOT** a law enforcement agency, bank, or government portal. It does **not** automatically submit police reports and cannot determine legal guilt or authenticate senders. Users must verify all sensitive transactions through official channels.

---

## 🚢 Deploying to Vercel

1. Push your code to GitHub.
2. Import the project into [Vercel](https://vercel.com).
3. In Project Settings -> Environment Variables, add:
   - `GEMINI_API_KEY`: Your Google AI Studio API key.
   - `GEMINI_MODEL`: `gemini-2.5-flash`
4. Deploy! Next.js App Router will automatically build with serverless Node.js runtime for the `/api/analyze` route.
