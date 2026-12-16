# Graph Report - web belajar kanji  (2026-12-16)

## Corpus Check
- 151 files · ~1,302,080 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 6, .ndjson 2, .example 1)

## Summary
- 1039 nodes · 2163 edges · 92 communities (79 shown, 13 thin omitted)
- Extraction: 91% EXTRACTED · 9% INFERRED · 0% AMBIGUOUS · INFERRED: 190 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0342d009`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- questions/page.tsx
- exercises.ts
- JlptQuizSession.tsx
- [subLevel]/quiz/page.tsx
- react
- Project Task Tracker (Phases 1-16)
- compilerOptions
- db
- KanjiCard Component
- scripts
- dependencies
- KanjiCsvModal
- POST /api/auth/register
- KanjiPaham App Icon (src/app/icon.png)
- Next.js Agent Rules
- POST /api/user/quiz-result
- Mobile-First & Strict TypeScript Standards
- postcss.config.mjs
- GET /api/quiz/jlpt
- { GET, POST }
- VocabExamSession.tsx
- Decision & Implementation Log
- next
- ATTRIBUTION.md
- audio-storage.ts
- 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination
- kanji/page.tsx
- prisma.ts
- next
- seed-exercises.ts
- kanji.ts
- seed-db.ts
- VocabExamPractice.tsx
- 2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker
- next-auth
- steps
- useToast
- JlptQuizHub.tsx
- exercises/vocab/route.ts
- next
- AdminAudioField
- 2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)
- 2026-11-29 — Proposed Plan: Dedicated Nested URLs for Every Exam & Quiz Page
- kanji-csv.ts
- 2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)
- prisma.ts
- useToast
- 2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline
- AdminLevelsPage
- learn/page.tsx
- 2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining)
- import/route.ts
- RadicalKanjiGrid.tsx
- types.ts
- useJapaneseSpeech
- KanjiCard
- eslint.config.mjs
- 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket
- 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)
- DokkaiPassage
- 2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs
- 2026-12-05 — Analisis & Rencana Optimasi Query / Lazy Fetch (`/learn`, `/quiz/dokkai`, `/learn/radicals`)
- vercel.json
- admin.ts
- normalizeDokkaiLimit
- computeMissingReadings
- 2026-12-14 — Proposed Plan 18.9: Full Bilingual Enrichment for All Remaining N3 Sub-Levels (1–37, excluding completed 16)
- Implementation & Completion Report (18.7)
- AdminAudioField.tsx
- set-password/route.ts
- KanaClient.tsx
- KanjiCard.tsx
- audio/route.ts
- DokkaiReader
- [subLevel]/page.tsx
- 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`
- export/route.ts
- 2026-11-29 — Backlog Feature Proposal 18.1: Kanji & Nested Vocab CSV Export + Safe Merge/Upsert Import
- 2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits
- 2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers
- 2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`)
- 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment)
- 2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls
- 2026-12-14 — Review & Cleanup: Remove Redundant Kanji Header Audio Button (`KanjiCard.tsx`)

## God Nodes (most connected - your core abstractions)
1. `next` - 75 edges
2. `requireStaff()` - 55 edges
3. `lucide-react` - 42 edges
4. `auth` - 41 edges
5. `Decision & Implementation Log` - 40 edges
6. `react` - 37 edges
7. `prisma` - 33 edges
8. `useLanguage()` - 31 edges
9. `useToast()` - 25 edges
10. `normalizeDokkaiLimit()` - 22 edges

## Surprising Connections (you probably didn't know these)
- `Implementation & Completion Report` --references--> `queryDokkaiPassages()`  [INFERRED]
  log.md → src/lib/exercises.ts
- `Proposed Plan (Awaiting User Approval)` --references--> `VocabExamQuestion`  [INFERRED]
  log.md → src/lib/types.ts
- `Target & Configuration Check` --references--> `DokkaiPassage`  [INFERRED]
  log.md → src/lib/types.ts
- `Proposed Action (Awaiting User Confirmation)` --references--> `uploadAudioToSupabase()`  [INFERRED]
  log.md → src/lib/audio-storage.ts
- `Implementation & Completion Report` --references--> `generateElevenLabsAudio()`  [INFERRED]
  log.md → src/lib/audio-storage.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **KanjiPaham Core Learning & Assessment Loop** — readme_kana_module, readme_kanji_curriculum, readme_kanjicard, readme_quiz_system, readme_weak_kanji_tracker [EXTRACTED 1.00]
- **KanjiPaham Authentication & Security Architecture** — docs_security_password_policy, docs_security_auth_flow, docs_security_api_protection, docs_task_oauth_password_gate, readme_multi_role_auth [INFERRED 0.95]
- **KanjiPaham Data & Localization Pipeline** — docs_architecture_kanji_data_source, docs_architecture_kanjivg_hex_convention, docs_task_jaisho_localization, docs_task_hybrid_kanji_fetching, readme_model_kanji [INFERRED 0.95]

## Communities (92 total, 13 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, prisma@^5.22.0, tailwindcss@^4, @tailwindcss/postcss@^4, tsx@^4.23.13, @types/bcryptjs@^2.4.6, @types/node@^20, @types/react@^19 (+14 more)

### Community 1 - "questions/page.tsx"
Cohesion: 0.14
Nodes (7): Findings, QuestionBankRow, QuestionPreview, QuestionsDashboard(), AdminBankItemsModal(), CustomQuestionItem, Props

### Community 2 - "exercises.ts"
Cohesion: 0.25
Nodes (11): DokkaiDetailPage(), Props, getDokkaiListIndex, getDokkaiPassageById, getDokkaiPassageBySlug(), getDokkaiSlugIndex, loadVocabExamQuestionsUncached(), parseStringRecord() (+3 more)

### Community 3 - "JlptQuizSession.tsx"
Cohesion: 0.13
Nodes (17): 2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`), 2026-11-27 — Ponytail Audit Cleanup, Implementation & Completion Report, Implementation & Completion Report, Proposed Plan & User Approval, Proposed Plan & User Request, AnswerState, JLPTQuestion (+9 more)

### Community 4 - "[subLevel]/quiz/page.tsx"
Cohesion: 0.16
Nodes (14): AnswerState, Mode, QuizHeader(), QuizPage(), goMCQNext(), nextCard(), persistSubLevelAttempt(), startFlashcard() (+6 more)

### Community 5 - "react"
Cohesion: 0.13
Nodes (12): lucide-react, react, AuthErrorContent(), AuthErrorPage(), SetPasswordPage(), KanjiSummaryItem, LevelRow, SubLevelRow (+4 more)

### Community 6 - "Project Task Tracker (Phases 1-16)"
Cohesion: 0.08
Nodes (24): davidluzgouveia/kanji-data Source, Design System Theme & Color Palette, PRD Testing System (Flashcard Match & MCQ), Authentication & JWT Session Flow, Fisher-Yates Quiz Randomization & 5-Mode JLPT Sim (Phase 12), JaIsho Indonesian Dictionary Localization (Phase 13), Roles & Teacher/Admin Dashboard (Phase 16), Project Task Tracker (Phases 1-16) (+16 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "db"
Cohesion: 0.13
Nodes (14): container_name, environment, image, ports, restart, volumes, POSTGRES_DB, POSTGRES_PASSWORD (+6 more)

### Community 9 - "KanjiCard Component"
Cohesion: 0.17
Nodes (10): KanjiVG 5-Digit Hex SVG Convention, KanjiCard UI Specification, KanjiPaham PRD, Developer Info Page (/info), Interactive Kana Learning (/kana), Tiered Kanji Curriculum (/learn), KanjiCard Component, KanjiPaham Platform (+2 more)

### Community 10 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, dev, lint, postinstall, seed:db, seed:exercises, seed:kanji (+6 more)

### Community 11 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, @auth/prisma-adapter@^2.11.3, bcryptjs@^3.0.3, @elevenlabs/elevenlabs-js@^2.80.0, lucide-react@^1.45.0, mammoth@^1.12.3, next@16.3.5, nextjs-toploader@^3.9.17 (+10 more)

### Community 12 - "KanjiCsvModal"
Cohesion: 0.22
Nodes (13): 2026-11-30 — Task 18.4: Sub-Level Range Export (`subLevelFrom`–`subLevelTo`), Fix Dev Server 404, & Verification, Findings & Continuation Context, Implementation & Completion Report (18.4), Implementation & Completion Report (Fix CSV Merge Commit Transaction Timeout), buildExportQuery(), KanjiCsvModal(), buildExportHref(), handleCommitImport() (+5 more)

### Community 13 - "POST /api/auth/register"
Cohesion: 0.29
Nodes (5): Progress Engine, POST /api/auth/register, GET / POST /api/user/progress, User Model, UserProgress Model

### Community 14 - "KanjiPaham App Icon (src/app/icon.png)"
Cohesion: 0.33
Nodes (7): KanjiPaham App Icon (src/app/icon.png), Japanese Motifs (Rising Sun, Pagoda, Mount Fuji, Sakura), Open Book Displaying Kanji (漢字), KanjiPaham Brand Name, Shiba Inu Mascot Wearing Hachimaki, Indonesian Tagline: Kanji Jadi Lebih Mudah, Japanese Tagline: 学んで、もっとわかる

### Community 16 - "POST /api/user/quiz-result"
Cohesion: 0.67
Nodes (3): POST /api/user/quiz-result, QuizResult Model, WeakKanji Model

### Community 25 - "VocabExamSession.tsx"
Cohesion: 0.14
Nodes (19): Implementation & Completion Report (17.7, 17.8, 17.9), Props, VALID_MODES, VocabExamModePage(), FilterMode, Props, QuizRecap(), AnswerState (+11 more)

### Community 26 - "Decision & Implementation Log"
Cohesion: 0.12
Nodes (16): 2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets, 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`), 2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`, 2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic`, 2026-11-29 — Task 17.10: Enable Row Level Security (RLS) on All Remaining Public Tables, Decision & Implementation Log, Findings & Approval, Implementation & Completion Report (+8 more)

### Community 27 - "next"
Cohesion: 0.10
Nodes (25): DELETE(), dynamic, GET(), PATCH(), DELETE(), dynamic, PATCH(), POST() (+17 more)

### Community 29 - "audio-storage.ts"
Cohesion: 0.19
Nodes (16): 2026-11-28 — ElevenLabs CLI Onboarding & Official SDK Integration (`@elevenlabs/elevenlabs-js`), 2026-11-29 — Proposed Plan: Dual ElevenLabs Voice Presets (`Cewek` & `Cowok`) + Selector UI, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval, AudioIntegrationStatus, DEFAULT_VOICE_SETTINGS, ELEVENLABS_VOICE_OPTIONS (+8 more)

### Community 30 - "2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Root-Cause Analysis, User Approval

### Community 31 - "kanji/page.tsx"
Cohesion: 0.09
Nodes (17): AdminKanjiPage(), handleSave(), AdminKanjiRow, EMPTY_FORM, KanjiFormState, LevelOption, SoundHookItem, splitCsv() (+9 more)

### Community 32 - "prisma.ts"
Cohesion: 0.11
Nodes (23): dynamic, PATCH(), dynamic, POST(), dynamic, POST(), dynamic, POST() (+15 more)

### Community 33 - "next"
Cohesion: 0.09
Nodes (27): 2026-11-28 — Login UX, Pointer Cursors, Standalone Burgundy Admin Portal, `/dashboard/kanji` CRUD, and Global `BIZ UDPGothic` Japanese Font, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Proposed Plan & User Request, DashboardLayout(), bizUdpGothic, metadata, plusJakartaSans (+19 more)

### Community 34 - "seed-exercises.ts"
Cohesion: 0.20
Nodes (11): fetchJson(), main(), normalizeUsageWrong(), RawDokkaiPassage, RawDokkaiQuestion, RawVocabExamEntry, RawVocabPara, RawVocabUsage (+3 more)

### Community 35 - "kanji.ts"
Cohesion: 0.14
Nodes (22): Implementation & Completion Report, dynamic, GET(), LevelPage(), getSubLevelTitle(), N5_CATEGORIES, DEFAULT_LEVELS, getKanjiByLevel (+14 more)

### Community 36 - "seed-db.ts"
Cohesion: 0.06
Nodes (45): DATA_DIR, downloadSvg(), KanjiEntry, loadEntries(), main(), sleep(), SVG_DIR, main() (+37 more)

### Community 37 - "VocabExamPractice.tsx"
Cohesion: 0.36
Nodes (6): dynamic, VocabExamPage(), Props, VocabExamPractice(), VocabExamMode, getVocabExamCounts

### Community 38 - "2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker, Extended Plan 17.8 (Awaiting User Approval), Findings, Proposed Plan (Awaiting User Approval), User Answer

### Community 39 - "next-auth"
Cohesion: 0.40
Nodes (4): next-auth@^5.0.0-beta.32, next-auth, next-auth, Session

### Community 40 - "steps"
Cohesion: 0.08
Nodes (25): concurrency, cancel-in-progress, group, name, runs-on, steps, VERCEL_ORG_ID, VERCEL_PROJECT_ID (+17 more)

### Community 41 - "useToast"
Cohesion: 0.14
Nodes (14): Implementation & Completion Report, ApplicationRow, ApplicationsDashboardPage(), AdminDokkaiPage(), DokkaiQ, DokkaiRow, EMPTY_DOC, AdminVocabExamPage() (+6 more)

### Community 42 - "JlptQuizHub.tsx"
Cohesion: 0.16
Nodes (15): 2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Root Cause, User Approval, dynamic, GET(), JlptLevelQuizPage() (+7 more)

### Community 44 - "exercises/vocab/route.ts"
Cohesion: 0.67
Nodes (3): dynamic, GET(), getVocabExamQuestions

### Community 45 - "next"
Cohesion: 0.13
Nodes (8): nextConfig, next, dynamic, POST(), dynamic, POST(), SOURCES, QuizSource

### Community 47 - "AdminAudioField"
Cohesion: 0.21
Nodes (10): 2026-11-29 — Proposed Plan & Approval: Upgrade `AdminAudioField` with ElevenLabs v3 Script Editor, Tag Chips, Speed Selector, & AI Prompt Copy, Implementation & Completion Report, Implementation Plan, User Request & Approval, AdminAudioField(), handleCopyAiPrompt(), handleElevenLabsGenerate(), insertTag() (+2 more)

### Community 48 - "2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation), Findings, Order of work, Proposed Plan (Awaiting User Approval), User Approval (Updated 17.9)

### Community 50 - "2026-11-29 — Proposed Plan: Dedicated Nested URLs for Every Exam & Quiz Page"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Dedicated Nested URLs for Every Exam & Quiz Page, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval

### Community 51 - "kanji-csv.ts"
Cohesion: 0.18
Nodes (16): RFC-4180, Implementation & Completion Report (18.2), buildReadingMatchCandidates(), escapeCsvCell(), KANJI_CSV_HEADERS, KanjiCsvPlanResult, KanjiCsvRecord, mergeExamples() (+8 more)

### Community 52 - "2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`), Findings (from `.next/dev/logs/next-development.log`), Proposed Plan (Awaiting User Approval), User Approval (Fix CSV Merge Commit Transaction Timeout)

### Community 53 - "prisma.ts"
Cohesion: 0.12
Nodes (14): @prisma/client, DELETE(), dynamic, PATCH(), QuestionInput, dynamic, POST(), QuestionInput (+6 more)

### Community 54 - "useToast"
Cohesion: 0.16
Nodes (13): LoginForm(), handleSubmit(), LoginPage(), RegisterPage(), GitHubIcon(), InfoPage(), InstagramIcon(), LinkedInIcon() (+5 more)

### Community 55 - "2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline"
Cohesion: 0.40
Nodes (5): 2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline, Findings, Implementation & Completion Report (18.3), Proposed Plan & Questions Asked, User Approval (18.3)

### Community 56 - "AdminLevelsPage"
Cohesion: 0.20
Nodes (3): AdminLevelsPage(), handlePullIntoCurrent(), handleSearchPull()

### Community 57 - "learn/page.tsx"
Cohesion: 0.50
Nodes (4): dynamic, LearnPage(), LEVEL_STYLES, getLevels

### Community 58 - "2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining)"
Cohesion: 0.40
Nodes (5): 2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining), Findings, Implementation & Completion Report (18.5), Proposed Plan (Awaiting User Approval), User Approval (18.5)

### Community 59 - "import/route.ts"
Cohesion: 0.29
Nodes (11): chunkArray(), dynamic, POST(), runInBatches(), dynamic, GET(), isStaff(), POST() (+3 more)

### Community 60 - "RadicalKanjiGrid.tsx"
Cohesion: 0.22
Nodes (13): dynamic, RadicalsPage(), RadicalDetailPage(), LEVEL_BADGE_COLORS, Props, RadicalKanjiGrid(), Props, RadicalsBrowser() (+5 more)

### Community 61 - "types.ts"
Cohesion: 0.22
Nodes (14): Props, FONT_SIZES, Props, DokkaiQueryOptions, DEFAULT_DOKKAI_LIMIT, DOKKAI_DONE_STORAGE_KEY, DOKKAI_KIND_LABELS, DOKKAI_LAST_LIST_SESSION_KEY (+6 more)

### Community 62 - "useJapaneseSpeech"
Cohesion: 0.24
Nodes (10): 2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Confirmation), User Approval, getSpeechSupportServerSnapshot(), getSpeechSupportSnapshot(), noopSubscribe() (+2 more)

### Community 63 - "KanjiCard"
Cohesion: 0.26
Nodes (10): 2026-11-27 — Dokkai Kanji Reference (New Tab) & Japanese Radicals Circle Browser (`/learn/radicals`), Implementation & Completion Report, Proposed Plan & User Approval, KanjiDetailPage(), RadicalKanjiDetailPage(), KanjiCard(), KanjiNavigation(), Props (+2 more)

### Community 64 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.5, eslint, eslint-config-next

### Community 65 - "2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket, Findings & Proposed Action, Implementation & Completion Report, User Approval

### Community 66 - "2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`), Implementation & Completion Report, Proposed Action (Awaiting User Confirmation), Target & Configuration Check, User Approval

### Community 67 - "DokkaiPassage"
Cohesion: 0.20
Nodes (18): 2026-11-28 — Proposed Plan: Admin Content CMS (Vocab, Mnemonic, Dokkai, Quiz) & Hybrid Audio (Manual Upload + Supabase Storage), 2026-11-29 — Proposed Plan 18.2: Dual EN + ID Meaning/Explanation Columns Across All Tables, Admin Forms & CSV Export/Import, 2026-12-05 — Analisis & Rencana Optimasi Query / Lazy Fetch (`/learn`, `/quiz/dokkai`, `/learn/radicals`), Findings, Findings (Audit Kode Saat Ini), Implementation & Completion Report, Implementation & Completion Report (17.10), Implementation & Completion Report (+10 more)

### Community 68 - "2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs"
Cohesion: 0.50
Nodes (4): 2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs, Findings, Implementation & Completion Report, Proposed Plan & User Approval

### Community 69 - "2026-12-05 — Analisis & Rencana Optimasi Query / Lazy Fetch (`/learn`, `/quiz/dokkai`, `/learn/radicals`)"
Cohesion: 0.24
Nodes (8): Implementation & Completion Report (18.6), dynamic, GET(), dynamic, GET(), getKanjiGridByCharacters(), getKanjiReferenceByChars(), getKanjiVocabExtras()

### Community 70 - "vercel.json"
Cohesion: 0.50
Nodes (3): git, deploymentEnabled, $schema

### Community 71 - "admin.ts"
Cohesion: 0.23
Nodes (8): dynamic, PATCH(), dynamic, POST(), DashboardPage(), dynamic, getAdminDashboardCounts, getPendingApplicationsCount

### Community 72 - "normalizeDokkaiLimit"
Cohesion: 0.18
Nodes (18): GET(), GET(), GET(), GET(), dynamic, GET(), DokkaiPage(), Props (+10 more)

### Community 73 - "computeMissingReadings"
Cohesion: 0.33
Nodes (10): 2026-12-14 — Proposed Plan 18.8: Rules Confirmation & Pilot Bilingual Kanji/Vocab Enrichment for N3 Sub-Level 16, Findings (N3 Sub-Level 16 — `subLevelId = 41`, `10` Kanji), Implementation & Completion Report (18.1 & AGENTS.md Rule 14), Implementation & Completion Report (18.8), Proposed Execution Plan, Questions for User Confirmation, Rules Confirmed from `src/lib/kanji-csv.ts` (`buildKanjiEnrichmentPrompt`, `isKanjiRecordIncomplete`, `computeMissingReadings`, `planKanjiCsvMerge`), User Approval (18.8) (+2 more)

### Community 74 - "2026-12-14 — Proposed Plan 18.9: Full Bilingual Enrichment for All Remaining N3 Sub-Levels (1–37, excluding completed 16)"
Cohesion: 0.25
Nodes (8): 2026-12-14 — Proposed Plan 18.9: Full Bilingual Enrichment for All Remaining N3 Sub-Levels (1–37, excluding completed 16), Findings (Live N3 Audit — `367` Kanji across `37` Sub-Levels), Implementation & Completion Report (18.9 — Batch 1: N3 Sub-Levels 1–12), Implementation & Completion Report (18.9 — Batch 2: N3 Sub-Levels 13–24, excluding 16), Questions for User Confirmation, User Approval (18.9 — Batch 1), User Approval (18.9 — Batch 2), User Approval (18.9 — Batch 3a: N3 Sub-Levels 25–30)

### Community 75 - "Implementation & Completion Report (18.7)"
Cohesion: 0.40
Nodes (5): 2026-12-14 — Proposed Plan 18.7: Bilingual Dokkai (`title_id` & `translation_id`), Unfinished-First / `createdAt DESC` Ordering, & Sublevel Quiz UI Fix, Findings (Extended), Implementation & Completion Report (18.7), User Approval (18.7), DokkaiListItem

### Community 76 - "AdminAudioField.tsx"
Cohesion: 0.25
Nodes (7): AudioStatus, DEFAULT_VOICE_OPTIONS, Props, SPEED_PRESETS, V3_TAGS, VoiceOption, VoicePreset

### Community 77 - "set-password/route.ts"
Cohesion: 0.29
Nodes (4): bcryptjs, dynamic, dynamic, POST()

### Community 78 - "KanaClient.tsx"
Cohesion: 0.48
Nodes (4): KanaPage(), KanaClient(), Props, KanaEntry

### Community 79 - "KanjiCard.tsx"
Cohesion: 0.38
Nodes (5): Props, kanjiSvgPath(), renderFuriganaText(), KanjiEntry, VocabExtrasPayload

### Community 80 - "audio/route.ts"
Cohesion: 0.40
Nodes (5): ALLOWED_AUDIO_MIME, dynamic, GET(), POST(), buildSafeAudioPath()

### Community 81 - "DokkaiReader"
Cohesion: 0.40
Nodes (4): DokkaiReader(), markDone(), selectAnswer(), extractUniqueKanji()

### Community 82 - "[subLevel]/page.tsx"
Cohesion: 0.53
Nodes (4): SubLevelPage(), KanjiMeaning(), Props, getSubLevelMeta

### Community 83 - "2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval

### Community 84 - "export/route.ts"
Cohesion: 0.50
Nodes (4): Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa"), dynamic, GET(), serializeKanjiCsv()

### Community 85 - "2026-11-29 — Backlog Feature Proposal 18.1: Kanji & Nested Vocab CSV Export + Safe Merge/Upsert Import"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Backlog Feature Proposal 18.1: Kanji & Nested Vocab CSV Export + Safe Merge/Upsert Import, Backlog 18.1 Clarifications (User Decisions Recorded), Context, Implementation & Completion Report (17.11)

### Community 86 - "2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits, Findings, Proposed Plan (Awaiting User Approval), User Approval (17.11)

### Community 87 - "2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers, Diagnostic Findings, Implementation & Completion Report, User Approval

### Community 88 - "2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`)"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`), Audit Findings, Proposed Plan (Awaiting User Approval), User Approval

### Community 89 - "2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment)"
Cohesion: 0.67
Nodes (3): 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment), Implementation & Completion Report, Proposed Plan & User Approval

### Community 90 - "2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls"
Cohesion: 0.67
Nodes (3): 2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls, Implementation Plan, User Request & Approval

### Community 91 - "2026-12-14 — Review & Cleanup: Remove Redundant Kanji Header Audio Button (`KanjiCard.tsx`)"
Cohesion: 0.67
Nodes (3): 2026-12-14 — Review & Cleanup: Remove Redundant Kanji Header Audio Button (`KanjiCard.tsx`), Findings & Review, Implementation & Verification

## Knowledge Gaps
- **26 isolated node(s):** `{ GET, POST }`, `RFC-4180`, `Progress Engine`, `User Model`, `KanjiPaham Brand Name` (+21 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 405 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `package.json`, `exercises.ts`, `JlptQuizSession.tsx`, `[subLevel]/quiz/page.tsx`, `react`, `dependencies`, `VocabExamSession.tsx`, `next`, `prisma.ts`, `next`, `kanji.ts`, `VocabExamPractice.tsx`, `JlptQuizHub.tsx`, `exercises/vocab/route.ts`, `prisma.ts`, `useToast`, `learn/page.tsx`, `import/route.ts`, `RadicalKanjiGrid.tsx`, `types.ts`, `KanjiCard`, `2026-12-05 — Analisis & Rencana Optimasi Query / Lazy Fetch (`/learn`, `/quiz/dokkai`, `/learn/radicals`)`, `admin.ts`, `normalizeDokkaiLimit`, `set-password/route.ts`, `audio/route.ts`, `[subLevel]/page.tsx`, `export/route.ts`?**
  _High betweenness centrality (0.184) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `requireStaff()` (e.g. with `Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa")` and `Findings`) actually correct?**
  _`requireStaff()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **What connects `{ GET, POST }`, `RFC-4180`, `Progress Engine` to the rest of the system?**
  _26 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1225296442687747 - nodes in this community are weakly interconnected._
- **Why does `Decision & Implementation Log` connect `Decision & Implementation Log` to `JlptQuizSession.tsx`, `KanjiCsvModal`, `audio-storage.ts`, `2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination`, `next`, `2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker`, `JlptQuizHub.tsx`, `AdminAudioField`, `2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)`, `2026-11-29 — Proposed Plan: Dedicated Nested URLs for Every Exam & Quiz Page`, `2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)`, `2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline`, `2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining)`, `useJapaneseSpeech`, `KanjiCard`, `2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket`, `2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)`, `DokkaiPassage`, `2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs`, `computeMissingReadings`, `2026-12-14 — Proposed Plan 18.9: Full Bilingual Enrichment for All Remaining N3 Sub-Levels (1–37, excluding completed 16)`, `Implementation & Completion Report (18.7)`, `2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001``, `2026-11-29 — Backlog Feature Proposal 18.1: Kanji & Nested Vocab CSV Export + Safe Merge/Upsert Import`, `2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits`, `2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers`, `2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`)`, `2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment)`, `2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls`, `2026-12-14 — Review & Cleanup: Remove Redundant Kanji Header Audio Button (`KanjiCard.tsx`)`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Should `questions/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14166666666666666 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `package.json`, `questions/page.tsx`, `JlptQuizSession.tsx`, `[subLevel]/quiz/page.tsx`, `dependencies`, `VocabExamSession.tsx`, `kanji/page.tsx`, `prisma.ts`, `next`, `VocabExamPractice.tsx`, `useToast`, `JlptQuizHub.tsx`, `useToast`, `learn/page.tsx`, `RadicalKanjiGrid.tsx`, `types.ts`, `KanjiCard`, `admin.ts`, `AdminAudioField.tsx`, `KanjiCard.tsx`, `[subLevel]/page.tsx`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._