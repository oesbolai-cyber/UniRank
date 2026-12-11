# UniCriteria — Comprehensive Project Documentation

## 1. Executive Summary
**Project Name:** UniCriteria (Top World Universities, Admission Requirements & AI IELTS Prep Platform)  
**Project Type:** Full-Stack Web Application (Single-Page React Frontend + Node.js/Express Backend + WebSocket Live Audio Bridge)  
**Primary Language of UI:** Russian (with English academic terminology, IELTS modules, and model essays)  

UniCriteria is an all-in-one digital platform designed to help high school students, international applicants, and academic advisors plan and execute admission to top global universities. The platform combines a curated database of **163 leading universities across 5 global regions**, an automated admission chance calculator, side-by-side comparison, personalized multi-phase roadmaps, application checklist tracking, essay and recommendation libraries, an AI admissions consultant, and a full-featured AI IELTS Coach with real-time voice simulation.

---

## 2. Problem Statement & Project Goals

### 2.1 Problem Statement
International university applicants face several major challenges when preparing for admission abroad:
1. **Fragmented Requirements:** Admission criteria (GPA scales, IELTS/TOEFL minimums, Digital SAT/ACT policies, national diploma rules like IB/A-Levels/Foundation) are scattered across hundreds of university websites.
2. **Financial Opacity:** Students often cannot easily distinguish between Need-Blind universities (100% financial need coverage for international students), Need-Aware admissions, tuition-free European public universities, and merit-based Full-Ride scholarships.
3. **Lack of Self-Assessment Tools:** Applicants struggle to realistically categorize universities into *Reach*, *Target*, and *Safety* based on their current academic profile.
4. **High Cost of Preparation:** Quality IELTS writing/speaking coaching, admissions consulting, and personalized timeline planning are expensive and inaccessible to many students.

### 2.2 Project Objectives
- Centralize verified admission requirements, rankings (QS, THE, ARWU), tuition costs, and deadlines for **163 top universities** in one searchable interface.
- Provide an algorithmic **Admission Chance Calculator** that evaluates GPA, language scores, and SAT results against real thresholds.
- Enable **application tracking and personalized roadmap generation** without requiring mandatory account registration (using client-side persistence).
- Integrate **Google Gemini AI** (text, JSON evaluation, TTS audio, and Live WebSocket voice) for free, instant IELTS training and admissions advising, backed by a deterministic local fallback engine for 100% reliability.

---

## 3. Target Audience & User Scenarios
1. **High School Students (Grades 10–12):** Exploring international universities, estimating admission chances, building a balanced university shortlist, and preparing for IELTS.
2. **Gap-Year & Transfer Applicants:** Comparing tuition tiers, scholarship deadlines, and required application documents across countries.
3. **School Counselors & Teachers:** Using the comparison matrix, Essay/Brag Sheet guides, and personalized roadmaps to advise students.

---

## 4. Detailed Functional Modules

### 4.1 University Catalog & Multi-Criteria Filtering (`FilterBar`, `UniversityCard`, `UniversityModal`)
- **Dataset Scope:** **163 universities** distributed across 5 regions:
  - **USA:** 44 universities
  - **Europe:** 42 universities
  - **Asia:** 34 universities
  - **Canada & Australia:** 22 universities
  - **UK:** 21 universities
- **Search Engine:** Real-time case-insensitive search across English name, Russian name, acronym (e.g., MIT, ETH, NUS), city, country, and top majors.
- **Filter Controls:**
  - **Region:** All, USA, UK, Europe, Asia, Canada & Australia.
  - **Tuition Price Tiers (5 brackets):**
    - `free`: $0 – $3,000 / year (state-subsidized European/Asian universities)
    - `budget`: $3,001 – $15,000 / year
    - `medium`: $15,001 – $35,000 / year
    - `high`: $35,001 – $55,000 / year
    - `premium`: $55,000+ / year (Ivy League & top private institutions)
  - **Financial Aid Flags:** *Need-Blind for International Students* toggle and *Full-Ride Scholarships Available* toggle.
  - **Test Thresholds:** SAT policy filter (*All*, *Required*, *Test-Optional / Test-Blind*) and Maximum IELTS requirement filter.
- **Sorting & Grouping:**
  - Sort by **QS World Ranking**, **Times Higher Education (THE)**, **ARWU**, **Acceptance Rate** (lowest first), or **Tuition** (ascending / descending).
  - Toggleable **Group by Price Tier** view with dynamic per-bracket counts and expandable sections.
- **University Detail Modal (`UniversityModal`):**
  - Campus hero photography (`/public/images/universities/*.jpg`), university motto, founding year, student population, and international student ratio.
  - Detailed admission criteria: minimum & average GPA (4.0 scale), high school diploma expectations, IELTS/TOEFL/Duolingo thresholds, SAT/ACT ranges and policies.
  - Financial breakdown: annual tuition, estimated living costs, aid type, and named scholarships.
  - Deadlines & application portal info (Common App, UCAS, Direct Portal, etc.), early vs. regular deadlines, decision release dates, and application fee.
  - Selection criteria weights (% split across Academics, Extracurriculars, Essays, Interviews/Recommendations).
  - Insider admission tips and an interactive document checklist synced directly to `localStorage`.

### 4.2 Side-by-Side Comparison (`CompareModal`)
- Users can select up to **4 universities** simultaneously from any view (catalog or detail modal).
- Displays a structured comparison matrix covering rankings (QS/THE/ARWU), acceptance rates, GPA/IELTS/TOEFL/SAT requirements, tuition fees, Need-Blind/Full-Ride status, deadlines, and top majors.

### 4.3 Algorithmic Admission Chance Calculator (`ChanceCalculator`)
- **User Inputs:**
  - GPA slider (`3.00` to `4.00` on a 4.0 scale, step `0.05`)
  - Language test toggle (`IELTS` or `TOEFL iBT`) and score input
  - `SAT` score input (`400–1600`) or *"No SAT / Test-Optional"* checkbox
  - Financial aid requirement toggle (`Need Financial Aid`)
  - Target geographic region filter
- **Matching & Scoring Algorithm:**
  1. **GPA Evaluation:** `exceeds` if `userGpa >= minGpa + 0.1`; `below` if `userGpa < minGpa - 0.15`; otherwise `meets`.
  2. **Language Evaluation:** `exceeds` if `userIelts >= minIelts + 0.5` (or `userToefl >= minToefl + 5`); `below` if below minimum; otherwise `meets`.
  3. **SAT Evaluation:** `exempt` if policy is `Test-Blind` or `Test-Optional`; `below` if `Required` and missing or `< lowerSatBound - 30`; `exceeds` if `>= lowerSatBound + 40`; otherwise `meets`.
  4. **Category Classification (`matchType` & `matchScore`):**
     - **Reach (`matchScore` 30 or 55):** Any university with acceptance rate `<= 7.0%` (e.g., Harvard, MIT, Stanford, Oxford, Cambridge, Caltech), OR acceptance rate `<= 18.0%` when at least one metric is `below`.
     - **Target (`matchScore` 60 or 65):** Acceptance rate `<= 18.0%` with all metrics met, OR acceptance rate `> 18.0%` with minor gaps.
     - **Safety (`matchScore` 85):** Acceptance rate `> 18.0%` and GPA, Language, and SAT criteria all satisfied.
  5. **Actionable Output:** Generates tailored *Reasons* and *Action Items* (e.g., retaking IELTS, submitting early for Full-Ride consideration, or highlighting Need-Blind status) and sorts results by match score and QS rank.

### 4.4 My Shortlist & Application Tracker (`MyShortlist`)
- Pre-populated starter shortlist (`MIT`, `Oxford`, `ETH Zurich`) customizable from anywhere in the app.
- Tracks per-university application lifecycle status:
  - `planning` (Planning)
  - `preparing_docs` (Preparing Documents)
  - `submitted` (Submitted)
  - `accepted` (Accepted)
  - `waitlist` (Waitlisted)
  - `rejected` (Rejected)
- Tracks completion progress of required documents per university.

### 4.5 Admissions Roadmaps (`RoadmapGuide` & `PersonalizedRoadmap`)
- **General Roadmap Guide:** Explains the universal multi-year preparation stages (academic foundation, standardized testing, extracurricular spike, essays, applications, financial aid).
- **Personalized Roadmap Generator:** Takes the user's selected shortlist universities and academic profile, assesses profile readiness against each university, and builds a **6-phase chronological timeline** (with specific dates, tasks, priority tags, and printable/downloadable text export).

### 4.6 Essays, Recommendations & Brag Sheet Hub (`EssaysAndRecommendations`)
- **Annotated Essay Bank:** **6 full sample essays** categorized by theme with commentary explaining why they work.
- **Recommendation Letter Library:** **5 sample recommendation letters** from STEM teachers, humanities teachers, and counselors.
- **Cliché vs. Strong Comparison:** Interactive side-by-side table showing weak/overused openings vs. vivid, specific alternatives.
- **Brag Sheet Framework:** **3 structured Brag Sheet sections** helping students summarize achievements before asking teachers for recommendation letters.

### 4.7 AI Admissions Assistant (`AiAssistant`)
- Accessible from the top navigation bar or hero section as an interactive chat interface.
- Sends conversation history and user context to `POST /api/assistant/chat`, answering questions in Russian on admission criteria, financial aid (Need-Blind vs. Need-Aware, DAAD, GKS, MEXT, CSC), essay strategy, and extracurricular positioning.

### 4.8 AI IELTS Coach (`IeltsCoach`, `RealTimeTrainingHub`, `VocabularyGrammarVault`)
A comprehensive IELTS Academic training suite powered by Gemini AI and local fallback logic:
1. **Real-Time Training Hub:**
   - **Live Speaking Examiner (Voice + Text):** Connects via WebSocket (`/api/ielts/live-speaking`) to the Gemini Live API (`gemini-3.8-live`) streaming 16 kHz PCM microphone audio (`audio/pcm;rate=16000`) and receiving real-time British examiner voice (`Kore`) plus live input/output transcriptions. Also supports turn-by-turn text/voice hybrid mode (`POST /api/ielts/live-turn`) with instant Russian coaching (`fluencyNote`, `lexicalUpgrade`, `grammarFix`, `estimatedTurnBand`) and a final Band scorecard (`POST /api/ielts/live-report`).
   - **Academic Reading Drills:** **17 interactive passages** featuring True/False/Not Given, Multiple Choice, and Gap-Fill questions with countdown timers, evidence highlighting, and AI-powered explanations (`POST /api/ielts/explain-reading`).
   - **Academic Listening Drills:** **13 interactive scripts** (single-speaker lectures and multi-speaker dialogues) with AI Text-to-Speech synthesis (`POST /api/ielts/tts` using `gemini-3.8-flash-tts` multi-speaker `Kore`/`Puck` or `gemini-3.8-flash-lite-tts` single-speaker) and browser SpeechSynthesis fallback.
2. **Writing Evaluator:**
   - **8 curated prompts** (Task 1 & Task 2) plus custom prompt mode, built-in exam timer, live word counter, and Band 6.5 vs. Band 8.0 sample essays.
   - Evaluates essays via `POST /api/ielts/evaluate-writing` across all 4 official IELTS criteria (*Task Achievement/Response, Coherence & Cohesion, Lexical Resource, Grammatical Range & Accuracy*), returning sentence-level corrections, C1/C2 vocabulary upgrades, an improved Band 8.5+ rewrite, and a 3-step action plan.
3. **Speaking Evaluator:**
   - **12 speaking topics** across Part 1, Part 2 (Cue Card), and Part 3, evaluated via `POST /api/ielts/evaluate-speaking` with suggested idioms, pronunciation tips, and Band 8.5–9.0 model answers.
4. **Vocabulary & Grammar Vault:**
   - **6 Band 8.0+ lexical clusters**, **6 advanced grammar blueprints** (inversion, cleft sentences, hedging, participle clauses), and **10 timed blitz challenges** (paraphrasing, collocations, error spotting).
5. **Study Plan Generator & Quick Tutor:**
   - Generates a customized 4–12 week daily study schedule (`POST /api/ielts/generate-study-plan`) and answers instant IELTS strategy questions (`POST /api/ielts/chat`).

---

## 5. System Architecture & Technology Stack

### 5.1 Tech Stack
| Layer | Technologies Used |
| :--- | :--- |
| **Frontend Framework** | React 19, TypeScript, Vite 8 |
| **Styling & Animations** | Tailwind CSS v4 (`@tailwindcss/vite`), Lucide React icons, Motion (`motion`) |
| **Backend Server** | Node.js v22, Express 4 (`server.ts`), HTTP + WebSocket Server (`ws`) |
| **AI Integration** | `@google/genai` SDK (`gemini-4-hydrogen`, `gemini-3.8-flash-tts`, `gemini-3.8-flash-lite-tts`, `gemini-3.8-live`) |
| **Client Persistence** | Browser `localStorage` (`unicriteria_saved_ids`, `unicriteria_applications`, `unicriteria_checklists`) |
| **Deployment Target** | Google Cloud Run (`npm run build` → `NODE_ENV=production node server.ts` on port 3000) |

### 5.2 Server-Side AI Resilience & Fallback Engine
All Gemini API calls are executed strictly on the server inside `withTimeout(...)` wrappers (6,500–14,000 ms depending on endpoint). If the API key is missing, rate-limited, or times out, the backend seamlessly invokes deterministic algorithms in `src/server/ieltsFallbackEngine.ts`:
- `evaluateWritingLocally`: Analyzes word count, paragraph count, average sentence length, cohesive markers, and C1/C2 academic vocabulary density to compute Band scores and feedback.
- `evaluateSpeakingLocally`: Evaluates response length and discourse markers to score fluency, lexis, and grammar.
- `generateStudyPlanLocally`: Builds a structured 4–12 week daily schedule tailored to current vs. target Band score and weak areas.
- `generateLiveTurnLocally` & `generateLiveReportLocally`: Drives realistic IELTS Part 1/2/3 follow-up questions and generates final session feedback.
- `explainReadingAnswerLocally` & `getTutorReplyLocally`: Provides targeted rule explanations and exam strategy guidance.

---

## 6. Data Models (TypeScript Interfaces)

### 6.1 University & Admission Models (`src/types/university.ts`)
- **`University`**: `id`, `name`, `nameRu`, `acronym`, `rankQS`, `rankTimes`, `rankARWU`, `country`, `countryCode`, `region`, `city`, `acceptanceRate`, `foundedYear`, `studentsCount`, `internationalStudentsRatio`, `campusImage`, `overviewRu`, `requirements`, `financials`, `applicationSystem`, `earlyDeadline`, `regularDeadline`, `decisionNotification`, `applicationFee`, `requiredDocuments`, `topMajors`, `insiderTips`, `selectionCriteria`, `officialWebsite`, `admissionPortalUrl`.
- **`AdmissionRequirement`**: `minGpa`, `averageGpa`, `highSchoolDiploma`, `minIelts`, `ieltsDetails`, `minToefl`, `toeflDetails`, `duolingoScore`, `satPolicy`, `satRange`, `actRange`, `testNotes`.
- **`FinancialAidInfo`**: `needBlindInternational`, `fullRideAvailable`, `type`, `tuitionUsdPerYear`, `tuitionText`, `livingCostsText`, `aidDescription`, `scholarshipNames`.
- **`SavedApplication`**: `universityId`, `status`, `notes`, `completedChecklist`, `targetIntake`, `dateAdded`.

### 6.2 IELTS Models (`src/types/ielts.ts`)
- **`IeltsWritingEvaluation`**: `overallBand`, `taskAchievement`, `coherenceCohesion`, `lexicalResource`, `grammaticalAccuracy`, `wordCount`, `meetsWordCount`, `corrections`, `vocabularyUpgrades`, `improvedSample`, `actionPlan`.
- **`IeltsSpeakingEvaluation`**: `overallBand`, `fluencyCoherence`, `lexicalResource`, `grammaticalAccuracy`, `pronunciationTips`, `suggestedIdioms`, `modelAnswer`, `feedback`.
- **`IeltsStudyPlan`**: `summary`, `gapAnalysis`, `weeksPlan`, `essentialVocabulary`, `proTips`.
- **`LiveExamFinalReport`**: `overallBand`, `fluencyBand`, `lexicalBand`, `grammarBand`, `pronunciationBand`, `summary`, `strengths`, `improvements`, `upgradedExamples`.

---

## 7. API Specification (`server.ts`)

| Protocol / Method | Route | Request Payload | Response |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | — | `{ status: 'ok', hasApiKey: boolean }` |
| `POST` | `/api/assistant/chat` | `{ messages, context }` | `{ reply: string }` |
| `POST` | `/api/ielts/evaluate-writing` | `{ taskType, prompt, essayText, targetBand }` | `IeltsWritingEvaluation` JSON |
| `POST` | `/api/ielts/evaluate-speaking` | `{ part, question, answerText, targetBand }` | `IeltsSpeakingEvaluation` JSON |
| `POST` | `/api/ielts/generate-study-plan` | `{ currentBand, targetBand, weeks, weakArea, targetUniversities }` | `IeltsStudyPlan` JSON |
| `POST` | `/api/ielts/chat` | `{ message, targetBand }` | `{ reply: string }` |
| `POST` | `/api/ielts/live-turn` | `{ part, topicTitle, topicPrompt, history, userMessage, targetBand }` | `{ examinerReply, microFeedback }` |
| `POST` | `/api/ielts/live-report` | `{ history, targetBand }` | `LiveExamFinalReport` JSON |
| `POST` | `/api/ielts/explain-reading` | `{ questionPrompt, correctAnswer, userAnswer, evidenceText }` | `{ explanation: string }` |
| `POST` | `/api/ielts/tts` | `{ text, lines, isMultiSpeaker }` | `{ audioBase64, mimeType }` or `{ fallback: true }` |
| `WS` | `/api/ielts/live-speaking` | JSON frames (`init`, `audio`, `text`) | JSON frames (`ready`, `audio`, `inputTranscript`, `outputTranscript`, `turnComplete`, `error`) |

---

## 8. UI/UX & Typography System
- **Visual Direction:** Warm academic editorial theme (`#FFFBF5` paper background, `#231A16` ink, terracotta/orange and emerald accents, custom warm scrollbars).
- **Dynamic Typography Switcher:** Users can switch between 3 curated font systems in real time via `data-font-style` on the root container:
  1. **Academic (Default):** `Fraunces` (display serif) + `Outfit` (body sans-serif)
  2. **Classic:** `Cormorant Garamond` (display serif) + `Plus Jakarta Sans` (body sans-serif)
  3. **Modern:** `Outfit` (geometric sans-serif for both display and body)
- **Performance Optimization:** University catalog cards use progressive pagination (`visibleCount` increments of 24) and local static campus images (`/public/images/universities/*.jpg`) for fast loading.

---

## 9. Security, Privacy & Limitations
- **API Key Protection:** `GEMINI_API_KEY` is stored solely in server environment variables (`process.env`) and never exposed to client bundles.
- **No Unnecessary Data Collection:** User shortlists, checklists, and application notes are stored locally in the user's browser (`localStorage`), avoiding server-side PII storage.
- **Known Limitations:**
  - University admission statistics and tuition figures are static dataset snapshots and should be verified on official university portals before final submission.
  - Because persistence is browser-local, clearing browser storage or switching devices resets saved shortlists.

---

## 10. Installation, Build & Deployment

### Environment Configuration (`.env`)
```env
GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
APP_URL="YOUR_HOSTED_APP_URL"
```

### CLI Commands
```bash
# 1. Install all dependencies
npm install

# 2. Run in development mode (Express + Vite middleware on port 3000)
npm run dev

# 3. Run TypeScript static type checking
npm run lint

# 4. Build production frontend bundle into dist/
npm run build

# 5. Start production server (Node.js native TypeScript execution)
NODE_ENV=production npm run start
```

---

## 11. Future Roadmap
- Cloud user authentication and cross-device shortlist synchronization (e.g., Firebase Auth + Firestore).
- Annual automated verification of university tuition, acceptance rates, and application deadlines.
- Interactive SAT Digital & AP/IB score calculators integrated directly with the Chance Calculator.
- Multi-language UI toggle (Russian / Kazakh / English).
