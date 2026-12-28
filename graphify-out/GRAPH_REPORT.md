# Graph Report - web belajar kanji  (2026-12-28)

## Corpus Check
- 188 files · ~1,397,366 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 6, .ndjson 2, .example 1)

## Summary
- 1215 nodes · 2592 edges · 86 communities (64 shown, 22 thin omitted)
- Extraction: 91% EXTRACTED · 9% INFERRED · 0% AMBIGUOUS · INFERRED: 240 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f803eada`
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
- 2026-11-29 — Proposed Plan: Dual ElevenLabs Voice Presets (`Cewek` & `Cowok`) + Selector UI
- prisma.ts
- RadicalKanjiGrid.tsx
- DokkaiReader.tsx
- app/layout.tsx
- seed-kanji.ts
- KanjiCard
- KanaQuizClient.tsx
- next-auth
- steps
- dashboard/dokkai/page.tsx
- backup/page.tsx
- KanjiCsvModal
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
- examples/route.ts
- 2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets
- admin/kanji/route.ts
- 2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining)
- 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment)
- DokkaiPassage
- eslint.config.mjs
- admin.ts
- 2026-12-14 — Proposed Plan 18.7: Bilingual Dokkai (`title_id` & `translation_id`), Unfinished-First / `createdAt DESC` Ordering, & Sublevel Quiz UI Fix
- KanjiCard.tsx
- vercel.json
- useLanguage
- 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)
- 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket
- KanaClient.tsx
- 2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)
- [subLevel]/page.tsx
- 2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits
- 2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`
- 2026-12-14 — Review & Cleanup: Remove Redundant Kanji Header Audio Button (`KanjiCard.tsx`)

## God Nodes (most connected - your core abstractions)
1. `next` - 82 edges
2. `requireStaff()` - 61 edges
3. `lucide-react` - 48 edges
4. `Decision & Implementation Log` - 47 edges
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

## Communities (86 total, 22 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, prisma@^5.22.0, tailwindcss@^4, @tailwindcss/postcss@^4, tsx@^4.23.13, @types/bcryptjs@^2.4.6, @types/node@^20, @types/react@^19 (+14 more)

### Community 1 - "kanji.ts"
Cohesion: 0.11
Nodes (26): dynamic, GET(), dynamic, GET(), dynamic, LearnPage(), LEVEL_STYLES, getSubLevelTitle() (+18 more)

### Community 2 - "backup.ts"
Cohesion: 0.13
Nodes (18): dynamic, GET(), dynamic, GET(), VALID_SCOPES, dynamic, GET(), AudioManifestEntry (+10 more)

### Community 3 - "[subLevel]/quiz/page.tsx"
Cohesion: 0.18
Nodes (14): AnswerState, Mode, QuizHeader(), QuizPage(), goMCQNext(), nextCard(), persistSubLevelAttempt(), startFlashcard() (+6 more)

### Community 4 - "JlptQuizSession.tsx"
Cohesion: 0.13
Nodes (19): 2026-11-29 — Proposed Plan: Dedicated Nested URLs for Every Exam & Quiz Page, Findings, Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval, JlptLevelQuizPage(), Props (+11 more)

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
Cohesion: 0.16
Nodes (14): Props, VALID_MODES, VocabExamModePage(), FilterMode, Props, AnswerState, isUsageDetail(), Props (+6 more)

### Community 26 - "Decision & Implementation Log"
Cohesion: 0.07
Nodes (27): 2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`), 2026-11-27 — Ponytail Audit Cleanup, 2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic`, 2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls, 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination, 2026-11-29 — Task 17.10: Enable Row Level Security (RLS) on All Remaining Public Tables, 2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs, 2026-12-28 — Proposed Plan (19.8): Hide Kana / Romaji-Only Recall Mode in `/kana/write` (+19 more)

### Community 27 - "next"
Cohesion: 0.09
Nodes (28): POST(), DELETE(), dynamic, PATCH(), POST(), VocabPayload, dynamic, GET() (+20 more)

### Community 29 - "audio-storage.ts"
Cohesion: 0.18
Nodes (20): 2026-11-28 — ElevenLabs CLI Onboarding & Official SDK Integration (`@elevenlabs/elevenlabs-js`), Implementation & Completion Report, Implementation & Completion Report, ALLOWED_AUDIO_MIME, dynamic, GET(), POST(), AudioIntegrationStatus (+12 more)

### Community 30 - "exercises.ts"
Cohesion: 0.06
Nodes (56): 2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker, 2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props, Extended Plan 17.8 (Awaiting User Approval), Findings, Findings, Implementation & Completion Report (18.7), Implementation & Completion Report, Proposed Plan (Awaiting User Approval) (+48 more)

### Community 31 - "2026-11-29 — Proposed Plan: Dual ElevenLabs Voice Presets (`Cewek` & `Cowok`) + Selector UI"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan: Dual ElevenLabs Voice Presets (`Cewek` & `Cowok`) + Selector UI, Findings, Proposed Plan (Awaiting User Approval), User Approval

### Community 32 - "prisma.ts"
Cohesion: 0.09
Nodes (24): nextConfig, next, dynamic, POST(), dynamic, POST(), dynamic, POST() (+16 more)

### Community 33 - "RadicalKanjiGrid.tsx"
Cohesion: 0.17
Nodes (17): dynamic, RadicalsPage(), RadicalDetailPage(), LEVEL_BADGE_COLORS, Props, RadicalKanjiGrid(), Props, RadicalsBrowser() (+9 more)

### Community 34 - "DokkaiReader.tsx"
Cohesion: 0.16
Nodes (13): DokkaiDetailPage(), Props, DokkaiReader(), markDone(), selectAnswer(), extractUniqueKanji(), FONT_SIZES, Props (+5 more)

### Community 35 - "app/layout.tsx"
Cohesion: 0.07
Nodes (33): 2026-11-28 — Login UX, Pointer Cursors, Standalone Burgundy Admin Portal, `/dashboard/kanji` CRUD, and Global `BIZ UDPGothic` Japanese Font, 2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers, Diagnostic Findings, Follow-up Fix (19.1b — Admin Portal Entry & Sub-Route Skeleton Alignment), Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Proposed Plan & User Request (+25 more)

### Community 36 - "seed-kanji.ts"
Cohesion: 0.05
Nodes (49): DATA_DIR, downloadSvg(), KanjiEntry, loadEntries(), main(), sleep(), SVG_DIR, main() (+41 more)

### Community 37 - "KanjiCard"
Cohesion: 0.18
Nodes (16): 2026-11-27 — Dokkai Kanji Reference (New Tab) & Japanese Radicals Circle Browser (`/learn/radicals`), 2026-12-05 — Analisis & Rencana Optimasi Query / Lazy Fetch (`/learn`, `/quiz/dokkai`, `/learn/radicals`), Findings (Audit Kode Saat Ini), Implementation & Completion Report, Implementation & Completion Report (18.6), Proposed Plan (Awaiting User Approval), Proposed Plan & User Approval, User Approval (18.6) (+8 more)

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

### Community 42 - "backup/page.tsx"
Cohesion: 0.29
Nodes (10): AdminBackupPage(), handleDownloadAudioZip(), handleDownloadDatabase(), handleDownloadManifest(), AudioDownloadState, triggerBlobDownload(), buildStoreZip(), crc32() (+2 more)

### Community 44 - "KanjiCsvModal"
Cohesion: 0.07
Nodes (43): 2026-11-29 — Backlog Feature Proposal 18.1: Kanji & Nested Vocab CSV Export + Safe Merge/Upsert Import, 2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`), 2026-11-30 — Task 18.4: Sub-Level Range Export (`subLevelFrom`–`subLevelTo`), Fix Dev Server 404, & Verification, 2026-12-14 — Proposed Plan 18.8: Rules Confirmation & Pilot Bilingual Kanji/Vocab Enrichment for N3 Sub-Level 16, 2026-12-14 — Proposed Plan 18.9: Full Bilingual Enrichment for All Remaining N3 Sub-Levels (1–37, excluding completed 16), Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa"), Backlog 18.1 Clarifications (User Decisions Recorded), Context (+35 more)

### Community 45 - "QuizSessionSkeleton"
Cohesion: 0.60
Nodes (3): JlptQuizLoading(), VocabExamSessionLoading(), QuizSessionSkeleton()

### Community 47 - "AdminAudioField"
Cohesion: 0.09
Nodes (21): 2026-11-29 — Proposed Plan & Approval: Upgrade `AdminAudioField` with ElevenLabs v3 Script Editor, Tag Chips, Speed Selector, & AI Prompt Copy, Implementation & Completion Report, Implementation & Completion Report, Implementation Plan, User Request & Approval, AdminAudioField(), handleCopyAiPrompt(), handleElevenLabsGenerate() (+13 more)

### Community 48 - "kanji-csv.ts"
Cohesion: 0.14
Nodes (22): RFC-4180, Implementation & Completion Report (18.2), dynamic, GET(), buildReadingMatchCandidates(), escapeCsvCell(), KANJI_CSV_HEADERS, KanjiCsvMergeOperation (+14 more)

### Community 50 - "kanji/page.tsx"
Cohesion: 0.07
Nodes (23): 2026-12-16 — Task 19.2: Async Kanji CSV Import & Status Banner Above Table Head, Implementation & Completion Report (19.2), AdminKanjiPage(), handleSave(), AdminKanjiRow, EMPTY_FORM, KanjiFormState, LevelOption (+15 more)

### Community 51 - "useLanguage"
Cohesion: 0.19
Nodes (14): 2026-12-28 — Proposed Plan: Unified Animated Kanji Stroke Hero in `KanjiCard`, Follow-up Fix (19.6b — Sticky `Panduan` & `Nomor` Toggles in `/kana/write`), Implementation & Completion Report (19.7), COPY, KanaWritingCanvas(), Point, Props, COPY (+6 more)

### Community 52 - "2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`)"
Cohesion: 0.50
Nodes (4): 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`), Implementation Status & Completion Report, Proposed Plan & Questions, User Approval & Rationale

### Community 53 - "prisma.ts"
Cohesion: 0.12
Nodes (13): bcryptjs, dynamic, PATCH(), dynamic, POST(), dynamic, dynamic, POST() (+5 more)

### Community 54 - "lucide-react"
Cohesion: 0.11
Nodes (19): lucide-react, react, AuthErrorContent(), AuthErrorPage(), RegisterPage(), SetPasswordPage(), KanjiSummaryItem, LevelRow (+11 more)

### Community 55 - "2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline"
Cohesion: 0.40
Nodes (5): 2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline, Findings, Implementation & Completion Report (18.3), Proposed Plan & Questions Asked, User Approval (18.3)

### Community 56 - "AdminLevelsPage"
Cohesion: 0.20
Nodes (3): AdminLevelsPage(), handlePullIntoCurrent(), handleSearchPull()

### Community 57 - "examples/route.ts"
Cohesion: 0.67
Nodes (3): dynamic, GET(), getKanjiVocabExtras()

### Community 58 - "2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets"
Cohesion: 0.67
Nodes (3): 2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets, Proposed Plan & User Request, Research & Decisions

### Community 59 - "admin/kanji/route.ts"
Cohesion: 0.19
Nodes (15): DELETE(), dynamic, GET(), PATCH(), chunkArray(), dynamic, POST(), runInBatches() (+7 more)

### Community 60 - "2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining)"
Cohesion: 0.40
Nodes (5): 2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining), Findings, Implementation & Completion Report (18.5), Proposed Plan (Awaiting User Approval), User Approval (18.5)

### Community 61 - "2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment)"
Cohesion: 0.67
Nodes (3): 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment), Implementation & Completion Report, Proposed Plan & User Approval

### Community 62 - "DokkaiPassage"
Cohesion: 0.28
Nodes (15): 2026-11-28 — Proposed Plan: Admin Content CMS (Vocab, Mnemonic, Dokkai, Quiz) & Hybrid Audio (Manual Upload + Supabase Storage), 2026-11-29 — Proposed Plan 18.2: Dual EN + ID Meaning/Explanation Columns Across All Tables, Admin Forms & CSV Export/Import, 2026-12-16 — Task 19.3 (Proposal): Admin Data & Voice Backup (`/dashboard/backup`), Findings, Implementation & Completion Report, Implementation & Completion Report (17.10), Implementation & Completion Report (19.3), Proposed Plan (Awaiting User Approval) (+7 more)

### Community 64 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.5, eslint, eslint-config-next

### Community 66 - "admin.ts"
Cohesion: 0.25
Nodes (8): DELETE(), dynamic, PATCH(), QuestionInput, DashboardPage(), dynamic, getAdminDashboardCounts, getPendingApplicationsCount

### Community 67 - "2026-12-14 — Proposed Plan 18.7: Bilingual Dokkai (`title_id` & `translation_id`), Unfinished-First / `createdAt DESC` Ordering, & Sublevel Quiz UI Fix"
Cohesion: 0.67
Nodes (3): 2026-12-14 — Proposed Plan 18.7: Bilingual Dokkai (`title_id` & `translation_id`), Unfinished-First / `createdAt DESC` Ordering, & Sublevel Quiz UI Fix, Findings (Extended), User Approval (18.7)

### Community 68 - "KanjiCard.tsx"
Cohesion: 0.38
Nodes (5): Props, kanjiSvgPath(), renderFuriganaText(), KanjiEntry, VocabExtrasPayload

### Community 70 - "vercel.json"
Cohesion: 0.50
Nodes (3): git, deploymentEnabled, $schema

### Community 72 - "useLanguage"
Cohesion: 0.13
Nodes (18): 2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Root Cause, User Approval, GlobalQuizPage(), Props, dynamic (+10 more)

### Community 76 - "2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)"
Cohesion: 0.18
Nodes (10): 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`), 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`, Findings, Implementation & Completion Report, Implementation & Completion Report, Proposed Action (Awaiting User Confirmation), Proposed Plan (Awaiting User Approval), Target & Configuration Check (+2 more)

### Community 79 - "2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket"
Cohesion: 0.67
Nodes (3): 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket, Findings & Proposed Action, User Approval

### Community 80 - "KanaClient.tsx"
Cohesion: 0.07
Nodes (43): 2026-12-28 — Proposed Plan: Complete `/kana` Dataset (Dakuten, Handakuten, Yōon, Extended Katakana) & Grid UI, Implementation & Completion Report (19.4), expandRows(), generate(), HIRAGANA_ROWS, KATAKANA_ROWS, RawCell, RawRow (+35 more)

### Community 82 - "2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)"
Cohesion: 0.24
Nodes (10): 2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation), 2026-12-28 — Proposed Plan: Kana Exam (`/kana/quiz`) & Writing Practice (`/kana/write`), Findings, Implementation & Completion Report (17.7, 17.8, 17.9), Implementation & Completion Report (19.5 & 19.6), Order of work, Proposed Plan (Awaiting User Approval), User Approval (Updated 17.9) (+2 more)

### Community 85 - "[subLevel]/page.tsx"
Cohesion: 0.53
Nodes (4): SubLevelPage(), KanjiMeaning(), Props, getSubLevelMeta

### Community 92 - "2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits, Findings, Proposed Plan (Awaiting User Approval), User Approval (17.11)

### Community 94 - "2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`"
Cohesion: 0.67
Nodes (3): 2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`, Implementation & Completion Report, Proposed Plan & User Request

### Community 96 - "2026-12-14 — Review & Cleanup: Remove Redundant Kanji Header Audio Button (`KanjiCard.tsx`)"
Cohesion: 0.67
Nodes (3): 2026-12-14 — Review & Cleanup: Remove Redundant Kanji Header Audio Button (`KanjiCard.tsx`), Findings & Review, Implementation & Verification

## Knowledge Gaps
- **26 isolated node(s):** `{ GET, POST }`, `RFC-4180`, `Progress Engine`, `User Model`, `KanjiPaham Brand Name` (+21 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 465 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Decision & Implementation Log` connect `Decision & Implementation Log` to `JlptQuizSession.tsx`, `2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`)`, `Skeletons.tsx`, `audio-storage.ts`, `exercises.ts`, `2026-11-29 — Proposed Plan: Dual ElevenLabs Voice Presets (`Cewek` & `Cowok`) + Selector UI`, `app/layout.tsx`, `KanjiCard`, `KanjiCsvModal`, `AdminAudioField`, `kanji/page.tsx`, `useLanguage`, `2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`)`, `2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline`, `2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets`, `2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining)`, `2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment)`, `DokkaiPassage`, `2026-12-14 — Proposed Plan 18.7: Bilingual Dokkai (`title_id` & `translation_id`), Unfinished-First / `createdAt DESC` Ordering, & Sublevel Quiz UI Fix`, `useLanguage`, `2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)`, `2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket`, `KanaClient.tsx`, `2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)`, `2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits`, `2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md``, `2026-12-14 — Review & Cleanup: Remove Redundant Kanji Header Audio Button (`KanjiCard.tsx`)`?**
  _High betweenness centrality (0.159) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `requireStaff()` (e.g. with `Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa")` and `Findings`) actually correct?**
  _`requireStaff()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **What connects `{ GET, POST }`, `RFC-4180`, `Progress Engine` to the rest of the system?**
  _26 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1225296442687747 - nodes in this community are weakly interconnected._
- **Why does `next` connect `prisma.ts` to `package.json`, `kanji.ts`, `backup.ts`, `[subLevel]/quiz/page.tsx`, `JlptQuizSession.tsx`, `dependencies`, `VocabExamSession.tsx`, `next`, `audio-storage.ts`, `exercises.ts`, `RadicalKanjiGrid.tsx`, `DokkaiReader.tsx`, `app/layout.tsx`, `KanjiCard`, `KanaQuizClient.tsx`, `kanji-csv.ts`, `prisma.ts`, `lucide-react`, `examples/route.ts`, `admin/kanji/route.ts`, `admin.ts`, `useLanguage`, `KanaClient.tsx`, `[subLevel]/page.tsx`?**
  _High betweenness centrality (0.153) - this node is a cross-community bridge._
- **Should `kanji.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11397849462365592 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `package.json`, `kanji.ts`, `[subLevel]/quiz/page.tsx`, `JlptQuizSession.tsx`, `dependencies`, `VocabExamSession.tsx`, `exercises.ts`, `prisma.ts`, `RadicalKanjiGrid.tsx`, `DokkaiReader.tsx`, `app/layout.tsx`, `KanjiCard`, `KanaQuizClient.tsx`, `dashboard/dokkai/page.tsx`, `backup/page.tsx`, `AdminAudioField`, `kanji/page.tsx`, `useLanguage`, `prisma.ts`, `admin.ts`, `KanjiCard.tsx`, `useLanguage`, `KanaClient.tsx`, `[subLevel]/page.tsx`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._