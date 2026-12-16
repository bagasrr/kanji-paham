# Graph Report - web belajar kanji  (2026-12-16)

## Corpus Check
- 171 files · ~1,373,835 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 6, .ndjson 2, .example 1)

## Summary
- 1097 nodes · 2281 edges · 75 communities (55 shown, 20 thin omitted)
- Extraction: 91% EXTRACTED · 9% INFERRED · 0% AMBIGUOUS · INFERRED: 203 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `99f20fc2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- kanji.ts
- KanjiCsvModal.tsx
- quiz-history.ts
- QuizPage
- login/page.tsx
- Project Task Tracker (Phases 1-16)
- compilerOptions
- db
- KanjiCard Component
- scripts
- dependencies
- Skeletons.tsx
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
- seed-kanji.ts
- Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa")
- useLanguage
- seed-db.ts
- 2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls
- prisma
- next-auth
- steps
- useToast
- lucide-react
- attempts/route.ts
- AdminAudioField
- react
- JlptQuizSession
- computeMissingReadings
- AdminKanjiVocabTab
- prisma.ts
- useToast
- 2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline
- AdminLevelsPage
- admin/kanji/route.ts
- 2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining)
- VocabExamQuestion
- eslint.config.mjs
- 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)
- 2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs
- vercel.json
- admin.ts
- exercises.ts
- 2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)
- kanji-csv.ts
- 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`

## God Nodes (most connected - your core abstractions)
1. `next` - 75 edges
2. `requireStaff()` - 55 edges
3. `Decision & Implementation Log` - 42 edges
4. `lucide-react` - 42 edges
5. `auth` - 41 edges
6. `react` - 38 edges
7. `prisma` - 33 edges
8. `useLanguage()` - 31 edges
9. `useToast()` - 25 edges
10. `normalizeDokkaiLimit()` - 22 edges

## Surprising Connections (you probably didn't know these)
- `Implementation & Completion Report` --references--> `MondaiInstruction()`  [INFERRED]
  log.md → src/components/MondaiInstruction.tsx
- `Implementation & Completion Report` --references--> `queryDokkaiPassages()`  [INFERRED]
  log.md → src/lib/exercises.ts
- `Root Cause` --references--> `GlobalQuizPage()`  [INFERRED]
  log.md → src/app/quiz/page.tsx
- `Target & Configuration Check` --references--> `DokkaiPassage`  [INFERRED]
  log.md → src/lib/types.ts
- `Proposed Action (Awaiting User Confirmation)` --references--> `uploadAudioToSupabase()`  [INFERRED]
  log.md → src/lib/audio-storage.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **KanjiPaham Core Learning & Assessment Loop** — readme_kana_module, readme_kanji_curriculum, readme_kanjicard, readme_quiz_system, readme_weak_kanji_tracker [EXTRACTED 1.00]
- **KanjiPaham Authentication & Security Architecture** — docs_security_password_policy, docs_security_auth_flow, docs_security_api_protection, docs_task_oauth_password_gate, readme_multi_role_auth [INFERRED 0.95]
- **KanjiPaham Data & Localization Pipeline** — docs_architecture_kanji_data_source, docs_architecture_kanjivg_hex_convention, docs_task_jaisho_localization, docs_task_hybrid_kanji_fetching, readme_model_kanji [INFERRED 0.95]

## Communities (75 total, 20 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, prisma@^5.22.0, tailwindcss@^4, @tailwindcss/postcss@^4, tsx@^4.23.13, @types/bcryptjs@^2.4.6, @types/node@^20, @types/react@^19 (+14 more)

### Community 1 - "kanji.ts"
Cohesion: 0.05
Nodes (64): 2026-11-27 — Dokkai Kanji Reference (New Tab) & Japanese Radicals Circle Browser (`/learn/radicals`), 2026-12-05 — Analisis & Rencana Optimasi Query / Lazy Fetch (`/learn`, `/quiz/dokkai`, `/learn/radicals`), Findings (Audit Kode Saat Ini), Implementation & Completion Report, Implementation & Completion Report (18.6), Proposed Plan (Awaiting User Approval), Proposed Plan & User Approval, User Approval (18.6) (+56 more)

### Community 2 - "KanjiCsvModal.tsx"
Cohesion: 0.16
Nodes (18): 2026-11-30 — Task 18.4: Sub-Level Range Export (`subLevelFrom`–`subLevelTo`), Fix Dev Server 404, & Verification, 2026-12-16 — Task 19.2: Async Kanji CSV Import & Status Banner Above Table Head, Findings & Continuation Context, Implementation & Completion Report (18.1 & AGENTS.md Rule 14), Implementation & Completion Report (18.4), AsyncCsvImportPayload, buildExportQuery(), ImportApiResponse (+10 more)

### Community 3 - "quiz-history.ts"
Cohesion: 0.16
Nodes (15): Implementation & Completion Report (17.7, 17.8, 17.9), AnswerState, JLPTQuestion, goNext(), Props, FilterMode, Props, QuizRecap() (+7 more)

### Community 4 - "QuizPage"
Cohesion: 0.13
Nodes (23): Implementation & Completion Report, dynamic, GET(), AnswerState, Mode, QuizHeader(), QuizPage(), goMCQNext() (+15 more)

### Community 5 - "login/page.tsx"
Cohesion: 0.53
Nodes (4): LoginForm(), handleSubmit(), LoginPage(), claimGuestAttempts()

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

### Community 12 - "Skeletons.tsx"
Cohesion: 0.09
Nodes (27): 2026-12-16 — Proposed Plan 19.1: Align Page Skeletons (`loading.tsx` & Client Loading States) With Rendered UI, Audit Findings, Follow-up Fix (19.1b — Admin Portal Entry & Sub-Route Skeleton Alignment), Implementation & Completion Report (19.1), Proposed Implementation Plan, Question for User Confirmation, User Approval (19.1), AdminApplicationsLoading() (+19 more)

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
Cohesion: 0.12
Nodes (22): Props, VALID_MODES, VocabExamModePage(), DokkaiReader(), markDone(), selectAnswer(), extractUniqueKanji(), FONT_SIZES (+14 more)

### Community 26 - "Decision & Implementation Log"
Cohesion: 0.07
Nodes (29): 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`), 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment), 2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`), 2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`, 2026-11-27 — Ponytail Audit Cleanup, 2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic`, 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket, 2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits (+21 more)

### Community 27 - "next"
Cohesion: 0.10
Nodes (24): DELETE(), dynamic, PATCH(), POST(), VocabPayload, dynamic, GET(), POST() (+16 more)

### Community 29 - "audio-storage.ts"
Cohesion: 0.18
Nodes (20): 2026-11-28 — ElevenLabs CLI Onboarding & Official SDK Integration (`@elevenlabs/elevenlabs-js`), Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), ALLOWED_AUDIO_MIME, dynamic, GET(), POST() (+12 more)

### Community 30 - "2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Root-Cause Analysis, User Approval

### Community 31 - "kanji/page.tsx"
Cohesion: 0.10
Nodes (14): AdminKanjiPage(), handleSave(), AdminKanjiRow, EMPTY_FORM, KanjiFormState, LevelOption, SoundHookItem, splitCsv() (+6 more)

### Community 32 - "prisma.ts"
Cohesion: 0.10
Nodes (23): dynamic, PATCH(), dynamic, POST(), dynamic, POST(), dynamic, POST() (+15 more)

### Community 33 - "seed-kanji.ts"
Cohesion: 0.10
Nodes (26): args, convertToKatakana(), fetchJson(), filterByJlpt(), JaishoKanjiLine, JaishoVocabLine, levelArg, loadJaishoDictionaries() (+18 more)

### Community 34 - "Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa")"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Backlog Feature Proposal 18.1: Kanji & Nested Vocab CSV Export + Safe Merge/Upsert Import, Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa"), Backlog 18.1 Clarifications (User Decisions Recorded), Context, Implementation & Completion Report (17.11)

### Community 35 - "useLanguage"
Cohesion: 0.08
Nodes (29): 2026-11-28 — Login UX, Pointer Cursors, Standalone Burgundy Admin Portal, `/dashboard/kanji` CRUD, and Global `BIZ UDPGothic` Japanese Font, 2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers, 2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation, Diagnostic Findings, Implementation & Completion Report, Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval) (+21 more)

### Community 36 - "seed-db.ts"
Cohesion: 0.08
Nodes (32): DATA_DIR, downloadSvg(), KanjiEntry, loadEntries(), main(), sleep(), SVG_DIR, main() (+24 more)

### Community 37 - "2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls"
Cohesion: 0.67
Nodes (3): 2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls, Implementation Plan, User Request & Approval

### Community 38 - "prisma"
Cohesion: 0.22
Nodes (6): bcryptjs, dynamic, dynamic, dynamic, POST(), prisma

### Community 39 - "next-auth"
Cohesion: 0.40
Nodes (4): next-auth@^5.0.0-beta.32, next-auth, next-auth, Session

### Community 40 - "steps"
Cohesion: 0.08
Nodes (25): concurrency, cancel-in-progress, group, name, runs-on, steps, VERCEL_ORG_ID, VERCEL_PROJECT_ID (+17 more)

### Community 41 - "useToast"
Cohesion: 0.11
Nodes (18): Implementation & Completion Report, ApplicationRow, ApplicationsDashboardPage(), AdminDokkaiPage(), DokkaiQ, DokkaiRow, EMPTY_DOC, QuestionBankRow (+10 more)

### Community 42 - "lucide-react"
Cohesion: 0.19
Nodes (11): lucide-react, GlobalQuizPage(), Props, JlptQuizHub(), Props, Language, LanguageContext, LanguageContextType (+3 more)

### Community 45 - "attempts/route.ts"
Cohesion: 0.29
Nodes (4): dynamic, POST(), SOURCES, QuizSource

### Community 47 - "AdminAudioField"
Cohesion: 0.11
Nodes (19): 2026-11-29 — Proposed Plan & Approval: Upgrade `AdminAudioField` with ElevenLabs v3 Script Editor, Tag Chips, Speed Selector, & AI Prompt Copy, Implementation & Completion Report, Implementation Plan, User Request & Approval, AdminAudioField(), handleCopyAiPrompt(), handleElevenLabsGenerate(), insertTag() (+11 more)

### Community 48 - "react"
Cohesion: 0.16
Nodes (8): react, AuthErrorContent(), AuthErrorPage(), SetPasswordPage(), ApplySenseiPage(), kanjiSvgPath(), renderFuriganaText(), VocabExtrasPayload

### Community 50 - "JlptQuizSession"
Cohesion: 0.13
Nodes (15): 2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation), 2026-11-29 — Proposed Plan: Dedicated Nested URLs for Every Exam & Quiz Page, Findings, Findings, Implementation & Completion Report, Order of work, Proposed Plan (Awaiting User Approval), Proposed Plan (Awaiting User Approval) (+7 more)

### Community 51 - "computeMissingReadings"
Cohesion: 0.14
Nodes (20): 2026-12-14 — Proposed Plan 18.8: Rules Confirmation & Pilot Bilingual Kanji/Vocab Enrichment for N3 Sub-Level 16, 2026-12-14 — Proposed Plan 18.9: Full Bilingual Enrichment for All Remaining N3 Sub-Levels (1–37, excluding completed 16), Findings (Live N3 Audit — `367` Kanji across `37` Sub-Levels), Findings (N3 Sub-Level 16 — `subLevelId = 41`, `10` Kanji), Implementation & Completion Report (18.8), Implementation & Completion Report (18.9 — Batch 1: N3 Sub-Levels 1–12), Implementation & Completion Report (18.9 — Batch 2: N3 Sub-Levels 13–24, excluding 16), Implementation & Completion Report (18.9 — Batch 3a: N3 Sub-Levels 25–30) (+12 more)

### Community 52 - "AdminKanjiVocabTab"
Cohesion: 0.16
Nodes (8): 2026-11-29 — Proposed Plan: Dual ElevenLabs Voice Presets (`Cewek` & `Cowok`) + Selector UI, Findings, Implementation & Completion Report, User Approval, AdminBankItemsModal(), AdminKanjiVocabTab(), saveDraft(), splitCsv()

### Community 53 - "prisma.ts"
Cohesion: 0.15
Nodes (11): @prisma/client, DELETE(), dynamic, PATCH(), QuestionInput, dynamic, POST(), QuestionInput (+3 more)

### Community 54 - "useToast"
Cohesion: 0.16
Nodes (13): RegisterPage(), KanjiSummaryItem, LevelRow, SubLevelRow, GitHubIcon(), InfoPage(), InstagramIcon(), LinkedInIcon() (+5 more)

### Community 55 - "2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline"
Cohesion: 0.40
Nodes (5): 2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline, Findings, Implementation & Completion Report (18.3), Proposed Plan & Questions Asked, User Approval (18.3)

### Community 56 - "AdminLevelsPage"
Cohesion: 0.20
Nodes (3): AdminLevelsPage(), handlePullIntoCurrent(), handleSearchPull()

### Community 59 - "admin/kanji/route.ts"
Cohesion: 0.19
Nodes (15): DELETE(), dynamic, GET(), PATCH(), chunkArray(), dynamic, POST(), runInBatches() (+7 more)

### Community 60 - "2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining)"
Cohesion: 0.40
Nodes (5): 2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining), Findings, Implementation & Completion Report (18.5), Proposed Plan (Awaiting User Approval), User Approval (18.5)

### Community 62 - "VocabExamQuestion"
Cohesion: 0.13
Nodes (23): 2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets, 2026-11-28 — Proposed Plan: Admin Content CMS (Vocab, Mnemonic, Dokkai, Quiz) & Hybrid Audio (Manual Upload + Supabase Storage), 2026-11-29 — Proposed Plan 18.2: Dual EN + ID Meaning/Explanation Columns Across All Tables, Admin Forms & CSV Export/Import, 2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`), 2026-11-29 — Task 17.10: Enable Row Level Security (RLS) on All Remaining Public Tables, Audit Findings, Findings, Findings & Approval (+15 more)

### Community 64 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.5, eslint, eslint-config-next

### Community 66 - "2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)"
Cohesion: 0.21
Nodes (8): 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`), 2026-12-14 — Proposed Plan 18.7: Bilingual Dokkai (`title_id` & `translation_id`), Unfinished-First / `createdAt DESC` Ordering, & Sublevel Quiz UI Fix, Findings (Extended), Implementation & Completion Report, Proposed Action (Awaiting User Confirmation), Target & Configuration Check, User Approval (18.7), User Approval

### Community 68 - "2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs"
Cohesion: 0.50
Nodes (4): 2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs, Findings, Implementation & Completion Report, Proposed Plan & User Approval

### Community 70 - "vercel.json"
Cohesion: 0.50
Nodes (3): git, deploymentEnabled, $schema

### Community 71 - "admin.ts"
Cohesion: 0.14
Nodes (12): nextConfig, next, dynamic, PATCH(), dynamic, POST(), dynamic, POST() (+4 more)

### Community 72 - "exercises.ts"
Cohesion: 0.06
Nodes (62): 2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker, 2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props, Extended Plan 17.8 (Awaiting User Approval), Findings, Findings, Implementation & Completion Report (18.7), Implementation & Completion Report, Proposed Plan (Awaiting User Approval) (+54 more)

### Community 77 - "2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`), Findings (from `.next/dev/logs/next-development.log`), Implementation & Completion Report (Fix CSV Merge Commit Transaction Timeout), Proposed Plan (Awaiting User Approval), User Approval (Fix CSV Merge Commit Transaction Timeout)

### Community 78 - "kanji-csv.ts"
Cohesion: 0.19
Nodes (16): RFC-4180, Implementation & Completion Report (18.2), GET(), buildReadingMatchCandidates(), escapeCsvCell(), KANJI_CSV_HEADERS, KanjiCsvPlanResult, mergeExamples() (+8 more)

### Community 83 - "2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval

## Knowledge Gaps
- **26 isolated node(s):** `{ GET, POST }`, `RFC-4180`, `Progress Engine`, `User Model`, `KanjiPaham Brand Name` (+21 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 423 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `admin.ts` to `package.json`, `kanji.ts`, `quiz-history.ts`, `QuizPage`, `login/page.tsx`, `dependencies`, `Skeletons.tsx`, `VocabExamSession.tsx`, `next`, `audio-storage.ts`, `prisma.ts`, `useLanguage`, `prisma`, `lucide-react`, `attempts/route.ts`, `react`, `JlptQuizSession`, `prisma.ts`, `useToast`, `admin/kanji/route.ts`, `exercises.ts`?**
  _High betweenness centrality (0.146) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `requireStaff()` (e.g. with `Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa")` and `Findings`) actually correct?**
  _`requireStaff()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **What connects `{ GET, POST }`, `RFC-4180`, `Progress Engine` to the rest of the system?**
  _26 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1225296442687747 - nodes in this community are weakly interconnected._
- **Why does `Decision & Implementation Log` connect `Decision & Implementation Log` to `kanji.ts`, `KanjiCsvModal.tsx`, `Skeletons.tsx`, `audio-storage.ts`, `2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination`, `Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa")`, `useLanguage`, `2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls`, `AdminAudioField`, `JlptQuizSession`, `computeMissingReadings`, `AdminKanjiVocabTab`, `2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline`, `2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining)`, `VocabExamQuestion`, `2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)`, `2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs`, `exercises.ts`, `2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)`, `2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001``?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **Should `kanji.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.051490514905149054 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `package.json`, `prisma.ts`, `kanji.ts`, `useLanguage`, `QuizPage`, `login/page.tsx`, `quiz-history.ts`, `admin.ts`, `exercises.ts`, `useToast`, `KanjiCsvModal.tsx`, `dependencies`, `AdminAudioField`, `react`, `useToast`, `VocabExamSession.tsx`, `kanji/page.tsx`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._