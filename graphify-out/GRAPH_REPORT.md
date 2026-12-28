# Graph Report - web belajar kanji  (2026-12-28)

## Corpus Check
- 188 files · ~1,397,711 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 6, .ndjson 2, .example 1)

## Summary
- 1220 nodes · 2597 edges · 90 communities (68 shown, 22 thin omitted)
- Extraction: 91% EXTRACTED · 9% INFERRED · 0% AMBIGUOUS · INFERRED: 240 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `223a7c34`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- kanji.ts
- backup.ts
- [subLevel]/quiz/page.tsx
- JlptQuizSession.tsx
- 2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`)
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
- exercises.ts
- seed-kanji.ts
- prisma.ts
- RadicalKanjiGrid.tsx
- saveQuizAttempt
- app/layout.tsx
- seed-kanji.ts
- KanjiCard
- KanaQuizClient.tsx
- next-auth
- steps
- dashboard/dokkai/page.tsx
- KanjiCsvModal
- computeMissingReadings
- QuizSessionSkeleton
- AdminAudioField
- kanji-csv.ts
- kanji/page.tsx
- useLanguage
- 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`)
- prisma.ts
- lucide-react
- 2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline
- AdminLevelsPage
- Findings (Audit Kode Saat Ini)
- next
- admin/kanji/route.ts
- 2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining)
- 2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)
- DokkaiPassage
- eslint.config.mjs
- admin.ts
- 2026-12-28 — Proposed Plan (19.8): Hide Kana / Romaji-Only Recall Mode in `/kana/write`
- import/route.ts
- vercel.json
- attempts/route.ts
- JlptQuizHub.tsx
- 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)
- 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination
- dokkai/[id]/route.ts
- 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket
- KanaClient.tsx
- 2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)
- learn/page.tsx
- 2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs
- [subLevel]/page.tsx
- 2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits
- 2026-12-14 — Review & Cleanup: Remove Redundant Kanji Header Audio Button (`KanjiCard.tsx`)

## God Nodes (most connected - your core abstractions)
1. `next` - 82 edges
2. `requireStaff()` - 61 edges
3. `Decision & Implementation Log` - 48 edges
4. `lucide-react` - 48 edges
5. `auth` - 45 edges
6. `useLanguage()` - 44 edges
7. `react` - 43 edges
8. `prisma` - 35 edges
9. `useToast()` - 27 edges
10. `normalizeDokkaiLimit()` - 22 edges

## Surprising Connections (you probably didn't know these)
- `Implementation & Completion Report` --references--> `MondaiInstruction()`  [INFERRED]
  log.md → src/components/MondaiInstruction.tsx
- `Implementation & Completion Report` --references--> `QuizMode`  [INFERRED]
  log.md → src/components/KanaQuizClient.tsx
- `Implementation & Completion Report` --references--> `queryDokkaiPassages()`  [INFERRED]
  log.md → src/lib/exercises.ts
- `Proposed Plan (Awaiting User Approval)` --references--> `VocabExamQuestion`  [INFERRED]
  log.md → src/lib/types.ts
- `Target & Configuration Check` --references--> `DokkaiPassage`  [INFERRED]
  log.md → src/lib/types.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **KanjiPaham Core Learning & Assessment Loop** — readme_kana_module, readme_kanji_curriculum, readme_kanjicard, readme_quiz_system, readme_weak_kanji_tracker [EXTRACTED 1.00]
- **KanjiPaham Authentication & Security Architecture** — docs_security_password_policy, docs_security_auth_flow, docs_security_api_protection, docs_task_oauth_password_gate, readme_multi_role_auth [INFERRED 0.95]
- **KanjiPaham Data & Localization Pipeline** — docs_architecture_kanji_data_source, docs_architecture_kanjivg_hex_convention, docs_task_jaisho_localization, docs_task_hybrid_kanji_fetching, readme_model_kanji [INFERRED 0.95]

## Communities (90 total, 22 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, prisma@^5.22.0, tailwindcss@^4, @tailwindcss/postcss@^4, tsx@^4.23.13, @types/bcryptjs@^2.4.6, @types/node@^20, @types/react@^19 (+14 more)

### Community 1 - "kanji.ts"
Cohesion: 0.12
Nodes (24): dynamic, GET(), dynamic, GET(), getSubLevelTitle(), N5_CATEGORIES, DEFAULT_LEVELS, getKanjiByLevel (+16 more)

### Community 2 - "backup.ts"
Cohesion: 0.11
Nodes (26): dynamic, GET(), dynamic, GET(), VALID_SCOPES, AdminBackupPage(), handleDownloadAudioZip(), handleDownloadDatabase() (+18 more)

### Community 3 - "[subLevel]/quiz/page.tsx"
Cohesion: 0.15
Nodes (20): Implementation & Completion Report, AnswerState, Mode, QuizHeader(), QuizPage(), goMCQNext(), nextCard(), persistSubLevelAttempt() (+12 more)

### Community 4 - "JlptQuizSession.tsx"
Cohesion: 0.14
Nodes (15): 2026-11-29 — Proposed Plan: Dedicated Nested URLs for Every Exam & Quiz Page, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval, JlptLevelQuizPage(), Props, AnswerState (+7 more)

### Community 5 - "2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`)"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`), Audit Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval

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
Cohesion: 0.11
Nodes (20): 2026-12-16 — Proposed Plan 19.1: Align Page Skeletons (`loading.tsx` & Client Loading States) With Rendered UI, Audit Findings, Implementation & Completion Report (19.1), Proposed Implementation Plan, Question for User Confirmation, User Approval (19.1), AdminApplicationsLoading(), BackupLoading() (+12 more)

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
Cohesion: 0.15
Nodes (15): Props, VALID_MODES, VocabExamModePage(), dynamic, VocabExamPage(), Props, VocabExamPractice(), AnswerState (+7 more)

### Community 26 - "Decision & Implementation Log"
Cohesion: 0.07
Nodes (29): 2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets, 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment), 2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`), 2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`, 2026-11-27 — Ponytail Audit Cleanup, 2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic`, 2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls, 2026-11-29 — Task 17.10: Enable Row Level Security (RLS) on All Remaining Public Tables (+21 more)

### Community 27 - "next"
Cohesion: 0.09
Nodes (26): POST(), DELETE(), dynamic, PATCH(), POST(), VocabPayload, dynamic, GET() (+18 more)

### Community 29 - "audio-storage.ts"
Cohesion: 0.12
Nodes (26): 2026-11-28 — ElevenLabs CLI Onboarding & Official SDK Integration (`@elevenlabs/elevenlabs-js`), 2026-11-29 — Proposed Plan: Dual ElevenLabs Voice Presets (`Cewek` & `Cowok`) + Selector UI, 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`, Findings, Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Proposed Plan (Awaiting User Approval) (+18 more)

### Community 30 - "exercises.ts"
Cohesion: 0.06
Nodes (62): 2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker, 2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props, Extended Plan 17.8 (Awaiting User Approval), Findings, Findings, Implementation & Completion Report (18.7), Implementation & Completion Report, Proposed Plan (Awaiting User Approval) (+54 more)

### Community 31 - "seed-kanji.ts"
Cohesion: 0.12
Nodes (20): args, convertToKatakana(), fetchJson(), filterByJlpt(), JaishoKanjiLine, JaishoVocabLine, levelArg, loadJaishoDictionaries() (+12 more)

### Community 32 - "prisma.ts"
Cohesion: 0.10
Nodes (25): dynamic, PATCH(), dynamic, POST(), dynamic, POST(), dynamic, POST() (+17 more)

### Community 33 - "RadicalKanjiGrid.tsx"
Cohesion: 0.22
Nodes (12): dynamic, RadicalsPage(), RadicalDetailPage(), LEVEL_BADGE_COLORS, Props, RadicalKanjiGrid(), Props, RadicalsBrowser() (+4 more)

### Community 34 - "saveQuizAttempt"
Cohesion: 0.24
Nodes (9): goNext(), FilterMode, Props, goNext(), getOrCreateGuestId(), GUEST_ID_STORAGE_KEY, QuizAnswerRecord, QuizAttemptPayload (+1 more)

### Community 35 - "app/layout.tsx"
Cohesion: 0.08
Nodes (29): 2026-11-28 — Login UX, Pointer Cursors, Standalone Burgundy Admin Portal, `/dashboard/kanji` CRUD, and Global `BIZ UDPGothic` Japanese Font, 2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers, Diagnostic Findings, Follow-up Fix (19.1b — Admin Portal Entry & Sub-Route Skeleton Alignment), Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Proposed Plan & User Request (+21 more)

### Community 36 - "seed-kanji.ts"
Cohesion: 0.09
Nodes (28): DATA_DIR, downloadSvg(), KanjiEntry, loadEntries(), main(), sleep(), SVG_DIR, main() (+20 more)

### Community 37 - "KanjiCard"
Cohesion: 0.20
Nodes (13): 2026-11-27 — Dokkai Kanji Reference (New Tab) & Japanese Radicals Circle Browser (`/learn/radicals`), Implementation & Completion Report, Proposed Plan & User Approval, KanjiDetailPage(), RadicalKanjiDetailPage(), KanjiCard(), KanjiNavigation(), Props (+5 more)

### Community 38 - "KanaQuizClient.tsx"
Cohesion: 0.14
Nodes (20): dynamic, GET(), dynamic, GET(), buildQuestions(), COPY, displayRomaji(), formatModeLabel() (+12 more)

### Community 39 - "next-auth"
Cohesion: 0.50
Nodes (3): next-auth@^5.0.0-beta.32, next-auth, next-auth

### Community 40 - "steps"
Cohesion: 0.08
Nodes (25): concurrency, cancel-in-progress, group, name, runs-on, steps, VERCEL_ORG_ID, VERCEL_PROJECT_ID (+17 more)

### Community 41 - "dashboard/dokkai/page.tsx"
Cohesion: 0.11
Nodes (18): Implementation & Completion Report, ApplicationRow, ApplicationsDashboardPage(), AdminDokkaiPage(), DokkaiQ, DokkaiRow, EMPTY_DOC, QuestionBankRow (+10 more)

### Community 42 - "KanjiCsvModal"
Cohesion: 0.19
Nodes (15): 2026-11-29 — Backlog Feature Proposal 18.1: Kanji & Nested Vocab CSV Export + Safe Merge/Upsert Import, 2026-11-30 — Task 18.4: Sub-Level Range Export (`subLevelFrom`–`subLevelTo`), Fix Dev Server 404, & Verification, Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa"), Backlog 18.1 Clarifications (User Decisions Recorded), Context, Findings & Continuation Context, Implementation & Completion Report (17.11), Implementation & Completion Report (18.1 & AGENTS.md Rule 14) (+7 more)

### Community 44 - "computeMissingReadings"
Cohesion: 0.14
Nodes (20): 2026-12-14 — Proposed Plan 18.8: Rules Confirmation & Pilot Bilingual Kanji/Vocab Enrichment for N3 Sub-Level 16, 2026-12-14 — Proposed Plan 18.9: Full Bilingual Enrichment for All Remaining N3 Sub-Levels (1–37, excluding completed 16), Findings (Live N3 Audit — `367` Kanji across `37` Sub-Levels), Findings (N3 Sub-Level 16 — `subLevelId = 41`, `10` Kanji), Implementation & Completion Report (18.8), Implementation & Completion Report (18.9 — Batch 1: N3 Sub-Levels 1–12), Implementation & Completion Report (18.9 — Batch 2: N3 Sub-Levels 13–24, excluding 16), Implementation & Completion Report (18.9 — Batch 3a: N3 Sub-Levels 25–30) (+12 more)

### Community 45 - "QuizSessionSkeleton"
Cohesion: 0.60
Nodes (3): JlptQuizLoading(), VocabExamSessionLoading(), QuizSessionSkeleton()

### Community 47 - "AdminAudioField"
Cohesion: 0.09
Nodes (21): 2026-11-29 — Proposed Plan & Approval: Upgrade `AdminAudioField` with ElevenLabs v3 Script Editor, Tag Chips, Speed Selector, & AI Prompt Copy, Findings, Implementation & Completion Report, Implementation Plan, User Request & Approval, AdminAudioField(), handleCopyAiPrompt(), handleElevenLabsGenerate() (+13 more)

### Community 48 - "kanji-csv.ts"
Cohesion: 0.13
Nodes (23): RFC-4180, Implementation & Completion Report (18.2), MnemonicKanjiCard, dynamic, GET(), buildReadingMatchCandidates(), escapeCsvCell(), KANJI_CSV_HEADERS (+15 more)

### Community 50 - "kanji/page.tsx"
Cohesion: 0.07
Nodes (23): 2026-12-16 — Task 19.2: Async Kanji CSV Import & Status Banner Above Table Head, Implementation & Completion Report (19.2), AdminKanjiPage(), handleSave(), AdminKanjiRow, EMPTY_FORM, KanjiFormState, LevelOption (+15 more)

### Community 51 - "useLanguage"
Cohesion: 0.16
Nodes (18): 2026-12-28 — Proposed Plan: Unified Animated Kanji Stroke Hero in `KanjiCard`, Follow-up Fix (19.6b — Sticky `Panduan` & `Nomor` Toggles in `/kana/write`), Implementation & Completion Report (19.7), COPY, KanaWritingCanvas(), Point, Props, COPY (+10 more)

### Community 52 - "2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`)"
Cohesion: 0.50
Nodes (4): 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`), Implementation Status & Completion Report, Proposed Plan & Questions, User Approval & Rationale

### Community 53 - "prisma.ts"
Cohesion: 0.17
Nodes (7): bcryptjs, dynamic, POST(), dynamic, dynamic, POST(), globalForPrisma

### Community 54 - "lucide-react"
Cohesion: 0.10
Nodes (23): lucide-react, react, AuthErrorContent(), AuthErrorPage(), LoginForm(), handleSubmit(), LoginPage(), RegisterPage() (+15 more)

### Community 55 - "2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline"
Cohesion: 0.40
Nodes (5): 2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline, Findings, Implementation & Completion Report (18.3), Proposed Plan & Questions Asked, User Approval (18.3)

### Community 56 - "AdminLevelsPage"
Cohesion: 0.20
Nodes (3): AdminLevelsPage(), handlePullIntoCurrent(), handleSearchPull()

### Community 57 - "Findings (Audit Kode Saat Ini)"
Cohesion: 0.22
Nodes (10): 2026-12-05 — Analisis & Rencana Optimasi Query / Lazy Fetch (`/learn`, `/quiz/dokkai`, `/learn/radicals`), Findings (Audit Kode Saat Ini), Implementation & Completion Report (18.6), Proposed Plan (Awaiting User Approval), User Approval (18.6), User Feedback & Clarification Round, dynamic, GET() (+2 more)

### Community 58 - "next"
Cohesion: 0.18
Nodes (6): nextConfig, next, dynamic, POST(), config, proxy()

### Community 59 - "admin/kanji/route.ts"
Cohesion: 0.24
Nodes (10): DELETE(), dynamic, GET(), PATCH(), dynamic, GET(), isStaff(), POST() (+2 more)

### Community 60 - "2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining)"
Cohesion: 0.40
Nodes (5): 2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining), Findings, Implementation & Completion Report (18.5), Proposed Plan (Awaiting User Approval), User Approval (18.5)

### Community 61 - "2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)"
Cohesion: 0.25
Nodes (8): 2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`), Findings (from `.next/dev/logs/next-development.log`), Implementation & Completion Report (Fix CSV Merge Commit Transaction Timeout), Proposed Plan (Awaiting User Approval), User Approval (Fix CSV Merge Commit Transaction Timeout), handleCommitImport(), handleFileSelect(), parseJsonSafe()

### Community 62 - "DokkaiPassage"
Cohesion: 0.27
Nodes (16): 2026-11-28 — Proposed Plan: Admin Content CMS (Vocab, Mnemonic, Dokkai, Quiz) & Hybrid Audio (Manual Upload + Supabase Storage), 2026-11-29 — Proposed Plan 18.2: Dual EN + ID Meaning/Explanation Columns Across All Tables, Admin Forms & CSV Export/Import, 2026-12-16 — Task 19.3 (Proposal): Admin Data & Voice Backup (`/dashboard/backup`), Findings, Implementation & Completion Report, Implementation & Completion Report (17.10), Implementation & Completion Report (19.3), Implementation & Completion Report (+8 more)

### Community 64 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.5, eslint, eslint-config-next

### Community 66 - "admin.ts"
Cohesion: 0.22
Nodes (9): dynamic, GET(), dynamic, PATCH(), DashboardPage(), dynamic, getAdminDashboardCounts, getPendingApplicationsCount (+1 more)

### Community 67 - "2026-12-28 — Proposed Plan (19.8): Hide Kana / Romaji-Only Recall Mode in `/kana/write`"
Cohesion: 0.33
Nodes (6): 2026-12-28 — Proposed Plan (19.8): Hide Kana / Romaji-Only Recall Mode in `/kana/write`, Findings (Current Behavior in `src/components/KanaWriteClient.tsx` & `src/components/KanaWritingCanvas.tsx`), Implementation & Completion Report (19.8), Proposed Plan (Awaiting User Approval), User Approval (19.8 — 2026-12-28), User Feedback

### Community 68 - "import/route.ts"
Cohesion: 0.60
Nodes (5): chunkArray(), dynamic, POST(), runInBatches(), parseKanjiCsv()

### Community 70 - "vercel.json"
Cohesion: 0.50
Nodes (3): git, deploymentEnabled, $schema

### Community 71 - "attempts/route.ts"
Cohesion: 0.33
Nodes (3): dynamic, POST(), SOURCES

### Community 72 - "JlptQuizHub.tsx"
Cohesion: 0.24
Nodes (9): 2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Root Cause, User Approval, GlobalQuizPage(), Props, JlptQuizHub() (+1 more)

### Community 76 - "2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`), Implementation & Completion Report, Proposed Action (Awaiting User Confirmation), Target & Configuration Check, User Approval

### Community 77 - "2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Root-Cause Analysis, User Approval

### Community 78 - "dokkai/[id]/route.ts"
Cohesion: 0.40
Nodes (4): DELETE(), dynamic, PATCH(), QuestionInput

### Community 79 - "2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket, Findings & Proposed Action, Implementation & Completion Report, User Approval

### Community 80 - "KanaClient.tsx"
Cohesion: 0.07
Nodes (43): 2026-12-28 — Proposed Plan: Complete `/kana` Dataset (Dakuten, Handakuten, Yōon, Extended Katakana) & Grid UI, Implementation & Completion Report (19.4), expandRows(), generate(), HIRAGANA_ROWS, KATAKANA_ROWS, RawCell, RawRow (+35 more)

### Community 82 - "2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)"
Cohesion: 0.24
Nodes (10): 2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation), 2026-12-28 — Proposed Plan: Kana Exam (`/kana/quiz`) & Writing Practice (`/kana/write`), Findings, Implementation & Completion Report (17.7, 17.8, 17.9), Implementation & Completion Report (19.5 & 19.6), Order of work, Proposed Plan (Awaiting User Approval), User Approval (Updated 17.9) (+2 more)

### Community 83 - "learn/page.tsx"
Cohesion: 0.50
Nodes (4): dynamic, LearnPage(), LEVEL_STYLES, getLevels

### Community 84 - "2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs"
Cohesion: 0.50
Nodes (4): 2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs, Findings, Implementation & Completion Report, Proposed Plan & User Approval

### Community 85 - "[subLevel]/page.tsx"
Cohesion: 0.53
Nodes (4): SubLevelPage(), KanjiMeaning(), Props, getSubLevelMeta

### Community 92 - "2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits, Findings, Proposed Plan (Awaiting User Approval), User Approval (17.11)

### Community 96 - "2026-12-14 — Review & Cleanup: Remove Redundant Kanji Header Audio Button (`KanjiCard.tsx`)"
Cohesion: 0.67
Nodes (3): 2026-12-14 — Review & Cleanup: Remove Redundant Kanji Header Audio Button (`KanjiCard.tsx`), Findings & Review, Implementation & Verification

## Knowledge Gaps
- **26 isolated node(s):** `{ GET, POST }`, `RFC-4180`, `Progress Engine`, `User Model`, `KanjiPaham Brand Name` (+21 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 469 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `package.json`, `kanji.ts`, `backup.ts`, `[subLevel]/quiz/page.tsx`, `JlptQuizSession.tsx`, `dependencies`, `VocabExamSession.tsx`, `next`, `audio-storage.ts`, `exercises.ts`, `prisma.ts`, `RadicalKanjiGrid.tsx`, `app/layout.tsx`, `KanjiCard`, `KanaQuizClient.tsx`, `kanji-csv.ts`, `prisma.ts`, `lucide-react`, `Findings (Audit Kode Saat Ini)`, `admin/kanji/route.ts`, `admin.ts`, `import/route.ts`, `attempts/route.ts`, `JlptQuizHub.tsx`, `dokkai/[id]/route.ts`, `KanaClient.tsx`, `learn/page.tsx`, `[subLevel]/page.tsx`?**
  _High betweenness centrality (0.165) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `requireStaff()` (e.g. with `Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa")` and `Findings`) actually correct?**
  _`requireStaff()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **What connects `{ GET, POST }`, `RFC-4180`, `Progress Engine` to the rest of the system?**
  _26 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1225296442687747 - nodes in this community are weakly interconnected._
- **Why does `Decision & Implementation Log` connect `Decision & Implementation Log` to `JlptQuizSession.tsx`, `2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`)`, `Skeletons.tsx`, `audio-storage.ts`, `exercises.ts`, `app/layout.tsx`, `KanjiCard`, `KanjiCsvModal`, `computeMissingReadings`, `AdminAudioField`, `kanji/page.tsx`, `useLanguage`, `2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`)`, `2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline`, `Findings (Audit Kode Saat Ini)`, `2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining)`, `2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)`, `DokkaiPassage`, `2026-12-28 — Proposed Plan (19.8): Hide Kana / Romaji-Only Recall Mode in `/kana/write``, `JlptQuizHub.tsx`, `2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)`, `2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination`, `2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket`, `KanaClient.tsx`, `2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)`, `2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs`, `2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits`, `2026-12-14 — Review & Cleanup: Remove Redundant Kanji Header Audio Button (`KanjiCard.tsx`)`?**
  _High betweenness centrality (0.159) - this node is a cross-community bridge._
- **Should `kanji.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12433862433862433 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `package.json`, `backup.ts`, `[subLevel]/quiz/page.tsx`, `JlptQuizSession.tsx`, `dependencies`, `VocabExamSession.tsx`, `exercises.ts`, `prisma.ts`, `RadicalKanjiGrid.tsx`, `saveQuizAttempt`, `app/layout.tsx`, `KanjiCard`, `KanaQuizClient.tsx`, `dashboard/dokkai/page.tsx`, `AdminAudioField`, `kanji/page.tsx`, `useLanguage`, `admin.ts`, `JlptQuizHub.tsx`, `KanaClient.tsx`, `learn/page.tsx`, `[subLevel]/page.tsx`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._