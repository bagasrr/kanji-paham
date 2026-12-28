# Graph Report - web belajar kanji  (2026-12-28)

## Corpus Check
- 179 files · ~1,388,146 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 6, .ndjson 2, .example 1)

## Summary
- 1159 nodes · 2431 edges · 83 communities (62 shown, 21 thin omitted)
- Extraction: 91% EXTRACTED · 9% INFERRED · 0% AMBIGUOUS · INFERRED: 220 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1887d96d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- kanji.ts
- backup.ts
- quiz-history.ts
- QuizPage
- KanjiCsvModal.tsx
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
- DokkaiReader
- Decision & Implementation Log
- next
- ATTRIBUTION.md
- audio-storage.ts
- 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination
- kanji/page.tsx
- prisma.ts
- RadicalKanjiGrid.tsx
- KanjiEntry
- app/layout.tsx
- seed-exercises.ts
- KanjiCard
- seed-kanji.ts
- next-auth
- steps
- useToast
- react
- VocabExamSession.tsx
- attempts/route.ts
- AdminAudioField
- kanji-csv.ts
- 2026-11-29 — Proposed Plan: Dedicated Nested URLs for Every Exam & Quiz Page
- computeMissingReadings
- JlptQuizSession.tsx
- prisma.ts
- useToast
- 2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline
- AdminLevelsPage
- export/route.ts
- learn/page.tsx
- admin/kanji/route.ts
- 2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining)
- 2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs
- DokkaiPassage
- eslint.config.mjs
- error/page.tsx
- vercel.json
- types.ts
- 2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)
- VocabExamPractice.tsx
- KanaClient.tsx
- 2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)
- quiz.ts
- [subLevel]/page.tsx
- Implementation & Completion Report (18.7)
- 2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits
- 2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets

## God Nodes (most connected - your core abstractions)
1. `next` - 79 edges
2. `requireStaff()` - 61 edges
3. `Decision & Implementation Log` - 44 edges
4. `lucide-react` - 44 edges
5. `auth` - 43 edges
6. `react` - 39 edges
7. `useLanguage()` - 34 edges
8. `prisma` - 34 edges
9. `useToast()` - 27 edges
10. `normalizeDokkaiLimit()` - 22 edges

## Surprising Connections (you probably didn't know these)
- `Target & Configuration Check` --references--> `DokkaiPassage`  [INFERRED]
  log.md → src/lib/types.ts
- `Implementation & Completion Report` --references--> `queryDokkaiPassages()`  [INFERRED]
  log.md → src/lib/exercises.ts
- `Findings (Audit Kode Saat Ini)` --references--> `DokkaiPassage`  [INFERRED]
  log.md → src/lib/types.ts
- `Findings (Extended)` --references--> `DokkaiPassage`  [INFERRED]
  log.md → src/lib/types.ts
- `Implementation & Completion Report` --references--> `DokkaiPassage`  [INFERRED]
  log.md → src/lib/types.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **KanjiPaham Core Learning & Assessment Loop** — readme_kana_module, readme_kanji_curriculum, readme_kanjicard, readme_quiz_system, readme_weak_kanji_tracker [EXTRACTED 1.00]
- **KanjiPaham Authentication & Security Architecture** — docs_security_password_policy, docs_security_auth_flow, docs_security_api_protection, docs_task_oauth_password_gate, readme_multi_role_auth [INFERRED 0.95]
- **KanjiPaham Data & Localization Pipeline** — docs_architecture_kanji_data_source, docs_architecture_kanjivg_hex_convention, docs_task_jaisho_localization, docs_task_hybrid_kanji_fetching, readme_model_kanji [INFERRED 0.95]

## Communities (83 total, 21 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, prisma@^5.22.0, tailwindcss@^4, @tailwindcss/postcss@^4, tsx@^4.23.13, @types/bcryptjs@^2.4.6, @types/node@^20, @types/react@^19 (+14 more)

### Community 1 - "kanji.ts"
Cohesion: 0.12
Nodes (25): dynamic, GET(), dynamic, GET(), dynamic, GET(), LevelPage(), getSubLevelTitle() (+17 more)

### Community 2 - "backup.ts"
Cohesion: 0.10
Nodes (27): dynamic, GET(), VALID_SCOPES, dynamic, GET(), AdminBackupPage(), handleDownloadAudioZip(), handleDownloadDatabase() (+19 more)

### Community 3 - "quiz-history.ts"
Cohesion: 0.24
Nodes (9): goNext(), FilterMode, Props, goNext(), getOrCreateGuestId(), GUEST_ID_STORAGE_KEY, QuizAnswerRecord, QuizAttemptPayload (+1 more)

### Community 4 - "QuizPage"
Cohesion: 0.16
Nodes (14): AnswerState, Mode, QuizHeader(), QuizPage(), goMCQNext(), nextCard(), persistSubLevelAttempt(), startFlashcard() (+6 more)

### Community 5 - "KanjiCsvModal.tsx"
Cohesion: 0.12
Nodes (23): 2026-11-29 — Backlog Feature Proposal 18.1: Kanji & Nested Vocab CSV Export + Safe Merge/Upsert Import, 2026-11-30 — Task 18.4: Sub-Level Range Export (`subLevelFrom`–`subLevelTo`), Fix Dev Server 404, & Verification, 2026-12-16 — Task 19.2: Async Kanji CSV Import & Status Banner Above Table Head, Backlog 18.1 Clarifications (User Decisions Recorded), Context, Findings & Continuation Context, Implementation & Completion Report (17.11), Implementation & Completion Report (18.1 & AGENTS.md Rule 14) (+15 more)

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
Cohesion: 0.08
Nodes (29): 2026-12-16 — Proposed Plan 19.1: Align Page Skeletons (`loading.tsx` & Client Loading States) With Rendered UI, Audit Findings, Follow-up Fix (19.1b — Admin Portal Entry & Sub-Route Skeleton Alignment), Implementation & Completion Report (19.1), Proposed Implementation Plan, Question for User Confirmation, User Approval (19.1), AdminApplicationsLoading() (+21 more)

### Community 13 - "POST /api/auth/register"
Cohesion: 0.29
Nodes (5): Progress Engine, POST /api/auth/register, GET / POST /api/user/progress, User Model, UserProgress Model

### Community 14 - "KanjiPaham App Icon (src/app/icon.png)"
Cohesion: 0.33
Nodes (7): KanjiPaham App Icon (src/app/icon.png), Japanese Motifs (Rising Sun, Pagoda, Mount Fuji, Sakura), Open Book Displaying Kanji (漢字), KanjiPaham Brand Name, Shiba Inu Mascot Wearing Hachimaki, Indonesian Tagline: Kanji Jadi Lebih Mudah, Japanese Tagline: 学んで、もっとわかる

### Community 16 - "POST /api/user/quiz-result"
Cohesion: 0.67
Nodes (3): POST /api/user/quiz-result, QuizResult Model, WeakKanji Model

### Community 25 - "DokkaiReader"
Cohesion: 0.19
Nodes (11): 2026-12-05 — Analisis & Rencana Optimasi Query / Lazy Fetch (`/learn`, `/quiz/dokkai`, `/learn/radicals`), Findings (Audit Kode Saat Ini), Implementation & Completion Report (18.6), Proposed Plan (Awaiting User Approval), User Approval (18.6), User Feedback & Clarification Round, DokkaiReader(), markDone() (+3 more)

### Community 26 - "Decision & Implementation Log"
Cohesion: 0.10
Nodes (19): 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`), 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment), 2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`, 2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic`, 2026-11-29 — Task 17.10: Enable Row Level Security (RLS) on All Remaining Public Tables, 2026-12-14 — Review & Cleanup: Remove Redundant Kanji Header Audio Button (`KanjiCard.tsx`), Decision & Implementation Log, Findings & Approval (+11 more)

### Community 27 - "next"
Cohesion: 0.08
Nodes (33): dynamic, GET(), DELETE(), dynamic, PATCH(), POST(), VocabPayload, dynamic (+25 more)

### Community 29 - "audio-storage.ts"
Cohesion: 0.06
Nodes (40): 2026-11-28 — ElevenLabs CLI Onboarding & Official SDK Integration (`@elevenlabs/elevenlabs-js`), 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket, 2026-11-29 — Proposed Plan: Dual ElevenLabs Voice Presets (`Cewek` & `Cowok`) + Selector UI, 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`), 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`, Findings, Findings, Findings & Proposed Action (+32 more)

### Community 30 - "2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Root-Cause Analysis, User Approval

### Community 31 - "kanji/page.tsx"
Cohesion: 0.10
Nodes (14): AdminKanjiPage(), handleSave(), AdminKanjiRow, EMPTY_FORM, KanjiFormState, LevelOption, SoundHookItem, splitCsv() (+6 more)

### Community 32 - "prisma.ts"
Cohesion: 0.08
Nodes (28): nextConfig, bcryptjs, next, dynamic, PATCH(), dynamic, POST(), dynamic (+20 more)

### Community 33 - "RadicalKanjiGrid.tsx"
Cohesion: 0.22
Nodes (13): dynamic, RadicalsPage(), RadicalDetailPage(), LEVEL_BADGE_COLORS, Props, RadicalKanjiGrid(), Props, RadicalsBrowser() (+5 more)

### Community 34 - "KanjiEntry"
Cohesion: 0.27
Nodes (8): dynamic, GET(), dynamic, GET(), Props, getVocabExamQuestions, shuffle(), KanjiEntry

### Community 35 - "app/layout.tsx"
Cohesion: 0.10
Nodes (23): 2026-11-28 — Login UX, Pointer Cursors, Standalone Burgundy Admin Portal, `/dashboard/kanji` CRUD, and Global `BIZ UDPGothic` Japanese Font, 2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers, Diagnostic Findings, Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Proposed Plan & User Request, User Approval (+15 more)

### Community 36 - "seed-exercises.ts"
Cohesion: 0.09
Nodes (28): DATA_DIR, downloadSvg(), KanjiEntry, loadEntries(), main(), sleep(), SVG_DIR, main() (+20 more)

### Community 37 - "KanjiCard"
Cohesion: 0.26
Nodes (10): 2026-11-27 — Dokkai Kanji Reference (New Tab) & Japanese Radicals Circle Browser (`/learn/radicals`), Implementation & Completion Report, Proposed Plan & User Approval, KanjiDetailPage(), RadicalKanjiDetailPage(), KanjiCard(), KanjiNavigation(), getKanjiDetailLight (+2 more)

### Community 38 - "seed-kanji.ts"
Cohesion: 0.12
Nodes (20): args, convertToKatakana(), fetchJson(), filterByJlpt(), JaishoKanjiLine, JaishoVocabLine, levelArg, loadJaishoDictionaries() (+12 more)

### Community 39 - "next-auth"
Cohesion: 0.50
Nodes (3): next-auth@^5.0.0-beta.32, next-auth, next-auth

### Community 40 - "steps"
Cohesion: 0.08
Nodes (25): concurrency, cancel-in-progress, group, name, runs-on, steps, VERCEL_ORG_ID, VERCEL_PROJECT_ID (+17 more)

### Community 41 - "useToast"
Cohesion: 0.10
Nodes (21): 2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls, Implementation & Completion Report, Implementation Plan, User Request & Approval, ApplicationRow, ApplicationsDashboardPage(), AdminDokkaiPage(), DokkaiQ (+13 more)

### Community 42 - "react"
Cohesion: 0.17
Nodes (12): react, SetPasswordPage(), GitHubIcon(), InfoPage(), InstagramIcon(), LinkedInIcon(), Props, Language (+4 more)

### Community 44 - "VocabExamSession.tsx"
Cohesion: 0.15
Nodes (16): 2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`), Implementation & Completion Report, Proposed Plan & User Request, Props, VALID_MODES, VocabExamModePage(), MondaiInstruction(), Props (+8 more)

### Community 45 - "attempts/route.ts"
Cohesion: 0.29
Nodes (4): dynamic, POST(), SOURCES, QuizSource

### Community 47 - "AdminAudioField"
Cohesion: 0.12
Nodes (17): 2026-11-29 — Proposed Plan & Approval: Upgrade `AdminAudioField` with ElevenLabs v3 Script Editor, Tag Chips, Speed Selector, & AI Prompt Copy, Implementation & Completion Report, Implementation Plan, User Request & Approval, AdminAudioField(), handleCopyAiPrompt(), handleElevenLabsGenerate(), insertTag() (+9 more)

### Community 48 - "kanji-csv.ts"
Cohesion: 0.17
Nodes (18): RFC-4180, Implementation & Completion Report (18.2), MnemonicKanjiCard, escapeCsvCell(), KANJI_CSV_HEADERS, KanjiCsvMergeOperation, KanjiCsvPlanResult, KanjiCsvRecord (+10 more)

### Community 50 - "2026-11-29 — Proposed Plan: Dedicated Nested URLs for Every Exam & Quiz Page"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Dedicated Nested URLs for Every Exam & Quiz Page, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval

### Community 51 - "computeMissingReadings"
Cohesion: 0.13
Nodes (22): 2026-12-14 — Proposed Plan 18.8: Rules Confirmation & Pilot Bilingual Kanji/Vocab Enrichment for N3 Sub-Level 16, 2026-12-14 — Proposed Plan 18.9: Full Bilingual Enrichment for All Remaining N3 Sub-Levels (1–37, excluding completed 16), Findings (Live N3 Audit — `367` Kanji across `37` Sub-Levels), Findings (N3 Sub-Level 16 — `subLevelId = 41`, `10` Kanji), Implementation & Completion Report (18.8), Implementation & Completion Report (18.9 — Batch 1: N3 Sub-Levels 1–12), Implementation & Completion Report (18.9 — Batch 2: N3 Sub-Levels 13–24, excluding 16), Implementation & Completion Report (18.9 — Batch 3a: N3 Sub-Levels 25–30) (+14 more)

### Community 52 - "JlptQuizSession.tsx"
Cohesion: 0.21
Nodes (11): 2026-11-27 — Ponytail Audit Cleanup, Implementation & Completion Report, Proposed Plan & User Approval, AnswerState, JLPTQuestion, JlptQuizSession(), Props, renderUnderlinedPrompt() (+3 more)

### Community 53 - "prisma.ts"
Cohesion: 0.12
Nodes (16): @prisma/client, DELETE(), dynamic, PATCH(), QuestionInput, dynamic, POST(), QuestionInput (+8 more)

### Community 54 - "useToast"
Cohesion: 0.12
Nodes (17): lucide-react, LoginForm(), handleSubmit(), LoginPage(), RegisterPage(), KanjiSummaryItem, LevelRow, SubLevelRow (+9 more)

### Community 55 - "2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline"
Cohesion: 0.40
Nodes (5): 2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline, Findings, Implementation & Completion Report (18.3), Proposed Plan & Questions Asked, User Approval (18.3)

### Community 56 - "AdminLevelsPage"
Cohesion: 0.20
Nodes (3): AdminLevelsPage(), handlePullIntoCurrent(), handleSearchPull()

### Community 57 - "export/route.ts"
Cohesion: 0.50
Nodes (4): Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa"), dynamic, GET(), serializeKanjiCsv()

### Community 58 - "learn/page.tsx"
Cohesion: 0.50
Nodes (4): dynamic, LearnPage(), LEVEL_STYLES, getLevels

### Community 59 - "admin/kanji/route.ts"
Cohesion: 0.19
Nodes (15): DELETE(), dynamic, GET(), PATCH(), chunkArray(), dynamic, POST(), runInBatches() (+7 more)

### Community 60 - "2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining)"
Cohesion: 0.40
Nodes (5): 2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining), Findings, Implementation & Completion Report (18.5), Proposed Plan (Awaiting User Approval), User Approval (18.5)

### Community 61 - "2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs"
Cohesion: 0.50
Nodes (4): 2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs, Findings, Implementation & Completion Report, Proposed Plan & User Approval

### Community 62 - "DokkaiPassage"
Cohesion: 0.18
Nodes (20): 2026-11-28 — Proposed Plan: Admin Content CMS (Vocab, Mnemonic, Dokkai, Quiz) & Hybrid Audio (Manual Upload + Supabase Storage), 2026-11-29 — Proposed Plan 18.2: Dual EN + ID Meaning/Explanation Columns Across All Tables, Admin Forms & CSV Export/Import, 2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`), 2026-12-16 — Task 19.3 (Proposal): Admin Data & Voice Backup (`/dashboard/backup`), Audit Findings, Findings, Implementation & Completion Report (17.10), Implementation & Completion Report (19.3) (+12 more)

### Community 64 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.5, eslint, eslint-config-next

### Community 70 - "vercel.json"
Cohesion: 0.50
Nodes (3): git, deploymentEnabled, $schema

### Community 72 - "types.ts"
Cohesion: 0.06
Nodes (56): 2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker, 2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props, Extended Plan 17.8 (Awaiting User Approval), Findings, Findings, Implementation & Completion Report (18.7), Implementation & Completion Report, Proposed Plan (Awaiting User Approval) (+48 more)

### Community 77 - "2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`), Findings (from `.next/dev/logs/next-development.log`), Implementation & Completion Report (Fix CSV Merge Commit Transaction Timeout), Proposed Plan (Awaiting User Approval), User Approval (Fix CSV Merge Commit Transaction Timeout)

### Community 79 - "VocabExamPractice.tsx"
Cohesion: 0.36
Nodes (6): dynamic, VocabExamPage(), Props, VocabExamPractice(), VocabExamMode, getVocabExamCounts

### Community 80 - "KanaClient.tsx"
Cohesion: 0.08
Nodes (34): 2026-12-28 — Proposed Plan: Complete `/kana` Dataset (Dakuten, Handakuten, Yōon, Extended Katakana) & Grid UI, expandRows(), generate(), HIRAGANA_ROWS, KATAKANA_ROWS, RawCell, RawRow, SVG_DIR (+26 more)

### Community 82 - "2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)"
Cohesion: 0.33
Nodes (6): 2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation), Findings, Implementation & Completion Report (17.7, 17.8, 17.9), Order of work, Proposed Plan (Awaiting User Approval), User Approval (Updated 17.9)

### Community 84 - "quiz.ts"
Cohesion: 0.20
Nodes (12): 2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Root Cause, User Approval, JlptLevelQuizPage(), Props, GlobalQuizPage() (+4 more)

### Community 85 - "[subLevel]/page.tsx"
Cohesion: 0.53
Nodes (4): SubLevelPage(), KanjiMeaning(), Props, getSubLevelMeta

### Community 89 - "Implementation & Completion Report (18.7)"
Cohesion: 0.67
Nodes (3): 2026-12-14 — Proposed Plan 18.7: Bilingual Dokkai (`title_id` & `translation_id`), Unfinished-First / `createdAt DESC` Ordering, & Sublevel Quiz UI Fix, Findings (Extended), User Approval (18.7)

### Community 92 - "2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits, Findings, Proposed Plan (Awaiting User Approval), User Approval (17.11)

### Community 94 - "2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets"
Cohesion: 0.50
Nodes (4): 2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets, Implementation & Completion Report, Proposed Plan & User Request, Research & Decisions

## Knowledge Gaps
- **26 isolated node(s):** `{ GET, POST }`, `RFC-4180`, `Progress Engine`, `User Model`, `KanjiPaham Brand Name` (+21 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 442 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `prisma.ts` to `package.json`, `kanji.ts`, `backup.ts`, `QuizPage`, `dependencies`, `Skeletons.tsx`, `next`, `audio-storage.ts`, `RadicalKanjiGrid.tsx`, `KanjiEntry`, `app/layout.tsx`, `KanjiCard`, `react`, `VocabExamSession.tsx`, `attempts/route.ts`, `JlptQuizSession.tsx`, `prisma.ts`, `useToast`, `export/route.ts`, `learn/page.tsx`, `admin/kanji/route.ts`, `error/page.tsx`, `types.ts`, `VocabExamPractice.tsx`, `quiz.ts`, `[subLevel]/page.tsx`?**
  _High betweenness centrality (0.165) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `requireStaff()` (e.g. with `Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa")` and `Findings`) actually correct?**
  _`requireStaff()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **What connects `{ GET, POST }`, `RFC-4180`, `Progress Engine` to the rest of the system?**
  _26 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1225296442687747 - nodes in this community are weakly interconnected._
- **Why does `Decision & Implementation Log` connect `Decision & Implementation Log` to `KanjiCsvModal.tsx`, `Skeletons.tsx`, `DokkaiReader`, `audio-storage.ts`, `2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination`, `app/layout.tsx`, `KanjiCard`, `useToast`, `VocabExamSession.tsx`, `AdminAudioField`, `2026-11-29 — Proposed Plan: Dedicated Nested URLs for Every Exam & Quiz Page`, `computeMissingReadings`, `JlptQuizSession.tsx`, `2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline`, `2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining)`, `2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs`, `DokkaiPassage`, `types.ts`, `2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)`, `KanaClient.tsx`, `2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)`, `quiz.ts`, `Implementation & Completion Report (18.7)`, `2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits`, `2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets`?**
  _High betweenness centrality (0.122) - this node is a cross-community bridge._
- **Should `kanji.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11827956989247312 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `useToast` to `package.json`, `kanji.ts`, `backup.ts`, `quiz-history.ts`, `QuizPage`, `KanjiCsvModal.tsx`, `dependencies`, `Skeletons.tsx`, `next`, `kanji/page.tsx`, `prisma.ts`, `RadicalKanjiGrid.tsx`, `app/layout.tsx`, `KanjiCard`, `useToast`, `react`, `VocabExamSession.tsx`, `AdminAudioField`, `JlptQuizSession.tsx`, `learn/page.tsx`, `error/page.tsx`, `types.ts`, `VocabExamPractice.tsx`, `KanaClient.tsx`, `quiz.ts`, `[subLevel]/page.tsx`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._