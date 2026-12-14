# Graph Report - web belajar kanji  (2026-12-14)

## Corpus Check
- 151 files · ~1,025,118 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 6, .ndjson 2, .example 1)

## Summary
- 1024 nodes · 2136 edges · 73 communities (59 shown, 14 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 178 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6aba1878`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- useJapaneseSpeech
- RadicalKanjiGrid.tsx
- types.ts
- [subLevel]/quiz/page.tsx
- react
- Project Task Tracker (Phases 1-16)
- compilerOptions
- db
- KanjiCard Component
- scripts
- dependencies
- kanji-csv.ts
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
- requireStaff
- ATTRIBUTION.md
- audio-storage.ts
- 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination
- kanji/page.tsx
- auth
- next
- next
- kanji.ts
- seed-db.ts
- KanjiCard.tsx
- Implementation & Completion Report (18.6)
- next-auth
- steps
- useToast
- JlptQuizHub.tsx
- exercises/vocab/route.ts
- attempts/route.ts
- AdminAudioField
- 2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)
- JlptQuizSession.tsx
- JlptQuizSession.tsx
- 2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)
- prisma.ts
- useToast
- 2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline
- AdminLevelsPage
- useLanguage
- 2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining)
- import/route.ts
- 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket
- register/route.ts
- 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment)
- 2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls
- eslint.config.mjs
- DokkaiReader
- 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)
- DokkaiPassage
- 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`
- learn/page.tsx
- vercel.json
- questions/page.tsx
- 2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`)

## God Nodes (most connected - your core abstractions)
1. `next` - 75 edges
2. `requireStaff()` - 55 edges
3. `lucide-react` - 42 edges
4. `auth` - 41 edges
5. `Decision & Implementation Log` - 38 edges
6. `react` - 37 edges
7. `prisma` - 33 edges
8. `useLanguage()` - 31 edges
9. `useToast()` - 25 edges
10. `normalizeDokkaiPage()` - 22 edges

## Surprising Connections (you probably didn't know these)
- `Implementation & Completion Report` --references--> `queryDokkaiPassages()`  [INFERRED]
  log.md → src/lib/exercises.ts
- `Implementation & Completion Report` --references--> `MondaiInstruction()`  [INFERRED]
  log.md → src/components/MondaiInstruction.tsx
- `Proposed Action (Awaiting User Confirmation)` --references--> `uploadAudioToSupabase()`  [INFERRED]
  log.md → src/lib/audio-storage.ts
- `Implementation & Completion Report` --references--> `generateElevenLabsAudio()`  [INFERRED]
  log.md → src/lib/audio-storage.ts
- `Proposed Plan (Awaiting User Approval)` --references--> `generateElevenLabsAudio()`  [INFERRED]
  log.md → src/lib/audio-storage.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **KanjiPaham Core Learning & Assessment Loop** — readme_kana_module, readme_kanji_curriculum, readme_kanjicard, readme_quiz_system, readme_weak_kanji_tracker [EXTRACTED 1.00]
- **KanjiPaham Authentication & Security Architecture** — docs_security_password_policy, docs_security_auth_flow, docs_security_api_protection, docs_task_oauth_password_gate, readme_multi_role_auth [INFERRED 0.95]
- **KanjiPaham Data & Localization Pipeline** — docs_architecture_kanji_data_source, docs_architecture_kanjivg_hex_convention, docs_task_jaisho_localization, docs_task_hybrid_kanji_fetching, readme_model_kanji [INFERRED 0.95]

## Communities (73 total, 14 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, prisma@^5.22.0, tailwindcss@^4, @tailwindcss/postcss@^4, tsx@^4.23.13, @types/bcryptjs@^2.4.6, @types/node@^20, @types/react@^19 (+14 more)

### Community 1 - "useJapaneseSpeech"
Cohesion: 0.53
Nodes (5): getSpeechSupportServerSnapshot(), getSpeechSupportSnapshot(), noopSubscribe(), useJapaneseSpeech(), UseJapaneseSpeechReturn

### Community 2 - "RadicalKanjiGrid.tsx"
Cohesion: 0.22
Nodes (13): dynamic, RadicalsPage(), RadicalDetailPage(), LEVEL_BADGE_COLORS, Props, RadicalKanjiGrid(), Props, RadicalsBrowser() (+5 more)

### Community 3 - "types.ts"
Cohesion: 0.06
Nodes (62): 2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker, 2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props, Extended Plan 17.8 (Awaiting User Approval), Findings, Findings, Implementation & Completion Report (18.7), Implementation & Completion Report, Proposed Plan (Awaiting User Approval) (+54 more)

### Community 4 - "[subLevel]/quiz/page.tsx"
Cohesion: 0.17
Nodes (17): AnswerState, Mode, QuizHeader(), QuizPage(), goMCQNext(), nextCard(), persistSubLevelAttempt(), startFlashcard() (+9 more)

### Community 5 - "react"
Cohesion: 0.22
Nodes (5): react, AuthErrorContent(), AuthErrorPage(), SetPasswordPage(), ApplySenseiPage()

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

### Community 12 - "kanji-csv.ts"
Cohesion: 0.05
Nodes (64): RFC-4180, 2026-11-29 — Backlog Feature Proposal 18.1: Kanji & Nested Vocab CSV Export + Safe Merge/Upsert Import, 2026-11-30 — Task 18.4: Sub-Level Range Export (`subLevelFrom`–`subLevelTo`), Fix Dev Server 404, & Verification, Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa"), Backlog 18.1 Clarifications (User Decisions Recorded), Context, Findings & Continuation Context, Implementation & Completion Report (17.11) (+56 more)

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
Cohesion: 0.19
Nodes (13): Props, VALID_MODES, VocabExamModePage(), QuizRecap(), Props, AnswerState, isUsageDetail(), Props (+5 more)

### Community 26 - "Decision & Implementation Log"
Cohesion: 0.07
Nodes (27): 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`), 2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`, 2026-11-27 — Ponytail Audit Cleanup, 2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic`, 2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits, 2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs, 2026-12-14 — Proposed Plan 18.7: Bilingual Dokkai (`title_id` & `translation_id`), Unfinished-First / `createdAt DESC` Ordering, & Sublevel Quiz UI Fix, 2026-12-14 — Review & Cleanup: Remove Redundant Kanji Header Audio Button (`KanjiCard.tsx`) (+19 more)

### Community 27 - "requireStaff"
Cohesion: 0.10
Nodes (24): DELETE(), dynamic, PATCH(), POST(), VocabPayload, dynamic, GET(), POST() (+16 more)

### Community 29 - "audio-storage.ts"
Cohesion: 0.16
Nodes (22): 2026-11-28 — ElevenLabs CLI Onboarding & Official SDK Integration (`@elevenlabs/elevenlabs-js`), 2026-11-29 — Proposed Plan: Dual ElevenLabs Voice Presets (`Cewek` & `Cowok`) + Selector UI, Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval, ALLOWED_AUDIO_MIME, dynamic (+14 more)

### Community 30 - "2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Root-Cause Analysis, User Approval

### Community 31 - "kanji/page.tsx"
Cohesion: 0.09
Nodes (17): AdminKanjiPage(), handleSave(), AdminKanjiRow, EMPTY_FORM, KanjiFormState, LevelOption, SoundHookItem, splitCsv() (+9 more)

### Community 32 - "auth"
Cohesion: 0.12
Nodes (22): dynamic, POST(), dynamic, POST(), dynamic, POST(), dynamic, POST() (+14 more)

### Community 33 - "next"
Cohesion: 0.07
Nodes (38): 2026-11-28 — Login UX, Pointer Cursors, Standalone Burgundy Admin Portal, `/dashboard/kanji` CRUD, and Global `BIZ UDPGothic` Japanese Font, 2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers, Diagnostic Findings, Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Proposed Plan & User Request, User Approval (+30 more)

### Community 34 - "next"
Cohesion: 0.14
Nodes (12): nextConfig, next, dynamic, PATCH(), dynamic, POST(), dynamic, POST() (+4 more)

### Community 35 - "kanji.ts"
Cohesion: 0.15
Nodes (21): dynamic, GET(), getSubLevelTitle(), N5_CATEGORIES, DEFAULT_LEVELS, getKanjiByLevel, getKanjiBySubLevel, getKanjiGridBySubLevel (+13 more)

### Community 36 - "seed-db.ts"
Cohesion: 0.08
Nodes (31): DATA_DIR, downloadSvg(), KanjiEntry, loadEntries(), main(), sleep(), SVG_DIR, main() (+23 more)

### Community 37 - "KanjiCard.tsx"
Cohesion: 0.15
Nodes (18): 2026-11-27 — Dokkai Kanji Reference (New Tab) & Japanese Radicals Circle Browser (`/learn/radicals`), 2026-12-05 — Analisis & Rencana Optimasi Query / Lazy Fetch (`/learn`, `/quiz/dokkai`, `/learn/radicals`), Findings (Audit Kode Saat Ini), Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Proposed Plan & User Approval, User Approval (18.6), User Feedback & Clarification Round (+10 more)

### Community 38 - "Implementation & Completion Report (18.6)"
Cohesion: 0.24
Nodes (8): Implementation & Completion Report (18.6), dynamic, GET(), dynamic, GET(), getKanjiGridByCharacters(), getKanjiReferenceByChars(), getKanjiVocabExtras()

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
Cohesion: 0.15
Nodes (15): 2026-11-29 — Proposed Plan: Dedicated Nested URLs for Every Exam & Quiz Page, 2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation, Findings, Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Proposed Plan (Awaiting User Approval), Root Cause (+7 more)

### Community 44 - "exercises/vocab/route.ts"
Cohesion: 0.31
Nodes (7): Implementation & Completion Report, dynamic, GET(), dynamic, GET(), getVocabExamQuestions, shuffle()

### Community 45 - "attempts/route.ts"
Cohesion: 0.29
Nodes (4): dynamic, POST(), SOURCES, QuizSource

### Community 47 - "AdminAudioField"
Cohesion: 0.12
Nodes (17): 2026-11-29 — Proposed Plan & Approval: Upgrade `AdminAudioField` with ElevenLabs v3 Script Editor, Tag Chips, Speed Selector, & AI Prompt Copy, Implementation & Completion Report, Implementation Plan, User Request & Approval, AdminAudioField(), handleCopyAiPrompt(), handleElevenLabsGenerate(), insertTag() (+9 more)

### Community 48 - "2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)"
Cohesion: 0.33
Nodes (6): 2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation), Findings, Implementation & Completion Report (17.7, 17.8, 17.9), Order of work, Proposed Plan (Awaiting User Approval), User Approval (Updated 17.9)

### Community 50 - "JlptQuizSession.tsx"
Cohesion: 0.19
Nodes (10): JlptLevelQuizPage(), Props, AnswerState, JLPTQuestion, JlptQuizSession(), Props, renderUnderlinedPrompt(), MondaiInstruction() (+2 more)

### Community 51 - "JlptQuizSession.tsx"
Cohesion: 0.32
Nodes (6): FilterMode, Props, getOrCreateGuestId(), GUEST_ID_STORAGE_KEY, QuizAnswerRecord, QuizAttemptPayload

### Community 52 - "2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`), Findings (from `.next/dev/logs/next-development.log`), Proposed Plan (Awaiting User Approval), User Approval (Fix CSV Merge Commit Transaction Timeout)

### Community 53 - "prisma.ts"
Cohesion: 0.15
Nodes (11): @prisma/client, DELETE(), dynamic, PATCH(), QuestionInput, dynamic, POST(), QuestionInput (+3 more)

### Community 54 - "useToast"
Cohesion: 0.16
Nodes (13): lucide-react, RegisterPage(), KanjiSummaryItem, LevelRow, SubLevelRow, ImportApiResponse, Props, Toast (+5 more)

### Community 55 - "2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline"
Cohesion: 0.40
Nodes (5): 2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline, Findings, Implementation & Completion Report (18.3), Proposed Plan & Questions Asked, User Approval (18.3)

### Community 56 - "AdminLevelsPage"
Cohesion: 0.20
Nodes (3): AdminLevelsPage(), handlePullIntoCurrent(), handleSearchPull()

### Community 57 - "useLanguage"
Cohesion: 0.53
Nodes (4): SubLevelPage(), KanjiMeaning(), Props, getSubLevelMeta

### Community 58 - "2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining)"
Cohesion: 0.40
Nodes (5): 2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining), Findings, Implementation & Completion Report (18.5), Proposed Plan (Awaiting User Approval), User Approval (18.5)

### Community 59 - "import/route.ts"
Cohesion: 0.19
Nodes (15): DELETE(), dynamic, GET(), PATCH(), chunkArray(), dynamic, POST(), runInBatches() (+7 more)

### Community 60 - "2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket, Findings & Proposed Action, Implementation & Completion Report, User Approval

### Community 62 - "2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment)"
Cohesion: 0.67
Nodes (3): 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment), Implementation & Completion Report, Proposed Plan & User Approval

### Community 63 - "2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls"
Cohesion: 0.67
Nodes (3): 2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls, Implementation Plan, User Request & Approval

### Community 64 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.5, eslint, eslint-config-next

### Community 65 - "DokkaiReader"
Cohesion: 0.17
Nodes (12): DokkaiDetailPage(), Props, DokkaiReader(), markDone(), selectAnswer(), extractUniqueKanji(), FONT_SIZES, Props (+4 more)

### Community 66 - "2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`), Implementation & Completion Report, Proposed Action (Awaiting User Confirmation), User Approval

### Community 67 - "DokkaiPassage"
Cohesion: 0.13
Nodes (23): 2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets, 2026-11-28 — Proposed Plan: Admin Content CMS (Vocab, Mnemonic, Dokkai, Quiz) & Hybrid Audio (Manual Upload + Supabase Storage), 2026-11-29 — Proposed Plan 18.2: Dual EN + ID Meaning/Explanation Columns Across All Tables, Admin Forms & CSV Export/Import, 2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`), 2026-11-29 — Task 17.10: Enable Row Level Security (RLS) on All Remaining Public Tables, Audit Findings, Findings, Findings & Approval (+15 more)

### Community 68 - "2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval

### Community 69 - "learn/page.tsx"
Cohesion: 0.50
Nodes (4): dynamic, LearnPage(), LEVEL_STYLES, getLevels

### Community 70 - "vercel.json"
Cohesion: 0.50
Nodes (3): git, deploymentEnabled, $schema

### Community 72 - "questions/page.tsx"
Cohesion: 0.14
Nodes (7): Findings, QuestionBankRow, QuestionPreview, QuestionsDashboard(), AdminBankItemsModal(), CustomQuestionItem, Props

### Community 73 - "2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`)"
Cohesion: 0.67
Nodes (3): 2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`), Implementation & Completion Report, Proposed Plan & User Request

## Knowledge Gaps
- **26 isolated node(s):** `RFC-4180`, `{ GET, POST }`, `Progress Engine`, `User Model`, `KanjiPaham Brand Name` (+21 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 398 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `package.json`, `RadicalKanjiGrid.tsx`, `types.ts`, `[subLevel]/quiz/page.tsx`, `react`, `dependencies`, `kanji-csv.ts`, `VocabExamSession.tsx`, `requireStaff`, `audio-storage.ts`, `auth`, `next`, `kanji.ts`, `KanjiCard.tsx`, `Implementation & Completion Report (18.6)`, `JlptQuizHub.tsx`, `exercises/vocab/route.ts`, `attempts/route.ts`, `JlptQuizSession.tsx`, `prisma.ts`, `useToast`, `useLanguage`, `import/route.ts`, `register/route.ts`, `DokkaiReader`, `learn/page.tsx`?**
  _High betweenness centrality (0.173) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `requireStaff()` (e.g. with `Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa")` and `Findings`) actually correct?**
  _`requireStaff()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-4180`, `{ GET, POST }`, `Progress Engine` to the rest of the system?**
  _26 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1225296442687747 - nodes in this community are weakly interconnected._
- **Why does `Decision & Implementation Log` connect `Decision & Implementation Log` to `types.ts`, `kanji-csv.ts`, `audio-storage.ts`, `2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination`, `next`, `KanjiCard.tsx`, `JlptQuizHub.tsx`, `AdminAudioField`, `2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)`, `2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)`, `2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline`, `2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining)`, `2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket`, `2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment)`, `2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls`, `2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)`, `DokkaiPassage`, `2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001``, `2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`)`?**
  _High betweenness centrality (0.135) - this node is a cross-community bridge._
- **Should `types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05582603050957481 - nodes in this community are weakly interconnected._
- **Why does `requireStaff()` connect `requireStaff` to `auth`, `next`, `types.ts`, `questions/page.tsx`, `kanji-csv.ts`, `prisma.ts`, `import/route.ts`, `audio-storage.ts`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._