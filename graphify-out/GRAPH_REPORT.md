# Graph Report - web belajar kanji  (2026-11-30)

## Corpus Check
- 143 files · ~1,005,032 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 6, .ndjson 2, .example 1)

## Summary
- 939 nodes · 1950 edges · 69 communities (56 shown, 13 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 151 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5b61f30b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- VocabExamSession.tsx
- kanji/page.tsx
- normalizeDokkaiLimit
- [subLevel]/quiz/page.tsx
- lucide-react
- Project Task Tracker (Phases 1-16)
- compilerOptions
- db
- KanjiCard Component
- scripts
- dependencies
- register/route.ts
- POST /api/auth/register
- KanjiPaham App Icon (src/app/icon.png)
- Next.js Agent Rules
- POST /api/user/quiz-result
- Mobile-First & Strict TypeScript Standards
- postcss.config.mjs
- GET /api/quiz/jlpt
- { GET, POST }
- exercises/vocab/route.ts
- Decision & Implementation Log
- requireStaff
- ATTRIBUTION.md
- audio-storage.ts
- 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination
- AdminAudioField
- auth
- app/layout.tsx
- AdminAudioField
- questions/page.tsx
- seed-db.ts
- kanji.ts
- JlptQuizSession.tsx
- next-auth
- steps
- useToast
- next
- AdminKanjiVocabTab.tsx
- kanji-csv.ts
- parse/route.ts
- VocabExamQuestion
- DokkaiPractice
- 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`
- 2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)
- 2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props
- useToast
- types.ts
- 2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)
- 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`)
- 2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`
- 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)
- 2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits
- 2026-11-29 — Proposed Plan: Dual ElevenLabs Voice Presets (`Cewek` & `Cowok`) + Selector UI
- exercises.ts
- useLanguage
- 2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker
- DokkaiReader
- KanaClient.tsx
- eslint.config.mjs
- vercel.json

## God Nodes (most connected - your core abstractions)
1. `next` - 68 edges
2. `requireStaff()` - 42 edges
3. `lucide-react` - 41 edges
4. `auth` - 37 edges
5. `react` - 36 edges
6. `Decision & Implementation Log` - 33 edges
7. `useLanguage()` - 31 edges
8. `prisma` - 28 edges
9. `useToast()` - 23 edges
10. `normalizeDokkaiLimit()` - 22 edges

## Surprising Connections (you probably didn't know these)
- `Implementation & Completion Report` --references--> `MondaiInstruction()`  [INFERRED]
  log.md → src/components/MondaiInstruction.tsx
- `Target & Configuration Check` --references--> `DokkaiPassage`  [INFERRED]
  log.md → src/lib/types.ts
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

## Communities (69 total, 13 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, prisma@^5.22.0, tailwindcss@^4, @tailwindcss/postcss@^4, tsx@^4.23.13, @types/bcryptjs@^2.4.6, @types/node@^20, @types/react@^19 (+14 more)

### Community 1 - "VocabExamSession.tsx"
Cohesion: 0.18
Nodes (14): Props, VALID_MODES, VocabExamModePage(), MondaiInstruction(), Props, AnswerState, isUsageDetail(), Props (+6 more)

### Community 2 - "kanji/page.tsx"
Cohesion: 0.13
Nodes (14): AdminKanjiPage(), handleSave(), AdminKanjiRow, EMPTY_FORM, KanjiFormState, SoundHookItem, splitCsv(), ImportApiResponse (+6 more)

### Community 3 - "normalizeDokkaiLimit"
Cohesion: 0.19
Nodes (15): dynamic, GET(), PATCH(), dynamic, GET(), QuestionInput, dynamic, GET() (+7 more)

### Community 4 - "[subLevel]/quiz/page.tsx"
Cohesion: 0.17
Nodes (18): Implementation & Completion Report, AnswerState, Mode, QuizHeader(), QuizPage(), goMCQNext(), nextCard(), persistSubLevelAttempt() (+10 more)

### Community 5 - "lucide-react"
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
Cohesion: 0.15
Nodes (13): dependencies, @auth/prisma-adapter@^2.11.3, @elevenlabs/elevenlabs-js@^2.80.0, lucide-react@^1.45.0, next@16.3.5, nextjs-toploader@^3.9.17, @prisma/client@^5.22.0, react@19.2.8 (+5 more)

### Community 12 - "register/route.ts"
Cohesion: 0.40
Nodes (3): bcryptjs@^3.0.3, bcryptjs, dynamic

### Community 13 - "POST /api/auth/register"
Cohesion: 0.29
Nodes (5): Progress Engine, POST /api/auth/register, GET / POST /api/user/progress, User Model, UserProgress Model

### Community 14 - "KanjiPaham App Icon (src/app/icon.png)"
Cohesion: 0.33
Nodes (7): KanjiPaham App Icon (src/app/icon.png), Japanese Motifs (Rising Sun, Pagoda, Mount Fuji, Sakura), Open Book Displaying Kanji (漢字), KanjiPaham Brand Name, Shiba Inu Mascot Wearing Hachimaki, Indonesian Tagline: Kanji Jadi Lebih Mudah, Japanese Tagline: 学んで、もっとわかる

### Community 16 - "POST /api/user/quiz-result"
Cohesion: 0.67
Nodes (3): POST /api/user/quiz-result, QuizResult Model, WeakKanji Model

### Community 25 - "exercises/vocab/route.ts"
Cohesion: 0.36
Nodes (6): dynamic, GET(), dynamic, GET(), getVocabExamQuestions, shuffle()

### Community 26 - "Decision & Implementation Log"
Cohesion: 0.08
Nodes (24): 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment), 2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`), 2026-11-27 — Ponytail Audit Cleanup, 2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic`, 2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls, 2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline, 2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs, Decision & Implementation Log (+16 more)

### Community 27 - "requireStaff"
Cohesion: 0.09
Nodes (31): DELETE(), dynamic, PATCH(), QuestionInput, POST(), DELETE(), dynamic, GET() (+23 more)

### Community 29 - "audio-storage.ts"
Cohesion: 0.15
Nodes (22): 2026-11-28 — ElevenLabs CLI Onboarding & Official SDK Integration (`@elevenlabs/elevenlabs-js`), 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket, Findings & Proposed Action, Implementation & Completion Report, Implementation & Completion Report, User Approval, ALLOWED_AUDIO_MIME, dynamic (+14 more)

### Community 30 - "2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination, Proposed Plan (Awaiting User Approval), Root-Cause Analysis, User Approval

### Community 31 - "AdminAudioField"
Cohesion: 0.14
Nodes (9): Findings, Implementation & Completion Report, AdminAudioField(), insertTag(), updateScript(), AdminBankItemsModal(), CustomQuestionItem, Props (+1 more)

### Community 32 - "auth"
Cohesion: 0.09
Nodes (28): @prisma/client, dynamic, GET(), POST(), dynamic, POST(), dynamic, POST() (+20 more)

### Community 33 - "app/layout.tsx"
Cohesion: 0.06
Nodes (36): 2026-11-28 — Login UX, Pointer Cursors, Standalone Burgundy Admin Portal, `/dashboard/kanji` CRUD, and Global `BIZ UDPGothic` Japanese Font, 2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers, 2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation, Diagnostic Findings, Implementation & Completion Report, Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval) (+28 more)

### Community 34 - "AdminAudioField"
Cohesion: 0.13
Nodes (14): 2026-11-29 — Proposed Plan & Approval: Upgrade `AdminAudioField` with ElevenLabs v3 Script Editor, Tag Chips, Speed Selector, & AI Prompt Copy, Implementation & Completion Report, Implementation Plan, User Request & Approval, handleCopyAiPrompt(), handleElevenLabsGenerate(), AudioStatus, buildAiTagPrompt() (+6 more)

### Community 35 - "questions/page.tsx"
Cohesion: 0.25
Nodes (3): QuestionBankRow, QuestionPreview, QuestionsDashboard()

### Community 36 - "seed-db.ts"
Cohesion: 0.08
Nodes (31): DATA_DIR, downloadSvg(), KanjiEntry, loadEntries(), main(), sleep(), SVG_DIR, main() (+23 more)

### Community 37 - "kanji.ts"
Cohesion: 0.07
Nodes (47): 2026-11-27 — Dokkai Kanji Reference (New Tab) & Japanese Radicals Circle Browser (`/learn/radicals`), Implementation & Completion Report, Proposed Plan & User Approval, dynamic, GET(), LevelPage(), KanjiDetailPage(), SubLevelPage() (+39 more)

### Community 38 - "JlptQuizSession.tsx"
Cohesion: 0.15
Nodes (16): Implementation & Completion Report (17.7, 17.8, 17.9), AnswerState, JLPTQuestion, JlptQuizSession(), goNext(), Props, renderUnderlinedPrompt(), FilterMode (+8 more)

### Community 39 - "next-auth"
Cohesion: 0.40
Nodes (4): next-auth@^5.0.0-beta.32, next-auth, next-auth, Session

### Community 40 - "steps"
Cohesion: 0.08
Nodes (25): concurrency, cancel-in-progress, group, name, runs-on, steps, VERCEL_ORG_ID, VERCEL_PROJECT_ID (+17 more)

### Community 41 - "useToast"
Cohesion: 0.14
Nodes (14): Implementation & Completion Report, ApplicationRow, ApplicationsDashboardPage(), AdminDokkaiPage(), DokkaiQ, DokkaiRow, EMPTY_DOC, AdminVocabExamPage() (+6 more)

### Community 42 - "next"
Cohesion: 0.14
Nodes (12): 2026-11-29 — Proposed Plan: Dedicated Nested URLs for Every Exam & Quiz Page, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval, nextConfig, next, JlptLevelQuizPage() (+4 more)

### Community 44 - "AdminKanjiVocabTab.tsx"
Cohesion: 0.25
Nodes (7): AdminExampleItem, saveDraft(), AdminVocabRow, EMPTY_DRAFT, Props, splitCsv(), VocabDraft

### Community 45 - "kanji-csv.ts"
Cohesion: 0.06
Nodes (59): RFC-4180, 2026-11-29 — Backlog Feature Proposal 18.1: Kanji & Nested Vocab CSV Export + Safe Merge/Upsert Import, Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa"), Backlog 18.1 Clarifications (User Decisions Recorded), Context, Implementation & Completion Report (17.11), Implementation & Completion Report (18.1 & AGENTS.md Rule 14), Implementation & Completion Report (18.2) (+51 more)

### Community 47 - "parse/route.ts"
Cohesion: 0.29
Nodes (6): mammoth@^1.12.3, pdf-parse@^2.4.5, mammoth, pdf-parse, dynamic, POST()

### Community 48 - "VocabExamQuestion"
Cohesion: 0.12
Nodes (20): 2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets, 2026-11-28 — Proposed Plan: Admin Content CMS (Vocab, Mnemonic, Dokkai, Quiz) & Hybrid Audio (Manual Upload + Supabase Storage), 2026-11-29 — Proposed Plan 18.2: Dual EN + ID Meaning/Explanation Columns Across All Tables, Admin Forms & CSV Export/Import, 2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`), 2026-11-29 — Task 17.10: Enable Row Level Security (RLS) on All Remaining Public Tables, Audit Findings, Findings, Findings & Approval (+12 more)

### Community 50 - "DokkaiPractice"
Cohesion: 0.25
Nodes (5): buildDokkaiUrl(), DokkaiPractice(), handlePopState(), saveLastListUrl(), getPageWindow()

### Community 51 - "2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval

### Community 52 - "2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`), Findings (from `.next/dev/logs/next-development.log`), Implementation & Completion Report (Fix CSV Merge Commit Transaction Timeout), Proposed Plan (Awaiting User Approval), User Approval (Fix CSV Merge Commit Transaction Timeout)

### Community 53 - "2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Confirmation), User Approval

### Community 54 - "useToast"
Cohesion: 0.17
Nodes (12): lucide-react, RegisterPage(), GitHubIcon(), InfoPage(), InstagramIcon(), LinkedInIcon(), LEVELS, Toast (+4 more)

### Community 55 - "types.ts"
Cohesion: 0.23
Nodes (14): Props, FONT_SIZES, Props, DokkaiQueryOptions, DOKKAI_DONE_STORAGE_KEY, DOKKAI_KIND_LABELS, DOKKAI_LAST_LIST_SESSION_KEY, DOKKAI_PAGE_SIZES (+6 more)

### Community 56 - "2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation), Findings, Order of work, Proposed Plan (Awaiting User Approval), User Approval (Updated 17.9)

### Community 57 - "2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`)"
Cohesion: 0.50
Nodes (4): 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`), Implementation Status & Completion Report, Proposed Plan & Questions, User Approval & Rationale

### Community 58 - "2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`"
Cohesion: 0.67
Nodes (3): 2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`, Implementation & Completion Report, Proposed Plan & User Request

### Community 59 - "2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`), Implementation & Completion Report, Proposed Action (Awaiting User Confirmation), Target & Configuration Check, User Approval

### Community 60 - "2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits, Findings, Proposed Plan (Awaiting User Approval), User Approval (17.11)

### Community 61 - "2026-11-29 — Proposed Plan: Dual ElevenLabs Voice Presets (`Cewek` & `Cowok`) + Selector UI"
Cohesion: 0.67
Nodes (3): 2026-11-29 — Proposed Plan: Dual ElevenLabs Voice Presets (`Cewek` & `Cowok`) + Selector UI, Proposed Plan (Awaiting User Approval), User Approval

### Community 62 - "exercises.ts"
Cohesion: 0.16
Nodes (19): Implementation & Completion Report, dynamic, GET(), DokkaiPage(), Props, DokkaiDetailPage(), Props, getDokkaiPassageBySlug() (+11 more)

### Community 63 - "useLanguage"
Cohesion: 0.24
Nodes (9): dynamic, VocabExamPage(), Language, LanguageContext, LanguageContextType, useLanguage(), Props, VocabExamPractice() (+1 more)

### Community 64 - "2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker, Extended Plan 17.8 (Awaiting User Approval), Findings, Proposed Plan (Awaiting User Approval), User Answer

### Community 65 - "DokkaiReader"
Cohesion: 0.50
Nodes (4): DokkaiReader(), markDone(), selectAnswer(), extractUniqueKanji()

### Community 67 - "KanaClient.tsx"
Cohesion: 0.48
Nodes (4): KanaPage(), KanaClient(), Props, KanaEntry

### Community 68 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.5, eslint, eslint-config-next

### Community 70 - "vercel.json"
Cohesion: 0.50
Nodes (3): git, deploymentEnabled, $schema

## Knowledge Gaps
- **26 isolated node(s):** `{ GET, POST }`, `RFC-4180`, `Progress Engine`, `User Model`, `KanjiPaham Brand Name` (+21 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 364 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `package.json`, `VocabExamSession.tsx`, `normalizeDokkaiLimit`, `[subLevel]/quiz/page.tsx`, `lucide-react`, `dependencies`, `register/route.ts`, `exercises/vocab/route.ts`, `requireStaff`, `audio-storage.ts`, `auth`, `app/layout.tsx`, `kanji.ts`, `JlptQuizSession.tsx`, `kanji-csv.ts`, `parse/route.ts`, `useToast`, `types.ts`, `exercises.ts`, `useLanguage`?**
  _High betweenness centrality (0.170) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `requireStaff()` (e.g. with `Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa")` and `Findings`) actually correct?**
  _`requireStaff()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **What connects `{ GET, POST }`, `RFC-4180`, `Progress Engine` to the rest of the system?**
  _26 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1225296442687747 - nodes in this community are weakly interconnected._
- **Why does `Decision & Implementation Log` connect `Decision & Implementation Log` to `2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker`, `app/layout.tsx`, `AdminAudioField`, `kanji.ts`, `next`, `kanji-csv.ts`, `VocabExamQuestion`, `2026-11-29 — Proposed Plan: Dual ElevenLabs Voice Presets (`Cewek` & `Cowok`) + Selector UI`, `2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001``, `2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props`, `2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)`, `2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)`, `2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`)`, `2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md``, `2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)`, `2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits`, `audio-storage.ts`, `2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `kanji/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13157894736842105 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `useToast` to `package.json`, `VocabExamSession.tsx`, `kanji/page.tsx`, `[subLevel]/quiz/page.tsx`, `lucide-react`, `dependencies`, `requireStaff`, `AdminAudioField`, `auth`, `app/layout.tsx`, `AdminAudioField`, `questions/page.tsx`, `kanji.ts`, `JlptQuizSession.tsx`, `useToast`, `next`, `AdminKanjiVocabTab.tsx`, `types.ts`, `useLanguage`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._