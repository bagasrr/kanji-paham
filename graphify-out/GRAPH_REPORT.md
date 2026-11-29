# Graph Report - web belajar kanji  (2026-11-29)

## Corpus Check
- 141 files · ~1,003,777 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 6, .ndjson 2, .example 1)

## Summary
- 892 nodes · 1899 edges · 63 communities (49 shown, 14 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 150 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e106fa2d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- VocabExamSession.tsx
- AdminKanjiVocabTab.tsx
- seed-kanji.ts
- [subLevel]/quiz/page.tsx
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
- JlptQuizSession
- Decision & Implementation Log
- requireStaff
- ATTRIBUTION.md
- audio-storage.ts
- 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination
- questions/page.tsx
- auth
- useLanguage
- AdminAudioField
- types.ts
- seed-db.ts
- learn/[level]/page.tsx
- JlptQuizSession.tsx
- next-auth
- exercises/vocab/route.ts
- useToast
- useJapaneseSpeech
- app/layout.tsx
- kanji-csv.ts
- DashboardSidebar.tsx
- VocabExamQuestion
- RadicalKanjiGrid.tsx
- 2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation
- 2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker
- AdminAudioField.tsx
- useToast
- types.ts
- 2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)
- info/page.tsx
- 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket
- 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)
- 2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits
- @types/bcryptjs@^2.4.6
- 2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls

## God Nodes (most connected - your core abstractions)
1. `next` - 68 edges
2. `requireStaff()` - 42 edges
3. `lucide-react` - 41 edges
4. `auth` - 37 edges
5. `react` - 36 edges
6. `useLanguage()` - 31 edges
7. `Decision & Implementation Log` - 30 edges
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
- `Findings` --references--> `getDokkaiPassageBySlug()`  [INFERRED]
  log.md → src/lib/exercises.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **KanjiPaham Core Learning & Assessment Loop** — readme_kana_module, readme_kanji_curriculum, readme_kanjicard, readme_quiz_system, readme_weak_kanji_tracker [EXTRACTED 1.00]
- **KanjiPaham Authentication & Security Architecture** — docs_security_password_policy, docs_security_auth_flow, docs_security_api_protection, docs_task_oauth_password_gate, readme_multi_role_auth [INFERRED 0.95]
- **KanjiPaham Data & Localization Pipeline** — docs_architecture_kanji_data_source, docs_architecture_kanjivg_hex_convention, docs_task_jaisho_localization, docs_task_hybrid_kanji_fetching, readme_model_kanji [INFERRED 0.95]

## Communities (63 total, 14 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.11
Nodes (25): eslintConfig, devDependencies, eslint@^9, eslint-config-next@16.3.5, prisma@^5.22.0, tailwindcss@^4, @tailwindcss/postcss@^4, tsx@^4.23.13 (+17 more)

### Community 1 - "VocabExamSession.tsx"
Cohesion: 0.15
Nodes (17): Implementation & Completion Report (17.7, 17.8, 17.9), Props, VALID_MODES, VocabExamModePage(), goNext(), MondaiInstruction(), Props, QuizRecap() (+9 more)

### Community 2 - "AdminKanjiVocabTab.tsx"
Cohesion: 0.11
Nodes (15): AdminKanjiPage(), handleSave(), AdminKanjiRow, EMPTY_FORM, KanjiFormState, SoundHookItem, splitCsv(), AdminExampleItem (+7 more)

### Community 3 - "seed-kanji.ts"
Cohesion: 0.12
Nodes (20): args, convertToKatakana(), fetchJson(), filterByJlpt(), JaishoKanjiLine, JaishoVocabLine, levelArg, loadJaishoDictionaries() (+12 more)

### Community 4 - "[subLevel]/quiz/page.tsx"
Cohesion: 0.16
Nodes (19): Implementation & Completion Report, AnswerState, Mode, QuizHeader(), QuizPage(), goMCQNext(), nextCard(), persistSubLevelAttempt() (+11 more)

### Community 5 - "lucide-react"
Cohesion: 0.18
Nodes (13): 2026-11-27 — Dokkai Kanji Reference (New Tab) & Japanese Radicals Circle Browser (`/learn/radicals`), Implementation & Completion Report, Proposed Plan & User Approval, lucide-react, react, KanjiDetailPage(), RadicalKanjiDetailPage(), ApplySenseiPage() (+5 more)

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
Cohesion: 0.13
Nodes (8): nextConfig, next, AuthErrorContent(), AuthErrorPage(), SetPasswordPage(), LEVELS, Props, JlptQuizHub()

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
Cohesion: 0.10
Nodes (19): 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`), 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment), 2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`), 2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`, 2026-11-27 — Ponytail Audit Cleanup, 2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic`, Decision & Implementation Log, Implementation & Completion Report (+11 more)

### Community 27 - "requireStaff"
Cohesion: 0.09
Nodes (31): DELETE(), dynamic, PATCH(), QuestionInput, POST(), DELETE(), dynamic, GET() (+23 more)

### Community 29 - "audio-storage.ts"
Cohesion: 0.12
Nodes (26): 2026-11-28 — ElevenLabs CLI Onboarding & Official SDK Integration (`@elevenlabs/elevenlabs-js`), 2026-11-29 — Proposed Plan: Dual ElevenLabs Voice Presets (`Cewek` & `Cowok`) + Selector UI, 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`, Findings, Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Proposed Plan (Awaiting User Approval) (+18 more)

### Community 30 - "2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination, Proposed Plan (Awaiting User Approval), Root-Cause Analysis, User Approval

### Community 31 - "questions/page.tsx"
Cohesion: 0.14
Nodes (7): Findings, QuestionBankRow, QuestionPreview, QuestionsDashboard(), AdminBankItemsModal(), CustomQuestionItem, Props

### Community 32 - "auth"
Cohesion: 0.08
Nodes (28): bcryptjs@^3.0.3, bcryptjs, PATCH(), POST(), dynamic, POST(), dynamic, POST() (+20 more)

### Community 33 - "useLanguage"
Cohesion: 0.20
Nodes (12): 2026-11-28 — Login UX, Pointer Cursors, Standalone Burgundy Admin Portal, `/dashboard/kanji` CRUD, and Global `BIZ UDPGothic` Japanese Font, Implementation & Completion Report, Proposed Plan & User Request, AppShell(), BottomNav(), Language, LanguageContext, LanguageContextType (+4 more)

### Community 34 - "AdminAudioField"
Cohesion: 0.21
Nodes (10): 2026-11-29 — Proposed Plan & Approval: Upgrade `AdminAudioField` with ElevenLabs v3 Script Editor, Tag Chips, Speed Selector, & AI Prompt Copy, Implementation & Completion Report, Implementation Plan, User Request & Approval, AdminAudioField(), handleCopyAiPrompt(), handleElevenLabsGenerate(), insertTag() (+2 more)

### Community 35 - "types.ts"
Cohesion: 0.48
Nodes (4): KanaPage(), KanaClient(), Props, KanaEntry

### Community 36 - "seed-db.ts"
Cohesion: 0.08
Nodes (31): DATA_DIR, downloadSvg(), KanjiEntry, loadEntries(), main(), sleep(), SVG_DIR, main() (+23 more)

### Community 37 - "learn/[level]/page.tsx"
Cohesion: 0.31
Nodes (7): LevelPage(), SubLevelPage(), KanjiMeaning(), Props, getSubLevelTitle(), N5_CATEGORIES, getSubLevels

### Community 38 - "JlptQuizSession.tsx"
Cohesion: 0.25
Nodes (8): AnswerState, JLPTQuestion, Props, FilterMode, Props, GUEST_ID_STORAGE_KEY, QuizAnswerRecord, QuizAttemptPayload

### Community 39 - "next-auth"
Cohesion: 0.40
Nodes (4): next-auth@^5.0.0-beta.32, next-auth, next-auth, Session

### Community 40 - "exercises/vocab/route.ts"
Cohesion: 0.36
Nodes (6): dynamic, GET(), dynamic, GET(), getVocabExamQuestions, shuffle()

### Community 41 - "useToast"
Cohesion: 0.21
Nodes (10): Implementation & Completion Report, ApplicationRow, ApplicationsDashboardPage(), AdminVocabExamPage(), EMPTY_FORM, VocabExamRow, AdminPagination(), AdminPaginationProps (+2 more)

### Community 42 - "useJapaneseSpeech"
Cohesion: 0.24
Nodes (10): 2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Confirmation), User Approval, getSpeechSupportServerSnapshot(), getSpeechSupportSnapshot(), noopSubscribe() (+2 more)

### Community 44 - "app/layout.tsx"
Cohesion: 0.12
Nodes (18): 2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers, Diagnostic Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval, LoginForm(), handleSubmit(), LoginPage() (+10 more)

### Community 45 - "kanji-csv.ts"
Cohesion: 0.07
Nodes (53): RFC-4180, 2026-11-29 — Backlog Feature Proposal 18.1: Kanji & Nested Vocab CSV Export + Safe Merge/Upsert Import, Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa"), Backlog 18.1 Clarifications (User Decisions Recorded), Context, Implementation & Completion Report (17.11), Implementation & Completion Report (18.1 & AGENTS.md Rule 14), Implementation & Completion Report (18.2) (+45 more)

### Community 47 - "DashboardSidebar.tsx"
Cohesion: 0.33
Nodes (6): DashboardLayout(), DashboardSidebar(), Props, Theme, ThemeContext, useTheme()

### Community 48 - "VocabExamQuestion"
Cohesion: 0.12
Nodes (21): 2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets, 2026-11-28 — Proposed Plan: Admin Content CMS (Vocab, Mnemonic, Dokkai, Quiz) & Hybrid Audio (Manual Upload + Supabase Storage), 2026-11-29 — Proposed Plan 18.2: Dual EN + ID Meaning/Explanation Columns Across All Tables, Admin Forms & CSV Export/Import, 2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`), 2026-11-29 — Task 17.10: Enable Row Level Security (RLS) on All Remaining Public Tables, Audit Findings, Findings, Findings & Approval (+13 more)

### Community 50 - "RadicalKanjiGrid.tsx"
Cohesion: 0.20
Nodes (14): dynamic, RadicalsPage(), RadicalDetailPage(), Props, LEVEL_BADGE_COLORS, Props, RadicalKanjiGrid(), Props (+6 more)

### Community 51 - "2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation"
Cohesion: 0.40
Nodes (6): 2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Root Cause, User Approval, GlobalQuizPage()

### Community 52 - "2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker, Extended Plan 17.8 (Awaiting User Approval), Findings, Proposed Plan (Awaiting User Approval), User Answer

### Community 53 - "AdminAudioField.tsx"
Cohesion: 0.25
Nodes (7): AudioStatus, DEFAULT_VOICE_OPTIONS, Props, SPEED_PRESETS, V3_TAGS, VoiceOption, VoicePreset

### Community 54 - "useToast"
Cohesion: 0.16
Nodes (10): RegisterPage(), AdminDokkaiPage(), DokkaiQ, DokkaiRow, EMPTY_DOC, Toast, ToastContext, ToastContextType (+2 more)

### Community 55 - "types.ts"
Cohesion: 0.05
Nodes (66): Implementation & Completion Report, @prisma/client, dynamic, GET(), dynamic, GET(), QuestionInput, dynamic (+58 more)

### Community 56 - "2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation), Findings, Order of work, Proposed Plan (Awaiting User Approval), User Approval (Updated 17.9)

### Community 57 - "info/page.tsx"
Cohesion: 0.70
Nodes (4): GitHubIcon(), InfoPage(), InstagramIcon(), LinkedInIcon()

### Community 58 - "2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket, Findings & Proposed Action, Implementation & Completion Report, User Approval

### Community 59 - "2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`), Implementation & Completion Report, Proposed Action (Awaiting User Confirmation), Target & Configuration Check, User Approval

### Community 60 - "2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits, Findings, Proposed Plan (Awaiting User Approval), User Approval (17.11)

### Community 72 - "2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls"
Cohesion: 0.67
Nodes (3): 2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls, Implementation Plan, User Request & Approval

## Knowledge Gaps
- **26 isolated node(s):** `{ GET, POST }`, `RFC-4180`, `Progress Engine`, `User Model`, `KanjiPaham Brand Name` (+21 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 338 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `package.json`, `VocabExamSession.tsx`, `[subLevel]/quiz/page.tsx`, `lucide-react`, `dependencies`, `JlptQuizSession`, `requireStaff`, `audio-storage.ts`, `auth`, `useLanguage`, `learn/[level]/page.tsx`, `JlptQuizSession.tsx`, `exercises/vocab/route.ts`, `app/layout.tsx`, `kanji-csv.ts`, `DashboardSidebar.tsx`, `RadicalKanjiGrid.tsx`, `useToast`, `types.ts`, `info/page.tsx`?**
  _High betweenness centrality (0.186) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `requireStaff()` (e.g. with `Approved Implementation Plan (18.1 — User confirmed: "oke dah gas aja build, sekalian intuk import nya ya jangan lupa")` and `Findings`) actually correct?**
  _`requireStaff()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **What connects `{ GET, POST }`, `RFC-4180`, `Progress Engine` to the rest of the system?**
  _26 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.10541310541310542 - nodes in this community are weakly interconnected._
- **Why does `Decision & Implementation Log` connect `Decision & Implementation Log` to `useLanguage`, `AdminAudioField`, `lucide-react`, `2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls`, `useJapaneseSpeech`, `app/layout.tsx`, `kanji-csv.ts`, `VocabExamQuestion`, `2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation`, `2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker`, `2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation)`, `JlptQuizSession`, `2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket`, `2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)`, `2026-11-29 — Proposed Plan 17.11: Generate ElevenLabs Audio for Kanji N4 Using Remaining Credits`, `audio-storage.ts`, `2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **Should `VocabExamSession.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14761904761904762 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `package.json`, `VocabExamSession.tsx`, `AdminKanjiVocabTab.tsx`, `[subLevel]/quiz/page.tsx`, `dependencies`, `next`, `requireStaff`, `questions/page.tsx`, `auth`, `useLanguage`, `learn/[level]/page.tsx`, `JlptQuizSession.tsx`, `useToast`, `app/layout.tsx`, `kanji-csv.ts`, `DashboardSidebar.tsx`, `RadicalKanjiGrid.tsx`, `AdminAudioField.tsx`, `useToast`, `types.ts`, `info/page.tsx`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._