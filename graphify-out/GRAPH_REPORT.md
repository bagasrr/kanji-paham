# Graph Report - web belajar kanji  (2026-12-16)

## Corpus Check
- 151 files · ~1,369,799 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 6, .ndjson 2, .example 1)

## Summary
- 1041 nodes · 2166 edges · 76 communities (63 shown, 13 thin omitted)
- Extraction: 91% EXTRACTED · 9% INFERRED · 0% AMBIGUOUS · INFERRED: 191 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2d5ce7ef`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- AdminBankItemsModal.tsx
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
- dashboard/dokkai/page.tsx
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
- 2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props
- 2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker
- next-auth
- steps
- useToast
- useLanguage
- 2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`
- attempts/route.ts
- AdminAudioField
- 2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)
- JlptQuizSession
- kanji-csv.ts
- 2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)
- prisma.ts
- useToast
- 2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline
- AdminLevelsPage
- 2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic`
- 2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining)
- admin/kanji/route.ts
- types.ts
- DokkaiReader.tsx
- eslint.config.mjs
- 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)
- DokkaiPassage
- 2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs
- vercel.json
- admin.ts
- normalizeDokkaiLimit
- Implementation & Completion Report (18.7)
- AdminAudioField.tsx
- KanaClient.tsx
- generateElevenLabsAudio
- 2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits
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

## Communities (76 total, 13 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, prisma@^5.22.0, tailwindcss@^4, @tailwindcss/postcss@^4, tsx@^4.23.13, @types/bcryptjs@^2.4.6, @types/node@^20, @types/react@^19 (+14 more)

### Community 1 - "AdminBankItemsModal.tsx"
Cohesion: 0.25
Nodes (4): Findings, AdminBankItemsModal(), CustomQuestionItem, Props

### Community 2 - "exercises.ts"
Cohesion: 0.16
Nodes (16): dynamic, GET(), dynamic, VocabExamPage(), VocabExamPractice(), DokkaiQueryOptions, getDokkaiListIndex, getDokkaiPassageById (+8 more)

### Community 3 - "JlptQuizSession.tsx"
Cohesion: 0.17
Nodes (14): AnswerState, JLPTQuestion, goNext(), Props, FilterMode, Props, QuizRecap(), goNext() (+6 more)

### Community 4 - "[subLevel]/quiz/page.tsx"
Cohesion: 0.14
Nodes (21): Implementation & Completion Report, dynamic, GET(), AnswerState, Mode, QuizHeader(), QuizPage(), goMCQNext() (+13 more)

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

### Community 12 - "dashboard/dokkai/page.tsx"
Cohesion: 0.29
Nodes (4): AdminDokkaiPage(), DokkaiQ, DokkaiRow, EMPTY_DOC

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
Cohesion: 0.17
Nodes (13): Props, VALID_MODES, VocabExamModePage(), MondaiInstruction(), Props, Props, AnswerState, isUsageDetail() (+5 more)

### Community 26 - "Decision & Implementation Log"
Cohesion: 0.10
Nodes (20): 2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets, 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`), 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment), 2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`), 2026-11-27 — Ponytail Audit Cleanup, 2026-11-28 — Proposed Plan: Admin Content CMS (Vocab, Mnemonic, Dokkai, Quiz) & Hybrid Audio (Manual Upload + Supabase Storage), 2026-11-29 — Task 17.10: Enable Row Level Security (RLS) on All Remaining Public Tables, Decision & Implementation Log (+12 more)

### Community 27 - "next"
Cohesion: 0.10
Nodes (25): DELETE(), dynamic, PATCH(), QuestionInput, DELETE(), dynamic, PATCH(), POST() (+17 more)

### Community 29 - "audio-storage.ts"
Cohesion: 0.16
Nodes (18): 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket, Findings & Proposed Action, Implementation & Completion Report, Implementation & Completion Report, User Approval, ALLOWED_AUDIO_MIME, dynamic, GET() (+10 more)

### Community 30 - "2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Root-Cause Analysis, User Approval

### Community 31 - "kanji/page.tsx"
Cohesion: 0.09
Nodes (17): AdminKanjiPage(), handleSave(), AdminKanjiRow, EMPTY_FORM, KanjiFormState, LevelOption, SoundHookItem, splitCsv() (+9 more)

### Community 32 - "prisma.ts"
Cohesion: 0.10
Nodes (24): bcryptjs, dynamic, POST(), dynamic, dynamic, POST(), dynamic, POST() (+16 more)

### Community 33 - "next"
Cohesion: 0.07
Nodes (35): 2026-11-28 — Login UX, Pointer Cursors, Standalone Burgundy Admin Portal, `/dashboard/kanji` CRUD, and Global `BIZ UDPGothic` Japanese Font, 2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers, 2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation, Diagnostic Findings, Implementation & Completion Report, Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval) (+27 more)

### Community 34 - "seed-exercises.ts"
Cohesion: 0.20
Nodes (11): fetchJson(), main(), normalizeUsageWrong(), RawDokkaiPassage, RawDokkaiQuestion, RawVocabExamEntry, RawVocabPara, RawVocabUsage (+3 more)

### Community 35 - "kanji.ts"
Cohesion: 0.05
Nodes (63): 2026-11-27 — Dokkai Kanji Reference (New Tab) & Japanese Radicals Circle Browser (`/learn/radicals`), Implementation & Completion Report, Implementation & Completion Report (18.6), Proposed Plan & User Approval, dynamic, GET(), dynamic, GET() (+55 more)

### Community 36 - "seed-db.ts"
Cohesion: 0.06
Nodes (45): DATA_DIR, downloadSvg(), KanjiEntry, loadEntries(), main(), sleep(), SVG_DIR, main() (+37 more)

### Community 37 - "2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Confirmation), User Approval

### Community 38 - "2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker"
Cohesion: 0.28
Nodes (8): 2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker, Extended Plan 17.8 (Awaiting User Approval), Findings, Proposed Plan (Awaiting User Approval), User Answer, DokkaiDetailPage(), Props, getDokkaiPassageBySlug()

### Community 39 - "next-auth"
Cohesion: 0.40
Nodes (4): next-auth@^5.0.0-beta.32, next-auth, next-auth, Session

### Community 40 - "steps"
Cohesion: 0.08
Nodes (25): concurrency, cancel-in-progress, group, name, runs-on, steps, VERCEL_ORG_ID, VERCEL_PROJECT_ID (+17 more)

### Community 41 - "useToast"
Cohesion: 0.13
Nodes (13): Implementation & Completion Report, ApplicationRow, ApplicationsDashboardPage(), QuestionBankRow, QuestionPreview, QuestionsDashboard(), AdminVocabExamPage(), EMPTY_FORM (+5 more)

### Community 42 - "useLanguage"
Cohesion: 0.29
Nodes (7): GlobalQuizPage(), Props, JlptQuizHub(), Language, LanguageContext, LanguageContextType, useLanguage()

### Community 44 - "2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`"
Cohesion: 0.67
Nodes (3): 2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`, Implementation & Completion Report, Proposed Plan & User Request

### Community 45 - "attempts/route.ts"
Cohesion: 0.29
Nodes (4): dynamic, POST(), SOURCES, QuizSource

### Community 47 - "AdminAudioField"
Cohesion: 0.21
Nodes (10): 2026-11-29 — Proposed Plan & Approval: Upgrade `AdminAudioField` with ElevenLabs v3 Script Editor, Tag Chips, Speed Selector, & AI Prompt Copy, Implementation & Completion Report, Implementation Plan, User Request & Approval, AdminAudioField(), handleCopyAiPrompt(), handleElevenLabsGenerate(), insertTag() (+2 more)

### Community 48 - "2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)"
Cohesion: 0.33
Nodes (6): 2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation), Findings, Implementation & Completion Report (17.7, 17.8, 17.9), Order of work, Proposed Plan (Awaiting User Approval), User Approval (Updated 17.9)

### Community 50 - "JlptQuizSession"
Cohesion: 0.19
Nodes (10): 2026-11-29 — Proposed Plan: Dedicated Nested URLs for Every Exam & Quiz Page, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval, JlptLevelQuizPage(), Props, JlptQuizSession() (+2 more)

### Community 51 - "kanji-csv.ts"
Cohesion: 0.06
Nodes (64): RFC-4180, 2026-11-29 — Backlog Feature Proposal 18.1: Kanji & Nested Vocab CSV Export + Safe Merge/Upsert Import, 2026-11-30 — Task 18.4: Sub-Level Range Export (`subLevelFrom`–`subLevelTo`), Fix Dev Server 404, & Verification, 2026-12-14 — Proposed Plan 18.8: Rules Confirmation & Pilot Bilingual Kanji/Vocab Enrichment for N3 Sub-Level 16, 2026-12-14 — Proposed Plan 18.9: Full Bilingual Enrichment for All Remaining N3 Sub-Levels (1–37, excluding completed 16), Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa"), Backlog 18.1 Clarifications (User Decisions Recorded), Context (+56 more)

### Community 52 - "2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`), Findings (from `.next/dev/logs/next-development.log`), Proposed Plan (Awaiting User Approval), User Approval (Fix CSV Merge Commit Transaction Timeout)

### Community 53 - "prisma.ts"
Cohesion: 0.16
Nodes (10): @prisma/client, dynamic, POST(), QuestionInput, DELETE(), dynamic, PATCH(), dynamic (+2 more)

### Community 54 - "useToast"
Cohesion: 0.14
Nodes (17): lucide-react, RegisterPage(), KanjiSummaryItem, LevelRow, SubLevelRow, GitHubIcon(), InfoPage(), InstagramIcon() (+9 more)

### Community 55 - "2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline"
Cohesion: 0.40
Nodes (5): 2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline, Findings, Implementation & Completion Report (18.3), Proposed Plan & Questions Asked, User Approval (18.3)

### Community 56 - "AdminLevelsPage"
Cohesion: 0.20
Nodes (3): AdminLevelsPage(), handlePullIntoCurrent(), handleSearchPull()

### Community 57 - "2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic`"
Cohesion: 0.67
Nodes (3): 2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic`, Implementation & Completion Report, Proposed Plan & User Approval

### Community 58 - "2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining)"
Cohesion: 0.40
Nodes (5): 2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining), Findings, Implementation & Completion Report (18.5), Proposed Plan (Awaiting User Approval), User Approval (18.5)

### Community 59 - "admin/kanji/route.ts"
Cohesion: 0.25
Nodes (9): DELETE(), dynamic, GET(), PATCH(), dynamic, GET(), isStaff(), POST() (+1 more)

### Community 61 - "types.ts"
Cohesion: 0.30
Nodes (10): getPageWindow(), Props, buildDokkaiSlug(), DOKKAI_DONE_STORAGE_KEY, DOKKAI_KIND_LABELS, DOKKAI_LAST_LIST_SESSION_KEY, DOKKAI_PAGE_SIZES, DokkaiPaginatedResult (+2 more)

### Community 62 - "DokkaiReader.tsx"
Cohesion: 0.18
Nodes (13): DokkaiReader(), markDone(), selectAnswer(), extractUniqueKanji(), FONT_SIZES, Props, getSpeechSupportServerSnapshot(), getSpeechSupportSnapshot() (+5 more)

### Community 64 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.5, eslint, eslint-config-next

### Community 66 - "2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`), Implementation & Completion Report, Proposed Action (Awaiting User Confirmation), Target & Configuration Check, User Approval

### Community 67 - "DokkaiPassage"
Cohesion: 0.17
Nodes (20): 2026-11-29 — Proposed Plan 18.2: Dual EN + ID Meaning/Explanation Columns Across All Tables, Admin Forms & CSV Export/Import, 2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`), 2026-12-05 — Analisis & Rencana Optimasi Query / Lazy Fetch (`/learn`, `/quiz/dokkai`, `/learn/radicals`), Audit Findings, Findings, Findings (Audit Kode Saat Ini), Implementation & Completion Report, Implementation & Completion Report (17.10) (+12 more)

### Community 68 - "2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs"
Cohesion: 0.50
Nodes (4): 2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs, Findings, Implementation & Completion Report, Proposed Plan & User Approval

### Community 70 - "vercel.json"
Cohesion: 0.50
Nodes (3): git, deploymentEnabled, $schema

### Community 71 - "admin.ts"
Cohesion: 0.14
Nodes (12): nextConfig, next, dynamic, PATCH(), dynamic, POST(), dynamic, POST() (+4 more)

### Community 72 - "normalizeDokkaiLimit"
Cohesion: 0.15
Nodes (21): dynamic, GET(), PATCH(), GET(), dynamic, GET(), POST(), GET() (+13 more)

### Community 75 - "Implementation & Completion Report (18.7)"
Cohesion: 0.40
Nodes (5): 2026-12-14 — Proposed Plan 18.7: Bilingual Dokkai (`title_id` & `translation_id`), Unfinished-First / `createdAt DESC` Ordering, & Sublevel Quiz UI Fix, Findings (Extended), Implementation & Completion Report (18.7), User Approval (18.7), DokkaiListItem

### Community 76 - "AdminAudioField.tsx"
Cohesion: 0.25
Nodes (7): AudioStatus, DEFAULT_VOICE_OPTIONS, Props, SPEED_PRESETS, V3_TAGS, VoiceOption, VoicePreset

### Community 78 - "KanaClient.tsx"
Cohesion: 0.48
Nodes (4): KanaPage(), KanaClient(), Props, KanaEntry

### Community 83 - "generateElevenLabsAudio"
Cohesion: 0.19
Nodes (13): 2026-11-28 — ElevenLabs CLI Onboarding & Official SDK Integration (`@elevenlabs/elevenlabs-js`), 2026-11-29 — Proposed Plan: Dual ElevenLabs Voice Presets (`Cewek` & `Cowok`) + Selector UI, 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`, Findings, Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Proposed Plan (Awaiting User Approval) (+5 more)

### Community 86 - "2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits, Findings, Proposed Plan (Awaiting User Approval), User Approval (17.11)

### Community 90 - "2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls"
Cohesion: 0.67
Nodes (3): 2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls, Implementation Plan, User Request & Approval

### Community 91 - "2026-12-14 — Review & Cleanup: Remove Redundant Kanji Header Audio Button (`KanjiCard.tsx`)"
Cohesion: 0.67
Nodes (3): 2026-12-14 — Review & Cleanup: Remove Redundant Kanji Header Audio Button (`KanjiCard.tsx`), Findings & Review, Implementation & Verification

## Knowledge Gaps
- **26 isolated node(s):** `{ GET, POST }`, `RFC-4180`, `Progress Engine`, `User Model`, `KanjiPaham Brand Name` (+21 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 406 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `admin.ts` to `package.json`, `exercises.ts`, `JlptQuizSession.tsx`, `[subLevel]/quiz/page.tsx`, `react`, `dependencies`, `VocabExamSession.tsx`, `next`, `audio-storage.ts`, `prisma.ts`, `next`, `kanji.ts`, `2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker`, `useLanguage`, `attempts/route.ts`, `JlptQuizSession`, `kanji-csv.ts`, `prisma.ts`, `useToast`, `admin/kanji/route.ts`, `types.ts`, `DokkaiReader.tsx`, `normalizeDokkaiLimit`?**
  _High betweenness centrality (0.174) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `requireStaff()` (e.g. with `Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa")` and `Findings`) actually correct?**
  _`requireStaff()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **What connects `{ GET, POST }`, `RFC-4180`, `Progress Engine` to the rest of the system?**
  _26 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1225296442687747 - nodes in this community are weakly interconnected._
- **Why does `Decision & Implementation Log` connect `Decision & Implementation Log` to `audio-storage.ts`, `2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination`, `next`, `kanji.ts`, `2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props`, `2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker`, `2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md``, `AdminAudioField`, `2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)`, `JlptQuizSession`, `kanji-csv.ts`, `2026-11-29 — Root Cause Analysis & Proposed Plan: Fix CSV Merge Commit Transaction Timeout (`Transaction not found`)`, `2026-11-30 — Proposed Plan 18.3: Tag-Only Vercel Production Deployment Pipeline`, `2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic``, `2026-12-01 — Proposed Plan 18.5: Exhaust Remaining ElevenLabs Credits (`3,049` Chars) for N4 Audio (`0` Remaining)`, `2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)`, `DokkaiPassage`, `2026-11-30 — Proposed Plan: Switch Supabase & ElevenLabs MCP to Official Terminal CLIs`, `Implementation & Completion Report (18.7)`, `generateElevenLabsAudio`, `2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits`, `2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls`, `2026-12-14 — Review & Cleanup: Remove Redundant Kanji Header Audio Button (`KanjiCard.tsx`)`?**
  _High betweenness centrality (0.117) - this node is a cross-community bridge._
- **Should `[subLevel]/quiz/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14245014245014245 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `useToast` to `package.json`, `prisma.ts`, `AdminBankItemsModal.tsx`, `kanji.ts`, `[subLevel]/quiz/page.tsx`, `react`, `next`, `admin.ts`, `JlptQuizSession.tsx`, `useToast`, `useLanguage`, `dependencies`, `dashboard/dokkai/page.tsx`, `AdminAudioField.tsx`, `VocabExamSession.tsx`, `types.ts`, `DokkaiReader.tsx`, `kanji/page.tsx`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._