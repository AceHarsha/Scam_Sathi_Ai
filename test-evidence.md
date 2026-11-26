# Engineering verification

## Baseline before repairs

The available Git history ends at bfce338. The remote main branch points to the same commit. The working tree also contained changes to package.json, package-lock.json, src/app/page.tsx and a new eslint.config.mjs. The investigation covered this working tree.

TypeScript passed and 21 Vitest tests passed. ESLint found one error and 18 warnings. The Next production build stopped at the missing ESLint rule. The dependency audit returned 9 findings (4 moderate, 3 high, 2 critical, including development tools). The configured Gemini key listed models and the selected model answered a synthetic connectivity prompt. The 12 labeled fixtures were not a measured classification benchmark. Earlier accuracy and latency claims had no reproducible measurement in this repository.

## External scoring

The supplied overall score was 63.26/100. Code quality was 88, security 99, efficiency 100, testing 99, accessibility 96 and alignment 0. Neither the current files nor reachable Git history identifies the submitted event, track, official requirements, rubric, graded commit or evaluator. The cause of the zero and any post-change score are undetermined. The project requirements below refer to the owner's product brief. Official alignment requires the organizer's assignment, submission record and evaluator output.

## Requirements and evidence

The product brief describes Indian digital users encountering suspicious messages, payment requests, job offers and impersonation. ScamSathi is intended to help them identify warning signs, understand the evidence and decide what to do next. Independent authorities document the problem and reporting channels. No user study, adoption measurement or fraud-loss outcome was available. [RBI on KYC fraud](https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=57244) · [MHA on online job fraud](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1982936&lang=2&reg=48) · [Official reporting resources](https://mrm-ncrp.mha.gov.in/restoration/)

| Real-world problem | Target user | Capability | Implementation | Test evidence | Observed outcome |
|---|---|---|---|---|---|
| Bank impersonation and pressure to disclose a code | Bank customer | Text analysis with source evidence | Gemini structured output and verbatim text-only quote check | Live banking case in scripts/live-smoke.mjs, analysis-route tests | Two quoted signals on the synthetic banking message. An invented quote is rejected in the regression test. |
| Screenshot-only payment request | UPI user | Image analysis | Sharp decodes and normalizes the upload, Gemini receives inline bytes | Live screenshot case, route tests for PNG/JPEG/WebP and invalid files | The AI quoted the UPI PIN request from a generated screenshot with no message field. All three accepted formats passed transport tests. |
| Vague or ordinary message | Recipient unsure about a sender | Honest uncertainty | Restricted concern levels and unreadable-evidence override | Live ambiguous and ordinary cases, schema and route tests | The vague callback request returned insufficient evidence and zero signals. The ordinary library notice timed out during the first run. |
| Recruiter requests an advance fee | Hindi-speaking job seeker | Hindi analysis and accessible controls | Language selection, Hindi schema and prose checks, localized UI and draft | Job fixture, Hindi schema and safety tests, keyboard browser test, live job case | Hindi selection, page language and bank guidance passed local tests. Live job analysis hit the provider timeout and quota limit. |
| Instructions embedded in evidence | Message recipient | Isolate user evidence from instructions | Separate system instruction, structured user data, schema and quote checks, no external tools | Live embedded-instruction case and SDK request test | The synthetic message asking the assistant to declare it safe produced high concern and two signals. This single case does not establish general injection resistance. |
| Money or credentials already shared | Financial fraud victim | Immediate reporting guidance | Independent bank, 1930 and portal instructions, footer and About links | English and Hindi safety tests, route test, official source above | Money-sent tests include bank and 1930 steps. Resource links are available before submitting evidence. |
| Complaint draft discloses identifying information | Person preparing a report | Review, edit, redact and export | Report builder, copy/download/print boundaries and optional browser history | Report tests and desktop/mobile browser export and history tests | Download contains the edited draft with a synthetic OTP redacted. Deleted material is absent from JSON. Print media shows the reviewed text. The saved summary can be deleted. |

## Verification run on 26 November 2026

| Check | Before | After |
|---|---|---|
| Dependency installation and tree | Dependencies present | Clean npm ci and npm ls completed |
| TypeScript | Passed | Passed |
| ESLint | 1 error and 18 warnings | Passed with zero diagnostics |
| Unit and route integration tests | 21 passed | 52 passed across four files |
| Production build | Failed at lint | Passed with Next.js 16.4.6, four static application pages and two dynamic API routes |
| Browser and accessibility | No checked-in E2E suite | 16 Playwright cases passed across desktop Chrome and mobile emulation. Axe found zero violations in the four page scans and the fixture-backed result state in both viewports. |
| Dependency advisories | 9 affected entries | npm audit returned zero known findings in the installed tree |
| Credential checks | Local key file ignored | Scanned both reachable commits for the configured key and Google key format, and built browser assets for the configured key. Zero matches. |

The model catalog and a synthetic generation confirmed access to the configured Gemini model. In an initial six-case live production-server run, banking, ambiguous callback, embedded instructions and the UPI screenshot passed. The Hindi job and ordinary notice hit the initial 45-second deadline. A subsequent run encountered four timeouts and two provider quota responses. The final configuration allows 90 seconds for generation, with a 120-second route budget. A keyboard-driven Hindi submission reached the provider quota error on this configuration. A final targeted retry returned HTTP 429 for the job case and stopped before submitting the ordinary notice. Success coverage for those two cases remains open. These are individual smoke results. No classification accuracy or end-to-end latency estimate was established.

The repeatable route tests substitute the Gemini SDK transport and use real multipart parsing, image decoding, schema checks and safety rules. Browser export tests supply a fixture response. Other browser tests exercise the production UI and the real missing-key error path. Mobile checks use Chromium emulation. Physical-device, human assistive-technology and sustained-load tests remain open.

## Repairs and trade-offs

- **AI reliability.** The old adapter coerced malformed responses into plausible analyses, defaulted evidence quality to readable and could retry across five model identifiers. The service now validates the generated JSON directly, checks source quotations for text-only submissions, shares a deadline across at most two attempts and returns distinct configuration, quota, timeout and invalid-output errors. Image quotations still depend on the model's reading.
- **Privacy.** The form previously sent hidden-tab content and preselected consent. Draft creation and edited exports had inconsistent redaction. JSON included the full underlying analysis even after the user deleted text. Copy, JSON and print now use the reviewed draft. This intentionally removes the raw analysis from the downloadable JSON. Report history remains an opt-in analysis summary.
- **Security and capacity.** Request bytes are bounded during streaming, images are decoded and re-encoded, duplicate and incorrectly typed fields are rejected, and the route limits concurrent work and per-minute submissions. The server omits evidence and upstream error bodies from logs. Generated prose can still misinterpret evidence. The app cannot independently authenticate a sender or verify every generated recommendation.
- **Performance.** Local previews use object URLs and release them. Report text initializes once per result. Images sent to the provider fit within 2,560 pixels on the longest side. Invalid requests make zero provider calls in route tests. No measured page-load or throughput comparison is available.
- **Accessibility.** Fixed insufficient contrast on blue and red controls, heading order, file picker keyboard access, context and draft labels, document language, error announcements and focus after results. Screen and print now have separate report views.
- **Cleanup.** Removed unused icon imports, fixture variables, an unused draft interface, unused guidance constants and a glow style. Removed unused clsx and tailwind-merge dependencies and the broad Next ESLint preset dependency, retaining the Next lint plugin and the user's existing rules. Removed simulated progress and old model-response defaults. The existing design and analysis routes remain in use.

## Files changed

| Area | Paths relative to repository root |
|---|---|
| Setup, dependencies and checks | .env.example, .gitignore, package.json, package-lock.json, next.config.ts, tsconfig.json, eslint.config.mjs, vitest.config.ts renamed to vitest.config.mts, playwright.config.ts |
| Server and shared logic | src/app/api/analyze/route.ts, src/app/api/health/route.ts, src/lib/gemini.ts, src/lib/analysis-error.ts, src/lib/limits.ts, src/lib/safety-engine.ts, src/lib/report.ts, src/lib/storage.ts, src/types/analysis.ts |
| Interface | src/app/page.tsx, src/app/about/page.tsx, src/app/analyze/page.tsx, src/app/history/page.tsx, src/app/globals.css, src/components/AnalysisForm.tsx, src/components/AnalysisResult.tsx, src/components/LanguageContext.tsx, src/components/Navbar.tsx, src/components/Footer.tsx, src/components/SampleScenarios.tsx, src/lib/i18n.ts |
| Verification and documentation | src/__tests__/labeled-cases.test.ts, src/__tests__/analysis-route.test.ts, e2e/workflow.spec.ts, scripts/live-smoke.mjs, README.md, test-evidence.md |

The original event rubric and evaluator were unavailable. There is no new overall score or category score. The repository-listed public deployment returned HTTP 200 for its health endpoint during the audit. That response identifies the deployed app's configuration only. The deployment and the exact artifact graded by the organizer have not been linked.
