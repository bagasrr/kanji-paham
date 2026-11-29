# Graph Report - web belajar kanji  (2026-11-29)

## Corpus Check
- 141 files · ~1,004,397 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 6, .ndjson 2, .example 1)

## Summary
- 900 nodes · 1913 edges · 64 communities (51 shown, 13 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 151 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b8981ad2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- VocabExamSession
- AdminKanjiVocabTab.tsx
- normalizeDokkaiLimit
- [subLevel]/quiz/page.tsx
- lucide-react
- Project Task Tracker (Phases 1-16)
- compilerOptions
- db
- KanjiCard Component
- scripts
- dependencies
- set-password/route.ts
- POST /api/auth/register
- KanjiPaham App Icon (src/app/icon.png)
- Next.js Agent Rules
- POST /api/user/quiz-result
- Mobile-First & Strict TypeScript Standards
- postcss.config.mjs
- GET /api/quiz/jlpt
- { GET, POST }
- JlptQuizSession
- Decision & Implementation Log
- requireStaff
- ATTRIBUTION.md
- audio-storage.ts
- 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination
- questions/page.tsx
- auth
- next
- AdminAudioField
- attempts/route.ts
- seed-db.ts
- kanji.ts
- JlptQuizSession.tsx
- next-auth
- saveQuizAttempt
- useToast
- useJapaneseSpeech
- login/page.tsx
- kanji-csv.ts
- admin.ts
- 2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`)
- 2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props
- 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`
- 2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)
- 2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers
- useToast
- types.ts
- 2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)
- 2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets
- 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket
- 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)
- 2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits
- 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment)
- 2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic`
- 2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls

## God Nodes (most connected - your core abstractions)
1. `next` - 68 edges
2. `requireStaff()` - 42 edges
3. `lucide-react` - 41 edges
4. `auth` - 37 edges
5. `react` - 36 edges
6. `Decision & Implementation Log` - 31 edges
7. `useLanguage()` - 31 edges
8. `prisma` - 28 edges
9. `useToast()` - 23 edges
10. `normalizeDokkaiLimit()` - 22 edges

## Surprising Connections (you probably didn't know these)
- `Implementation & Completion Report` --references--> `MondaiInstruction()`  [INFERRED]
  log.md → src/components/MondaiInstruction.tsx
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

## Communities (64 total, 13 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.10
Nodes (27): eslintConfig, devDependencies, eslint@^9, eslint-config-next@16.3.5, prisma@^5.22.0, tailwindcss@^4, @tailwindcss/postcss@^4, tsx@^4.23.13 (+19 more)

### Community 1 - "VocabExamSession"
Cohesion: 0.24
Nodes (8): Props, VALID_MODES, VocabExamModePage(), isUsageDetail(), renderBracketHighlight(), VocabExamMode, VocabExamSession(), selectAnswer()

### Community 2 - "AdminKanjiVocabTab.tsx"
Cohesion: 0.11
Nodes (15): AdminKanjiPage(), handleSave(), AdminKanjiRow, EMPTY_FORM, KanjiFormState, SoundHookItem, splitCsv(), AdminExampleItem (+7 more)

### Community 3 - "normalizeDokkaiLimit"
Cohesion: 0.15
Nodes (22): GET(), dynamic, GET(), isStaff(), POST(), GET(), GET(), dynamic (+14 more)

### Community 4 - "[subLevel]/quiz/page.tsx"
Cohesion: 0.16
Nodes (18): Implementation & Completion Report, dynamic, GET(), AnswerState, Mode, QuizHeader(), QuizPage(), startFlashcard() (+10 more)

### Community 5 - "lucide-react"
Cohesion: 0.15
Nodes (15): 2026-11-27 — Dokkai Kanji Reference (New Tab) & Japanese Radicals Circle Browser (`/learn/radicals`), Implementation & Completion Report, Proposed Plan & User Approval, lucide-react, react, AuthErrorContent(), AuthErrorPage(), KanjiDetailPage() (+7 more)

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
Cohesion: 0.12
Nodes (17): dependencies, @auth/prisma-adapter@^2.11.3, @elevenlabs/elevenlabs-js@^2.80.0, lucide-react@^1.45.0, mammoth@^1.12.3, next@16.3.5, nextjs-toploader@^3.9.17, pdf-parse@^2.4.5 (+9 more)

### Community 12 - "set-password/route.ts"
Cohesion: 0.25
Nodes (5): bcryptjs@^3.0.3, bcryptjs, dynamic, dynamic, POST()

### Community 13 - "POST /api/auth/register"
Cohesion: 0.29
Nodes (5): Progress Engine, POST /api/auth/register, GET / POST /api/user/progress, User Model, UserProgress Model

### Community 14 - "KanjiPaham App Icon (src/app/icon.png)"
Cohesion: 0.33
Nodes (7): KanjiPaham App Icon (src/app/icon.png), Japanese Motifs (Rising Sun, Pagoda, Mount Fuji, Sakura), Open Book Displaying Kanji (漢字), KanjiPaham Brand Name, Shiba Inu Mascot Wearing Hachimaki, Indonesian Tagline: Kanji Jadi Lebih Mudah, Japanese Tagline: 学んで、もっとわかる

### Community 16 - "POST /api/user/quiz-result"
Cohesion: 0.67
Nodes (3): POST /api/user/quiz-result, QuizResult Model, WeakKanji Model

### Community 25 - "JlptQuizSession"
Cohesion: 0.19
Nodes (10): 2026-11-29 — Proposed Plan: Dedicated Nested URLs for Every Exam & Quiz Page, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval, JlptLevelQuizPage(), Props, JlptQuizSession() (+2 more)

### Community 26 - "Decision & Implementation Log"
Cohesion: 0.12
Nodes (16): 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`), 2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`), 2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`, 2026-11-27 — Ponytail Audit Cleanup, 2026-11-28 — ElevenLabs CLI Onboarding & Official SDK Integration (`@elevenlabs/elevenlabs-js`), 2026-11-29 — Task 17.10: Enable Row Level Security (RLS) on All Remaining Public Tables, Decision & Implementation Log, Findings & Approval (+8 more)

### Community 27 - "requireStaff"
Cohesion: 0.08
Nodes (34): @prisma/client, DELETE(), dynamic, PATCH(), QuestionInput, dynamic, POST(), QuestionInput (+26 more)

### Community 29 - "audio-storage.ts"
Cohesion: 0.16
Nodes (20): 2026-11-29 — Proposed Plan: Dual ElevenLabs Voice Presets (`Cewek` & `Cowok`) + Selector UI, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval, ALLOWED_AUDIO_MIME, dynamic, GET(), POST() (+12 more)

### Community 30 - "2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Root-Cause Analysis, User Approval

### Community 31 - "questions/page.tsx"
Cohesion: 0.14
Nodes (7): Findings, QuestionBankRow, QuestionPreview, QuestionsDashboard(), AdminBankItemsModal(), CustomQuestionItem, Props

### Community 32 - "auth"
Cohesion: 0.10
Nodes (22): dynamic, GET(), PATCH(), dynamic, POST(), dynamic, POST(), POST() (+14 more)

### Community 33 - "next"
Cohesion: 0.05
Nodes (47): 2026-11-28 — Login UX, Pointer Cursors, Standalone Burgundy Admin Portal, `/dashboard/kanji` CRUD, and Global `BIZ UDPGothic` Japanese Font, 2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation, Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Proposed Plan (Awaiting User Approval), Proposed Plan & User Request, Root Cause (+39 more)

### Community 34 - "AdminAudioField"
Cohesion: 0.12
Nodes (17): 2026-11-29 — Proposed Plan & Approval: Upgrade `AdminAudioField` with ElevenLabs v3 Script Editor, Tag Chips, Speed Selector, & AI Prompt Copy, Implementation & Completion Report, Implementation Plan, User Request & Approval, AdminAudioField(), handleCopyAiPrompt(), handleElevenLabsGenerate(), insertTag() (+9 more)

### Community 35 - "attempts/route.ts"
Cohesion: 0.29
Nodes (4): dynamic, POST(), SOURCES, QuizSource

### Community 36 - "seed-db.ts"
Cohesion: 0.08
Nodes (35): DATA_DIR, downloadSvg(), KanjiEntry, loadEntries(), main(), sleep(), SVG_DIR, main() (+27 more)

### Community 37 - "kanji.ts"
Cohesion: 0.15
Nodes (19): Implementation & Completion Report, dynamic, GET(), LevelPage(), SubLevelPage(), KanjiMeaning(), Props, getSubLevelTitle() (+11 more)

### Community 38 - "JlptQuizSession.tsx"
Cohesion: 0.17
Nodes (14): AnswerState, JLPTQuestion, Props, MondaiInstruction(), Props, FilterMode, Props, QuizRecap() (+6 more)

### Community 39 - "next-auth"
Cohesion: 0.40
Nodes (4): next-auth@^5.0.0-beta.32, next-auth, next-auth, Session

### Community 40 - "saveQuizAttempt"
Cohesion: 0.29
Nodes (7): goMCQNext(), nextCard(), persistSubLevelAttempt(), goNext(), goNext(), getOrCreateGuestId(), saveQuizAttempt()

### Community 41 - "useToast"
Cohesion: 0.15
Nodes (13): ApplicationRow, ApplicationsDashboardPage(), AdminDokkaiPage(), DokkaiQ, DokkaiRow, EMPTY_DOC, AdminVocabExamPage(), EMPTY_FORM (+5 more)

### Community 42 - "useJapaneseSpeech"
Cohesion: 0.53
Nodes (5): getSpeechSupportServerSnapshot(), getSpeechSupportSnapshot(), noopSubscribe(), useJapaneseSpeech(), UseJapaneseSpeechReturn

### Community 44 - "login/page.tsx"
Cohesion: 0.53
Nodes (4): LoginForm(), handleSubmit(), LoginPage(), claimGuestAttempts()

### Community 45 - "kanji-csv.ts"
Cohesion: 0.05
Nodes (65): RFC-4180, 2026-11-29 — Backlog Feature Proposal 18.1: Kanji & Nested Vocab CSV Export + Safe Merge/Upsert Import, Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa"), Backlog 18.1 Clarifications (User Decisions Recorded), Context, Implementation & Completion Report (17.11), Implementation & Completion Report (18.1 & AGENTS.md Rule 14), Implementation & Completion Report (18.2) (+57 more)

### Community 47 - "admin.ts"
Cohesion: 0.60
Nodes (4): DashboardPage(), dynamic, getAdminDashboardCounts, getPendingApplicationsCount

### Community 48 - "2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`)"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`), Audit Findings, Proposed Plan (Awaiting User Approval), User Approval

### Community 50 - "2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Confirmation), User Approval

### Community 51 - "2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval

### Community 52 - "2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`), Findings (from `.next/dev/logs/next-development.log`), Implementation & Completion Report (Fix CSV Merge Commit Transaction Timeout), Proposed Plan (Awaiting User Approval), User Approval (Fix CSV Merge Commit Transaction Timeout)

### Community 53 - "2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers, Diagnostic Findings, Implementation & Completion Report, User Approval

### Community 54 - "useToast"
Cohesion: 0.28
Nodes (6): RegisterPage(), Toast, ToastContext, ToastContextType, ToastType, useToast()

### Community 55 - "types.ts"
Cohesion: 0.05
Nodes (64): 2026-11-28 — Proposed Plan: Admin Content CMS (Vocab, Mnemonic, Dokkai, Quiz) & Hybrid Audio (Manual Upload + Supabase Storage), 2026-11-29 — Proposed Plan 18.2: Dual EN + ID Meaning/Explanation Columns Across All Tables, Admin Forms & CSV Export/Import, 2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker, Extended Plan 17.8 (Awaiting User Approval), Findings, Findings, Implementation & Completion Report, Implementation & Completion Report (17.10) (+56 more)

### Community 56 - "2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)"
Cohesion: 0.33
Nodes (6): 2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation), Findings, Implementation & Completion Report (17.7, 17.8, 17.9), Order of work, Proposed Plan (Awaiting User Approval), User Approval (Updated 17.9)

### Community 57 - "2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets"
Cohesion: 0.67
Nodes (3): 2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets, Proposed Plan & User Request, Research & Decisions

### Community 58 - "2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket, Findings & Proposed Action, Implementation & Completion Report, User Approval

### Community 59 - "2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`), Implementation & Completion Report, Proposed Action (Awaiting User Confirmation), Target & Configuration Check, User Approval

### Community 60 - "2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits, Findings, Proposed Plan (Awaiting User Approval), User Approval (17.11)

### Community 61 - "2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment)"
Cohesion: 0.67
Nodes (3): 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment), Implementation & Completion Report, Proposed Plan & User Approval

### Community 62 - "2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic`"
Cohesion: 0.67
Nodes (3): 2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic`, Implementation & Completion Report, Proposed Plan & User Approval

### Community 72 - "2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls, Implementation & Completion Report, Implementation Plan, User Request & Approval

## Knowledge Gaps
- **26 isolated node(s):** `{ GET, POST }`, `RFC-4180`, `Progress Engine`, `User Model`, `KanjiPaham Brand Name` (+21 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 339 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `package.json`, `VocabExamSession`, `normalizeDokkaiLimit`, `[subLevel]/quiz/page.tsx`, `lucide-react`, `dependencies`, `set-password/route.ts`, `JlptQuizSession`, `requireStaff`, `audio-storage.ts`, `auth`, `attempts/route.ts`, `seed-db.ts`, `kanji.ts`, `JlptQuizSession.tsx`, `login/page.tsx`, `kanji-csv.ts`, `admin.ts`, `useToast`, `types.ts`?**
  _High betweenness centrality (0.184) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `requireStaff()` (e.g. with `Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa")` and `Findings`) actually correct?**
  _`requireStaff()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **What connects `{ GET, POST }`, `RFC-4180`, `Progress Engine` to the rest of the system?**
  _26 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.09852216748768473 - nodes in this community are weakly interconnected._
- **Why does `Decision & Implementation Log` connect `Decision & Implementation Log` to `lucide-react`, `JlptQuizSession`, `audio-storage.ts`, `2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination`, `next`, `AdminAudioField`, `kanji-csv.ts`, `2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`)`, `2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props`, `2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001``, `2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)`, `2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers`, `types.ts`, `2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)`, `2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets`, `2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket`, `2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)`, `2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits`, `2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment)`, `2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic``, `2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Should `AdminKanjiVocabTab.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1067193675889328 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `package.json`, `next`, `AdminKanjiVocabTab.tsx`, `auth`, `[subLevel]/quiz/page.tsx`, `kanji.ts`, `AdminAudioField`, `JlptQuizSession.tsx`, `seed-db.ts`, `useToast`, `dependencies`, `login/page.tsx`, `kanji-csv.ts`, `admin.ts`, `useToast`, `types.ts`, `questions/page.tsx`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._