# Graph Report - web belajar kanji  (2026-12-05)

## Corpus Check
- 143 files · ~1,006,403 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 6, .ndjson 2, .example 1)

## Summary
- 949 nodes · 1965 edges · 73 communities (56 shown, 17 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 153 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9ec9db08`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- VocabExamSession.tsx
- kanji/page.tsx
- normalizeDokkaiLimit
- JlptQuizSession.tsx
- lucide-react
- Project Task Tracker (Phases 1-16)
- compilerOptions
- db
- KanjiCard Component
- scripts
- dependencies
- next
- POST /api/auth/register
- KanjiPaham App Icon (src/app/icon.png)
- Next.js Agent Rules
- POST /api/user/quiz-result
- Mobile-First & Strict TypeScript Standards
- postcss.config.mjs
- GET /api/quiz/jlpt
- { GET, POST }
- quiz/dokkai/page.tsx
- Decision & Implementation Log
- requireStaff
- ATTRIBUTION.md
- audio-storage.ts
- 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination
- AdminAudioField
- auth
- app/layout.tsx
- DokkaiPractice
- learn/[level]/page.tsx
- seed-db.ts
- kanji.ts
- auth.ts
- next-auth
- steps
- useToast
- KanaClient.tsx
- 2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation
- kanji.ts
- AdminAudioField
- 2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets
- next
- vocab-exam/page.tsx
- 2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)
- attempts/route.ts
- useToast
- 2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker
- 2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props
- 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`)
- 2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining)
- 2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers
- 2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits
- 2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs
- types.ts
- 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment)
- 2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`
- 2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline
- 2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic`
- 2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`)
- 2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls
- parse/route.ts
- vercel.json
- quiz-result/route.ts
- @types/bcryptjs@^2.4.6

## God Nodes (most connected - your core abstractions)
1. `next` - 68 edges
2. `requireStaff()` - 42 edges
3. `lucide-react` - 41 edges
4. `auth` - 37 edges
5. `react` - 36 edges
6. `Decision & Implementation Log` - 35 edges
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
- `Findings` --references--> `getDokkaiPassageBySlug()`  [INFERRED]
  log.md → src/lib/exercises.ts
- `Implementation & Completion Report (17.10)` --references--> `Session`  [INFERRED]
  log.md → src/types/next-auth.d.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **KanjiPaham Core Learning & Assessment Loop** — readme_kana_module, readme_kanji_curriculum, readme_kanjicard, readme_quiz_system, readme_weak_kanji_tracker [EXTRACTED 1.00]
- **KanjiPaham Authentication & Security Architecture** — docs_security_password_policy, docs_security_auth_flow, docs_security_api_protection, docs_task_oauth_password_gate, readme_multi_role_auth [INFERRED 0.95]
- **KanjiPaham Data & Localization Pipeline** — docs_architecture_kanji_data_source, docs_architecture_kanjivg_hex_convention, docs_task_jaisho_localization, docs_task_hybrid_kanji_fetching, readme_model_kanji [INFERRED 0.95]

## Communities (73 total, 17 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.11
Nodes (25): eslintConfig, devDependencies, eslint@^9, eslint-config-next@16.3.5, prisma@^5.22.0, tailwindcss@^4, @tailwindcss/postcss@^4, tsx@^4.23.13 (+17 more)

### Community 1 - "VocabExamSession.tsx"
Cohesion: 0.05
Nodes (60): 2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation), 2026-11-29 — Proposed Plan 18.2: Dual EN + ID Meaning/Explanation Columns Across All Tables, Admin Forms & CSV Export/Import, Findings, Findings, Implementation & Completion Report, Implementation & Completion Report (17.10), Implementation & Completion Report (17.7, 17.8, 17.9), Order of work (+52 more)

### Community 2 - "kanji/page.tsx"
Cohesion: 0.20
Nodes (7): AdminKanjiPage(), handleSave(), AdminKanjiRow, EMPTY_FORM, KanjiFormState, SoundHookItem, splitCsv()

### Community 3 - "normalizeDokkaiLimit"
Cohesion: 0.19
Nodes (15): dynamic, GET(), dynamic, GET(), POST(), QuestionInput, dynamic, GET() (+7 more)

### Community 4 - "JlptQuizSession.tsx"
Cohesion: 0.06
Nodes (45): 2026-11-29 — Proposed Plan: Dedicated Nested URLs for Every Exam & Quiz Page, Findings, Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval, dynamic, GET() (+37 more)

### Community 5 - "lucide-react"
Cohesion: 0.18
Nodes (10): lucide-react, react, AuthErrorContent(), AuthErrorPage(), ApplySenseiPage(), CustomQuestionItem, Props, ImportApiResponse (+2 more)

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

### Community 12 - "next"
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

### Community 25 - "quiz/dokkai/page.tsx"
Cohesion: 0.23
Nodes (13): Implementation & Completion Report, dynamic, GET(), DokkaiPage(), Props, DokkaiDetailPage(), Props, getDokkaiPassageBySlug() (+5 more)

### Community 26 - "Decision & Implementation Log"
Cohesion: 0.22
Nodes (8): 2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`), 2026-11-27 — Ponytail Audit Cleanup, 2026-11-29 — Task 17.10: Enable Row Level Security (RLS) on All Remaining Public Tables, Decision & Implementation Log, Findings & Approval, Implementation & Completion Report, Proposed Plan & User Approval, Proposed Plan & User Request

### Community 27 - "requireStaff"
Cohesion: 0.09
Nodes (35): @prisma/client, DELETE(), dynamic, PATCH(), QuestionInput, DELETE(), dynamic, GET() (+27 more)

### Community 29 - "audio-storage.ts"
Cohesion: 0.08
Nodes (37): 2026-11-28 — ElevenLabs CLI Onboarding & Official SDK Integration (`@elevenlabs/elevenlabs-js`), 2026-11-28 — Proposed Plan: Admin Content CMS (Vocab, Mnemonic, Dokkai, Quiz) & Hybrid Audio (Manual Upload + Supabase Storage), 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket, 2026-11-29 — Proposed Plan: Dual ElevenLabs Voice Presets (`Cewek` & `Cowok`) + Selector UI, 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`), 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`, Findings, Findings & Proposed Action (+29 more)

### Community 30 - "2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination, Proposed Plan (Awaiting User Approval), Root-Cause Analysis, User Approval

### Community 31 - "AdminAudioField"
Cohesion: 0.12
Nodes (11): Findings, Implementation & Completion Report, AdminBankItemsModal(), AdminExampleItem, AdminKanjiVocabTab(), saveDraft(), AdminVocabRow, EMPTY_DRAFT (+3 more)

### Community 32 - "auth"
Cohesion: 0.17
Nodes (12): PATCH(), POST(), dynamic, POST(), dynamic, POST(), dynamic, GET() (+4 more)

### Community 33 - "app/layout.tsx"
Cohesion: 0.09
Nodes (26): 2026-11-28 — Login UX, Pointer Cursors, Standalone Burgundy Admin Portal, `/dashboard/kanji` CRUD, and Global `BIZ UDPGothic` Japanese Font, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Proposed Plan & User Request, DashboardLayout(), bizUdpGothic, metadata, plusJakartaSans (+18 more)

### Community 34 - "DokkaiPractice"
Cohesion: 0.25
Nodes (5): buildDokkaiUrl(), DokkaiPractice(), handlePopState(), saveLastListUrl(), getPageWindow()

### Community 36 - "seed-db.ts"
Cohesion: 0.06
Nodes (41): DATA_DIR, downloadSvg(), KanjiEntry, loadEntries(), main(), sleep(), SVG_DIR, main() (+33 more)

### Community 37 - "kanji.ts"
Cohesion: 0.09
Nodes (33): 2026-11-27 — Dokkai Kanji Reference (New Tab) & Japanese Radicals Circle Browser (`/learn/radicals`), Implementation & Completion Report, Proposed Plan & User Approval, dynamic, GET(), KanjiDetailPage(), SubLevelPage(), dynamic (+25 more)

### Community 38 - "auth.ts"
Cohesion: 0.43
Nodes (4): ProfilePage(), handlers, signIn, signOut

### Community 39 - "next-auth"
Cohesion: 0.40
Nodes (4): next-auth@^5.0.0-beta.32, next-auth, next-auth, Session

### Community 40 - "steps"
Cohesion: 0.08
Nodes (25): concurrency, cancel-in-progress, group, name, runs-on, steps, VERCEL_ORG_ID, VERCEL_PROJECT_ID (+17 more)

### Community 41 - "useToast"
Cohesion: 0.13
Nodes (14): Implementation & Completion Report, ApplicationRow, ApplicationsDashboardPage(), AdminDokkaiPage(), DokkaiQ, DokkaiRow, EMPTY_DOC, QuestionBankRow (+6 more)

### Community 42 - "KanaClient.tsx"
Cohesion: 0.48
Nodes (4): KanaPage(), KanaClient(), Props, KanaEntry

### Community 44 - "2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation"
Cohesion: 0.40
Nodes (6): 2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Root Cause, User Approval, GlobalQuizPage()

### Community 45 - "kanji.ts"
Cohesion: 0.06
Nodes (58): RFC-4180, 2026-11-29 — Backlog Feature Proposal 18.1: Kanji & Nested Vocab CSV Export + Safe Merge/Upsert Import, 2026-11-30 — Task 18.4: Sub-Level Range Export (`subLevelFrom`–`subLevelTo`), Fix Dev Server 404, & Verification, Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa"), Backlog 18.1 Clarifications (User Decisions Recorded), Context, Findings & Continuation Context, Implementation & Completion Report (17.11) (+50 more)

### Community 47 - "AdminAudioField"
Cohesion: 0.12
Nodes (17): 2026-11-29 — Proposed Plan & Approval: Upgrade `AdminAudioField` with ElevenLabs v3 Script Editor, Tag Chips, Speed Selector, & AI Prompt Copy, Implementation & Completion Report, Implementation Plan, User Request & Approval, AdminAudioField(), handleCopyAiPrompt(), handleElevenLabsGenerate(), insertTag() (+9 more)

### Community 48 - "2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets"
Cohesion: 0.67
Nodes (3): 2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets, Proposed Plan & User Request, Research & Decisions

### Community 50 - "next"
Cohesion: 0.15
Nodes (6): nextConfig, next, SetPasswordPage(), LEVELS, Props, JlptQuizHub()

### Community 51 - "vocab-exam/page.tsx"
Cohesion: 0.33
Nodes (3): AdminVocabExamPage(), EMPTY_FORM, VocabExamRow

### Community 52 - "2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`), Findings (from `.next/dev/logs/next-development.log`), Proposed Plan (Awaiting User Approval), User Approval (Fix CSV Merge Commit Transaction Timeout)

### Community 53 - "attempts/route.ts"
Cohesion: 0.29
Nodes (4): dynamic, POST(), SOURCES, QuizSource

### Community 54 - "useToast"
Cohesion: 0.16
Nodes (13): LoginForm(), handleSubmit(), LoginPage(), RegisterPage(), GitHubIcon(), InfoPage(), InstagramIcon(), LinkedInIcon() (+5 more)

### Community 55 - "2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker, Extended Plan 17.8 (Awaiting User Approval), Findings, Proposed Plan (Awaiting User Approval), User Answer

### Community 56 - "2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Confirmation), User Approval

### Community 57 - "2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`)"
Cohesion: 0.50
Nodes (4): 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`), Implementation Status & Completion Report, Proposed Plan & Questions, User Approval & Rationale

### Community 58 - "2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining)"
Cohesion: 0.40
Nodes (5): 2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining), Findings, Implementation & Completion Report (18.5), Proposed Plan (Awaiting User Approval), User Approval (18.5)

### Community 59 - "2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers, Diagnostic Findings, Implementation & Completion Report, User Approval

### Community 60 - "2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits, Findings, Proposed Plan (Awaiting User Approval), User Approval (17.11)

### Community 61 - "2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs"
Cohesion: 0.50
Nodes (4): 2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs, Findings, Implementation & Completion Report, Proposed Plan & User Approval

### Community 62 - "types.ts"
Cohesion: 0.20
Nodes (15): Props, DokkaiQueryOptions, loadDokkaiPassagesUncached(), loadVocabExamQuestionsUncached(), parseStringRecord(), parseVocabWrongMap(), buildDokkaiSlug(), DEFAULT_DOKKAI_LIMIT (+7 more)

### Community 63 - "2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment)"
Cohesion: 0.67
Nodes (3): 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment), Implementation & Completion Report, Proposed Plan & User Approval

### Community 64 - "2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`"
Cohesion: 0.67
Nodes (3): 2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`, Implementation & Completion Report, Proposed Plan & User Request

### Community 65 - "2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline"
Cohesion: 0.40
Nodes (5): 2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline, Findings, Implementation & Completion Report (18.3), Proposed Plan & Questions Asked, User Approval (18.3)

### Community 66 - "2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic`"
Cohesion: 0.67
Nodes (3): 2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic`, Implementation & Completion Report, Proposed Plan & User Approval

### Community 67 - "2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`)"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`), Audit Findings, Proposed Plan (Awaiting User Approval), User Approval

### Community 68 - "2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls"
Cohesion: 0.67
Nodes (3): 2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls, Implementation Plan, User Request & Approval

### Community 70 - "vercel.json"
Cohesion: 0.50
Nodes (3): git, deploymentEnabled, $schema

## Knowledge Gaps
- **26 isolated node(s):** `{ GET, POST }`, `RFC-4180`, `Progress Engine`, `User Model`, `KanjiPaham Brand Name` (+21 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 368 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `package.json`, `VocabExamSession.tsx`, `normalizeDokkaiLimit`, `JlptQuizSession.tsx`, `lucide-react`, `dependencies`, `next`, `quiz/dokkai/page.tsx`, `requireStaff`, `audio-storage.ts`, `auth`, `app/layout.tsx`, `learn/[level]/page.tsx`, `kanji.ts`, `auth.ts`, `kanji.ts`, `attempts/route.ts`, `useToast`, `types.ts`, `parse/route.ts`, `quiz-result/route.ts`?**
  _High betweenness centrality (0.167) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `requireStaff()` (e.g. with `Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa")` and `Findings`) actually correct?**
  _`requireStaff()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **What connects `{ GET, POST }`, `RFC-4180`, `Progress Engine` to the rest of the system?**
  _26 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.10541310541310542 - nodes in this community are weakly interconnected._
- **Why does `Decision & Implementation Log` connect `Decision & Implementation Log` to `VocabExamSession.tsx`, `JlptQuizSession.tsx`, `audio-storage.ts`, `2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination`, `app/layout.tsx`, `kanji.ts`, `2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation`, `kanji.ts`, `AdminAudioField`, `2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets`, `2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)`, `2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker`, `2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props`, `2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`)`, `2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining)`, `2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers`, `2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits`, `2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs`, `2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment)`, `2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md``, `2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline`, `2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic``, `2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`)`, `2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Should `VocabExamSession.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05217391304347826 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `package.json`, `app/layout.tsx`, `kanji/page.tsx`, `learn/[level]/page.tsx`, `JlptQuizSession.tsx`, `kanji.ts`, `auth.ts`, `VocabExamSession.tsx`, `useToast`, `dependencies`, `AdminAudioField`, `next`, `vocab-exam/page.tsx`, `useToast`, `requireStaff`, `types.ts`, `AdminAudioField`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._