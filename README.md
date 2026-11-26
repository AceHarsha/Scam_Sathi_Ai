# ScamSathi AI · स्कैमसाथी AI

ScamSathi helps people in India interpret a suspicious message or screenshot, understand the evidence, and prepare a report they control. It supports English and Hindi. Intended users include bank customers receiving KYC warnings, job seekers asked to pay recruitment fees, and UPI users facing refund or payment requests.

The Reserve Bank of India documents unsolicited messages that use KYC updates to obtain credentials. The Ministry of Home Affairs also documents organized part-time job fraud. These sources establish the underlying problem. The hackathon assignment and reason for its alignment score remain unverified. [RBI KYC advisory](https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=57244) · [Ministry of Home Affairs job fraud advisory](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1982936&lang=2&reg=48)

## Run locally

Use a supported Node.js LTS release that satisfies the version in package.json. From this repository, run the following commands. For a fresh setup, copy the example and edit the server key in your local file.

```sh
npm ci
cp -n .env.example .env.local
```

Set `GEMINI_API_KEY` to a key with Gemini API access and available generation quota. Optionally set `GEMINI_MODEL` to a multimodal model available to that account. The default is `gemini-3.5-flash`. Keep both variables server-side. Restart the server after editing them. [Google AI Studio](https://aistudio.google.com/apikey)

```sh
npm run dev
```

Open the app at [localhost:3000](http://localhost:3000). For a production build, run `npm run build` and then `npm start`. The health endpoint at `/api/health` reports local configuration and input limits. A successful generation also requires valid credentials, network access and provider capacity.

## Demonstration

1. Select the KYC or job example on the home page. Choose English or हिंदी, review the sample and consent to sending it to Gemini. Select Analyze.
2. Compare each quoted warning sign with the source. Read what remains uncertain. For an alternate case, submit “Hello, please call me” or upload a synthetic screenshot of a request for a UPI PIN to receive a refund.
3. Select the transferred-money option to see bank and 1930 guidance. The service exposes reporting resources even when AI analysis is unavailable. The Ministry of Home Affairs lists 1930 for financial fraud and cybercrime.gov.in for reporting. [Official reporting information](https://mrm-ncrp.mha.gov.in/restoration/)
4. Edit the draft and remove unnecessary identifying details. Copy, print or download the reviewed text. Saving a result to local history is a separate opt-in action that saves an analysis summary. Open History to delete it.

## How analysis works

| Component | Responsibility |
|---|---|
| Next.js app and React forms | Collect the visible evidence and consent, display source quotations and uncertainties, and let users edit and export a draft. Screenshots have local object-URL previews. |
| Node route at `POST /api/analyze` | Accept multipart text, image or both. Validate field types, language, flags, size and image signatures. Decode the image, apply orientation, resize and strip metadata before transmission. |
| Server-side Gemini integration | Interpret varied wording and screenshot content together, explain deceptive tactics and return structured findings in the requested language. This is the task that needs language and vision understanding. |
| Deterministic checks | Validate the output schema, language tag and text-only quotations. Reject unsupported output. Treat unreadable evidence as insufficient. Add official guidance according to money or credentials already shared. |
| Browser report and history | Redact common credential patterns, build the editable draft and export the reviewed text. Retain at most 20 opted-in summaries in browser storage. |

The API accepts up to 10,000 message characters, 2,000 context characters and one PNG, JPEG or WebP up to 4 MiB and 16 megapixels. The model receives image bytes and text. Submitted URLs render as text and the application does not fetch them. Ordinary analysis makes one provider request. A missing custom model can trigger one fallback to the default. Quota, validation and authentication failures surface to the caller. [Google structured output documentation](https://ai.google.dev/gemini-api/docs/structured-output)

## Privacy and deployment

Remove private details before submitting evidence. The app sends the selected content to Google for processing. The app has no incident database. Provider handling depends on the API account terms. Pattern-based redaction can miss names, contact details and unfamiliar credential formats. Anyone with access to the browser profile can read saved summaries. [Gemini API terms](https://ai.google.dev/gemini-api/terms)

Deploy the built app to a Node-capable host with HTTPS, server-side secrets, native Sharp support, multipart upload capacity and a request duration of up to 120 seconds. Generation has a 90-second deadline. One running instance admits four concurrent analysis requests and up to 20 analysis submissions per rolling minute. Replicas have independent limits. A wider rollout needs a shared quota budget, trusted ingress rate limits and provider capacity. Browser history stays on the originating device.

## Verification and limits

```sh
npm run typecheck
npm run lint
npm test
npm audit
npm run build
npx playwright install chromium
npm run test:e2e
```

The browser suite starts a local production server. To use installed Chrome, run `CHROME_CHANNEL=chrome npm run test:e2e`. To exercise the real provider, start a separately configured local server and run `npm run test:live`. The live script sends six synthetic examples and consumes quota. To select individual cases, run `npm run test:live -- job ordinary`.

The engineering audit recorded 52 passing Vitest checks, 16 passing browser checks and zero npm advisory findings. Live Gemini returned evidence for a banking message and a UPI screenshot. Timeouts and quota errors also occurred. Screenshots can be misread, plausible messages can still be fraudulent, and sender identity and account status require independent verification. Results and outstanding checks are documented in the [engineering report and traceability matrix](./test-evidence.md).
