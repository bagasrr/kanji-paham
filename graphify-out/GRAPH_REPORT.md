# Graph Report - web belajar kanji  (2026-11-29)

## Corpus Check
- 141 files · ~1,000,979 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 6, .ndjson 2, .example 1)

## Summary
- 885 nodes · 1854 edges · 71 communities (58 shown, 13 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 127 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1317f87b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- VocabExamSession.tsx
- AdminKanjiVocabTab.tsx
- AdminKanjiVocabTab.tsx
- [subLevel]/quiz/page.tsx
- DokkaiReader.tsx
- Project Task Tracker (Phases 1-16)
- compilerOptions
- db
- KanjiCard Component
- scripts
- dependencies
- lucide-react
- POST /api/auth/register
- KanjiPaham App Icon (src/app/icon.png)
- Next.js Agent Rules
- POST /api/user/quiz-result
- Mobile-First & Strict TypeScript Standards
- postcss.config.mjs
- GET /api/quiz/jlpt
- { GET, POST }
- admin.ts
- Decision & Implementation Log
- requireStaff
- ATTRIBUTION.md
- audio-storage.ts
- 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination
- questions/page.tsx
- auth
- QuizRecap.tsx
- AdminAudioField
- types.ts
- seed-db.ts
- 2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets
- parse/route.ts
- next-auth
- exercises.ts
- useToast
- DokkaiPractice
- app/layout.tsx
- kanji-csv.ts
- seed-exercises.ts
- VocabExamQuestion
- kanji.ts
- types.ts
- getDokkaiPassageBySlug
- AdminAudioField.tsx
- dashboard/dokkai/page.tsx
- normalizeDokkaiLimit
- eslint.config.mjs
- vocab/page.tsx
- 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`)
- BottomNav
- 2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`)
- 2026-11-29 — Proposed Plan: Dedicated Nested URLs for Every Exam & Quiz Page
- JlptQuizHub.tsx
- 2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)
- 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment)
- 2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`)
- next
- 2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation
- 2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`
- 2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits
- 2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls

## God Nodes (most connected - your core abstractions)
1. `next` - 68 edges
2. `requireStaff()` - 42 edges
3. `lucide-react` - 41 edges
4. `auth` - 37 edges
5. `react` - 36 edges
6. `useLanguage()` - 31 edges
7. `Decision & Implementation Log` - 29 edges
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
- `Implementation & Completion Report (17.10)` --references--> `Session`  [INFERRED]
  log.md → src/types/next-auth.d.ts
- `Implementation & Completion Report` --references--> `renderFuriganaText()`  [INFERRED]
  log.md → src/lib/ruby.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **KanjiPaham Core Learning & Assessment Loop** — readme_kana_module, readme_kanji_curriculum, readme_kanjicard, readme_quiz_system, readme_weak_kanji_tracker [EXTRACTED 1.00]
- **KanjiPaham Authentication & Security Architecture** — docs_security_password_policy, docs_security_auth_flow, docs_security_api_protection, docs_task_oauth_password_gate, readme_multi_role_auth [INFERRED 0.95]
- **KanjiPaham Data & Localization Pipeline** — docs_architecture_kanji_data_source, docs_architecture_kanjivg_hex_convention, docs_task_jaisho_localization, docs_task_hybrid_kanji_fetching, readme_model_kanji [INFERRED 0.95]

## Communities (71 total, 13 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, prisma@^5.22.0, tailwindcss@^4, @tailwindcss/postcss@^4, tsx@^4.23.13, @types/bcryptjs@^2.4.6, @types/node@^20, @types/react@^19 (+14 more)

### Community 1 - "VocabExamSession.tsx"
Cohesion: 0.16
Nodes (14): Proposed Plan (Awaiting User Approval), Proposed Plan (Awaiting User Approval), Props, VALID_MODES, VocabExamModePage(), Props, AnswerState, isUsageDetail() (+6 more)

### Community 2 - "AdminKanjiVocabTab.tsx"
Cohesion: 0.14
Nodes (12): 2026-11-29 — Proposed Plan: Dual ElevenLabs Voice Presets (`Cewek` & `Cowok`) + Selector UI, Findings, Implementation & Completion Report, User Approval, AdminExampleItem, AdminKanjiVocabTab(), saveDraft(), AdminVocabRow (+4 more)

### Community 3 - "AdminKanjiVocabTab.tsx"
Cohesion: 0.13
Nodes (11): AdminKanjiPage(), handleSave(), AdminKanjiRow, EMPTY_FORM, KanjiFormState, SoundHookItem, splitCsv(), ImportApiResponse (+3 more)

### Community 4 - "[subLevel]/quiz/page.tsx"
Cohesion: 0.14
Nodes (21): Implementation & Completion Report, dynamic, GET(), AnswerState, Mode, QuizHeader(), QuizPage(), goMCQNext() (+13 more)

### Community 5 - "DokkaiReader.tsx"
Cohesion: 0.20
Nodes (12): DokkaiReader(), markDone(), selectAnswer(), extractUniqueKanji(), FONT_SIZES, MondaiInstruction(), Props, getSpeechSupportServerSnapshot() (+4 more)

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
Cohesion: 0.14
Nodes (14): dependencies, @auth/prisma-adapter@^2.11.3, bcryptjs@^3.0.3, @elevenlabs/elevenlabs-js@^2.80.0, lucide-react@^1.45.0, next@16.3.5, nextjs-toploader@^3.9.17, @prisma/client@^5.22.0 (+6 more)

### Community 12 - "lucide-react"
Cohesion: 0.12
Nodes (16): lucide-react, react, AuthErrorContent(), AuthErrorPage(), SetPasswordPage(), GitHubIcon(), InfoPage(), InstagramIcon() (+8 more)

### Community 13 - "POST /api/auth/register"
Cohesion: 0.29
Nodes (5): Progress Engine, POST /api/auth/register, GET / POST /api/user/progress, User Model, UserProgress Model

### Community 14 - "KanjiPaham App Icon (src/app/icon.png)"
Cohesion: 0.33
Nodes (7): KanjiPaham App Icon (src/app/icon.png), Japanese Motifs (Rising Sun, Pagoda, Mount Fuji, Sakura), Open Book Displaying Kanji (漢字), KanjiPaham Brand Name, Shiba Inu Mascot Wearing Hachimaki, Indonesian Tagline: Kanji Jadi Lebih Mudah, Japanese Tagline: 学んで、もっとわかる

### Community 16 - "POST /api/user/quiz-result"
Cohesion: 0.67
Nodes (3): POST /api/user/quiz-result, QuizResult Model, WeakKanji Model

### Community 25 - "admin.ts"
Cohesion: 0.25
Nodes (8): dynamic, GET(), POST(), QuestionInput, DashboardPage(), dynamic, getAdminDashboardCounts, getPendingApplicationsCount

### Community 26 - "Decision & Implementation Log"
Cohesion: 0.22
Nodes (8): 2026-11-27 — Ponytail Audit Cleanup, 2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic`, 2026-11-29 — Task 17.10: Enable Row Level Security (RLS) on All Remaining Public Tables, Decision & Implementation Log, Findings & Approval, Implementation & Completion Report, Proposed Plan & User Approval, Proposed Plan & User Approval

### Community 27 - "requireStaff"
Cohesion: 0.10
Nodes (26): @prisma/client, DELETE(), dynamic, PATCH(), QuestionInput, DELETE(), dynamic, GET() (+18 more)

### Community 29 - "audio-storage.ts"
Cohesion: 0.09
Nodes (32): 2026-11-28 — ElevenLabs CLI Onboarding & Official SDK Integration (`@elevenlabs/elevenlabs-js`), 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket, 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`), 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`, Findings, Findings & Proposed Action, Implementation & Completion Report, Implementation & Completion Report (+24 more)

### Community 30 - "2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination"
Cohesion: 0.33
Nodes (6): 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Root-Cause Analysis, User Approval, pickKanjiMapForPassages()

### Community 31 - "questions/page.tsx"
Cohesion: 0.15
Nodes (6): QuestionBankRow, QuestionPreview, QuestionsDashboard(), AdminBankItemsModal(), CustomQuestionItem, Props

### Community 32 - "auth"
Cohesion: 0.11
Nodes (23): bcryptjs, dynamic, GET(), POST(), dynamic, dynamic, POST(), dynamic (+15 more)

### Community 33 - "QuizRecap.tsx"
Cohesion: 0.16
Nodes (15): Implementation & Completion Report (17.7, 17.8, 17.9), AnswerState, JLPTQuestion, JlptQuizSession(), goNext(), Props, renderUnderlinedPrompt(), FilterMode (+7 more)

### Community 34 - "AdminAudioField"
Cohesion: 0.21
Nodes (10): 2026-11-29 — Proposed Plan & Approval: Upgrade `AdminAudioField` with ElevenLabs v3 Script Editor, Tag Chips, Speed Selector, & AI Prompt Copy, Implementation & Completion Report, Implementation Plan, User Request & Approval, AdminAudioField(), handleCopyAiPrompt(), handleElevenLabsGenerate(), insertTag() (+2 more)

### Community 35 - "types.ts"
Cohesion: 0.48
Nodes (4): KanaPage(), KanaClient(), Props, KanaEntry

### Community 36 - "seed-db.ts"
Cohesion: 0.12
Nodes (21): DATA_DIR, downloadSvg(), KanjiEntry, loadEntries(), main(), sleep(), SVG_DIR, main() (+13 more)

### Community 37 - "2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets"
Cohesion: 0.67
Nodes (3): 2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets, Proposed Plan & User Request, Research & Decisions

### Community 38 - "parse/route.ts"
Cohesion: 0.29
Nodes (6): mammoth@^1.12.3, pdf-parse@^2.4.5, mammoth, pdf-parse, dynamic, POST()

### Community 39 - "next-auth"
Cohesion: 0.40
Nodes (4): next-auth@^5.0.0-beta.32, next-auth, next-auth, Session

### Community 40 - "exercises.ts"
Cohesion: 0.23
Nodes (9): dynamic, GET(), DokkaiQueryOptions, getVocabExamQuestions, loadDokkaiPassagesUncached(), loadVocabExamQuestionsUncached(), parseStringRecord(), parseVocabWrongMap() (+1 more)

### Community 41 - "useToast"
Cohesion: 0.15
Nodes (12): RegisterPage(), ApplicationRow, ApplicationsDashboardPage(), AdminVocabExamPage(), EMPTY_FORM, VocabExamRow, AdminPagination(), Toast (+4 more)

### Community 42 - "DokkaiPractice"
Cohesion: 0.18
Nodes (9): 2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Confirmation), User Approval, buildDokkaiUrl(), DokkaiPractice(), saveLastListUrl() (+1 more)

### Community 44 - "app/layout.tsx"
Cohesion: 0.09
Nodes (26): 2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers, Diagnostic Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval, LoginForm(), handleSubmit(), LoginPage() (+18 more)

### Community 45 - "kanji-csv.ts"
Cohesion: 0.06
Nodes (56): RFC-4180, 2026-11-29 — Backlog Feature Proposal 18.1: Kanji & Nested Vocab CSV Export + Safe Merge/Upsert Import, Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa"), Backlog 18.1 Clarifications (User Decisions Recorded), Context, Implementation & Completion Report (17.11), Implementation & Completion Report (18.1 & AGENTS.md Rule 14), args (+48 more)

### Community 47 - "seed-exercises.ts"
Cohesion: 0.20
Nodes (11): fetchJson(), main(), normalizeUsageWrong(), RawDokkaiPassage, RawDokkaiQuestion, RawVocabExamEntry, RawVocabPara, RawVocabUsage (+3 more)

### Community 48 - "VocabExamQuestion"
Cohesion: 0.29
Nodes (11): 2026-11-28 — Proposed Plan: Admin Content CMS (Vocab, Mnemonic, Dokkai, Quiz) & Hybrid Audio (Manual Upload + Supabase Storage), Implementation & Completion Report, Implementation & Completion Report (17.10), Implementation & Completion Report, Proposed Plan & Cost Analysis (Awaiting User Approval), User Approval & Rationale, Props, DokkaiPassage (+3 more)

### Community 50 - "kanji.ts"
Cohesion: 0.07
Nodes (41): 2026-11-27 — Dokkai Kanji Reference (New Tab) & Japanese Radicals Circle Browser (`/learn/radicals`), Implementation & Completion Report, Implementation & Completion Report, Proposed Plan & User Approval, dynamic, GET(), LevelPage(), KanjiDetailPage() (+33 more)

### Community 51 - "types.ts"
Cohesion: 0.35
Nodes (9): Props, buildDokkaiSlug(), DOKKAI_DONE_STORAGE_KEY, DOKKAI_KIND_LABELS, DOKKAI_LAST_LIST_SESSION_KEY, DOKKAI_PAGE_SIZES, DokkaiPaginatedResult, DokkaiStatusFilter (+1 more)

### Community 52 - "getDokkaiPassageBySlug"
Cohesion: 0.24
Nodes (9): 2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker, Extended Plan 17.8 (Awaiting User Approval), Findings, Proposed Plan (Awaiting User Approval), User Answer, DokkaiDetailPage(), Props, getDokkaiPassageBySlug() (+1 more)

### Community 53 - "AdminAudioField.tsx"
Cohesion: 0.25
Nodes (7): AudioStatus, DEFAULT_VOICE_OPTIONS, Props, SPEED_PRESETS, V3_TAGS, VoiceOption, VoicePreset

### Community 54 - "dashboard/dokkai/page.tsx"
Cohesion: 0.29
Nodes (4): AdminDokkaiPage(), DokkaiQ, DokkaiRow, EMPTY_DOC

### Community 55 - "normalizeDokkaiLimit"
Cohesion: 0.15
Nodes (23): dynamic, GET(), PATCH(), dynamic, GET(), isStaff(), POST(), dynamic (+15 more)

### Community 56 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.5, eslint, eslint-config-next

### Community 57 - "vocab/page.tsx"
Cohesion: 0.60
Nodes (4): dynamic, VocabExamPage(), VocabExamPractice(), getVocabExamCounts

### Community 58 - "2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`)"
Cohesion: 0.50
Nodes (4): 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`), Implementation Status & Completion Report, Proposed Plan & Questions, User Approval & Rationale

### Community 59 - "BottomNav"
Cohesion: 0.67
Nodes (4): 2026-11-28 — Login UX, Pointer Cursors, Standalone Burgundy Admin Portal, `/dashboard/kanji` CRUD, and Global `BIZ UDPGothic` Japanese Font, Implementation & Completion Report, Proposed Plan & User Request, BottomNav()

### Community 60 - "2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`)"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`), Audit Findings, Proposed Plan (Awaiting User Approval), User Approval

### Community 61 - "2026-11-29 — Proposed Plan: Dedicated Nested URLs for Every Exam & Quiz Page"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan: Dedicated Nested URLs for Every Exam & Quiz Page, Findings, Implementation & Completion Report, User Approval

### Community 62 - "JlptQuizHub.tsx"
Cohesion: 0.28
Nodes (6): JlptLevelQuizPage(), Props, Props, JlptQuizHub(), JLPT_QUIZ_LEVELS, parseJlptQuizLevel()

### Community 63 - "2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation), Findings, Order of work, User Approval (Updated 17.9)

### Community 64 - "2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment)"
Cohesion: 0.67
Nodes (3): 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment), Implementation & Completion Report, Proposed Plan & User Approval

### Community 65 - "2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`)"
Cohesion: 0.67
Nodes (3): 2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`), Implementation & Completion Report, Proposed Plan & User Request

### Community 66 - "next"
Cohesion: 0.13
Nodes (8): nextConfig, next, dynamic, POST(), SOURCES, QuizSource, config, proxy()

### Community 67 - "2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation"
Cohesion: 0.40
Nodes (6): 2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Root Cause, User Approval, GlobalQuizPage()

### Community 68 - "2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`"
Cohesion: 0.67
Nodes (3): 2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`, Implementation & Completion Report, Proposed Plan & User Request

### Community 70 - "2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits, Findings, Proposed Plan (Awaiting User Approval), User Approval (17.11)

### Community 72 - "2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls, Implementation & Completion Report, Implementation Plan, User Request & Approval

## Knowledge Gaps
- **26 isolated node(s):** `{ GET, POST }`, `RFC-4180`, `Progress Engine`, `User Model`, `KanjiPaham Brand Name` (+21 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 337 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `package.json`, `VocabExamSession.tsx`, `[subLevel]/quiz/page.tsx`, `DokkaiReader.tsx`, `dependencies`, `lucide-react`, `admin.ts`, `requireStaff`, `audio-storage.ts`, `auth`, `QuizRecap.tsx`, `parse/route.ts`, `exercises.ts`, `useToast`, `app/layout.tsx`, `kanji-csv.ts`, `kanji.ts`, `types.ts`, `getDokkaiPassageBySlug`, `normalizeDokkaiLimit`, `JlptQuizHub.tsx`?**
  _High betweenness centrality (0.189) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `requireStaff()` (e.g. with `Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa")` and `Findings`) actually correct?**
  _`requireStaff()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **What connects `{ GET, POST }`, `RFC-4180`, `Progress Engine` to the rest of the system?**
  _26 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1225296442687747 - nodes in this community are weakly interconnected._
- **Why does `Decision & Implementation Log` connect `Decision & Implementation Log` to `AdminKanjiVocabTab.tsx`, `audio-storage.ts`, `2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination`, `AdminAudioField`, `2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets`, `DokkaiPractice`, `app/layout.tsx`, `kanji-csv.ts`, `VocabExamQuestion`, `kanji.ts`, `getDokkaiPassageBySlug`, `2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`)`, `BottomNav`, `2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`)`, `2026-11-29 — Proposed Plan: Dedicated Nested URLs for Every Exam & Quiz Page`, `2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)`, `2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment)`, `2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`)`, `2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation`, `2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md``, `2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits`, `2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Should `AdminKanjiVocabTab.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14166666666666666 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `package.json`, `VocabExamSession.tsx`, `AdminKanjiVocabTab.tsx`, `AdminKanjiVocabTab.tsx`, `[subLevel]/quiz/page.tsx`, `DokkaiReader.tsx`, `dependencies`, `admin.ts`, `questions/page.tsx`, `auth`, `QuizRecap.tsx`, `useToast`, `app/layout.tsx`, `kanji.ts`, `types.ts`, `AdminAudioField.tsx`, `dashboard/dokkai/page.tsx`, `normalizeDokkaiLimit`, `JlptQuizHub.tsx`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._