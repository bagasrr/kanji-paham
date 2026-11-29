# Graph Report - web belajar kanji  (2026-11-29)

## Corpus Check
- 132 files · ~990,374 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 6, .ndjson 2, .example 1)

## Summary
- 800 nodes · 1618 edges · 63 communities (50 shown, 13 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 98 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ae93cccf`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- VocabExamSession.tsx
- auth
- AdminKanjiVocabTab.tsx
- useLanguage
- admin/dokkai/route.ts
- Project Task Tracker (Phases 1-16)
- compilerOptions
- db
- KanjiCard Component
- scripts
- dependencies
- 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket
- POST /api/auth/register
- KanjiPaham App Icon (src/app/icon.png)
- Next.js Agent Rules
- POST /api/user/quiz-result
- Mobile-First & Strict TypeScript Standards
- postcss.config.mjs
- GET /api/quiz/jlpt
- { GET, POST }
- seed-kanji.ts
- Decision & Implementation Log
- 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)
- ATTRIBUTION.md
- requireStaff
- lucide-react
- questions/page.tsx
- types.ts
- audio/route.ts
- AdminAudioField
- types.ts
- seed-db.ts
- useToast
- AdminAudioField.tsx
- next-auth
- prisma
- vocab-exam/page.tsx
- eslint.config.mjs
- useLanguage
- next
- 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`
- app/layout.tsx
- 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`)
- AdminKanjiVocabTab.tsx
- DashboardSidebar.tsx
- 2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props
- admin/kanji/route.ts
- VocabExamPractice.tsx
- 2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers
- Toast.tsx
- dashboard/dokkai/page.tsx
- dokkai/[id]/route.ts
- info/page.tsx
- 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination
- 2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`)

## God Nodes (most connected - your core abstractions)
1. `next` - 64 edges
2. `lucide-react` - 39 edges
3. `requireStaff()` - 36 edges
4. `auth` - 33 edges
5. `react` - 33 edges
6. `useLanguage()` - 29 edges
7. `Decision & Implementation Log` - 24 edges
8. `prisma` - 24 edges
9. `normalizeDokkaiLimit()` - 22 edges
10. `normalizeDokkaiPage()` - 22 edges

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

## Communities (63 total, 13 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, prisma@^5.22.0, tailwindcss@^4, @tailwindcss/postcss@^4, tsx@^4.23.13, @types/bcryptjs@^2.4.6, @types/node@^20, @types/react@^19 (+14 more)

### Community 1 - "VocabExamSession.tsx"
Cohesion: 0.16
Nodes (11): Props, VALID_MODES, VocabExamModePage(), MondaiInstruction(), Props, AnswerState, isUsageDetail(), Props (+3 more)

### Community 2 - "auth"
Cohesion: 0.14
Nodes (16): PATCH(), POST(), dynamic, POST(), dynamic, GET(), POST(), dynamic (+8 more)

### Community 3 - "AdminKanjiVocabTab.tsx"
Cohesion: 0.18
Nodes (8): AdminKanjiPage(), handleSave(), AdminKanjiRow, EMPTY_FORM, KanjiFormState, SoundHookItem, splitCsv(), AdminVocabRow

### Community 4 - "useLanguage"
Cohesion: 0.05
Nodes (47): 2026-11-29 — Proposed Plan: Dedicated Nested URLs for Every Exam & Quiz Page, 2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation, Findings, Implementation & Completion Report, Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Proposed Plan (Awaiting User Approval) (+39 more)

### Community 5 - "admin/dokkai/route.ts"
Cohesion: 0.20
Nodes (8): @prisma/client@^5.22.0, @prisma/client, dynamic, POST(), QuestionInput, DELETE(), dynamic, PATCH()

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
Nodes (16): dependencies, @auth/prisma-adapter@^2.11.3, @elevenlabs/elevenlabs-js@^2.80.0, lucide-react@^1.45.0, mammoth@^1.12.3, next@16.3.5, nextjs-toploader@^3.9.17, pdf-parse@^2.4.5 (+8 more)

### Community 12 - "2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket, Findings & Proposed Action, Implementation & Completion Report, User Approval

### Community 13 - "POST /api/auth/register"
Cohesion: 0.29
Nodes (5): Progress Engine, POST /api/auth/register, GET / POST /api/user/progress, User Model, UserProgress Model

### Community 14 - "KanjiPaham App Icon (src/app/icon.png)"
Cohesion: 0.33
Nodes (7): KanjiPaham App Icon (src/app/icon.png), Japanese Motifs (Rising Sun, Pagoda, Mount Fuji, Sakura), Open Book Displaying Kanji (漢字), KanjiPaham Brand Name, Shiba Inu Mascot Wearing Hachimaki, Indonesian Tagline: Kanji Jadi Lebih Mudah, Japanese Tagline: 学んで、もっとわかる

### Community 16 - "POST /api/user/quiz-result"
Cohesion: 0.67
Nodes (3): POST /api/user/quiz-result, QuizResult Model, WeakKanji Model

### Community 25 - "seed-kanji.ts"
Cohesion: 0.10
Nodes (24): args, convertToKatakana(), fetchJson(), filterByJlpt(), JaishoKanjiLine, JaishoVocabLine, levelArg, loadJaishoDictionaries() (+16 more)

### Community 26 - "Decision & Implementation Log"
Cohesion: 0.12
Nodes (16): 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment), 2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`, 2026-11-27 — Ponytail Audit Cleanup, 2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic`, 2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls, Decision & Implementation Log, Implementation & Completion Report, Implementation & Completion Report (+8 more)

### Community 27 - "2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`), Implementation & Completion Report, Proposed Action (Awaiting User Confirmation), Target & Configuration Check, User Approval

### Community 29 - "requireStaff"
Cohesion: 0.13
Nodes (19): DELETE(), dynamic, GET(), PATCH(), DELETE(), dynamic, PATCH(), POST() (+11 more)

### Community 30 - "lucide-react"
Cohesion: 0.06
Nodes (50): 2026-11-27 — Dokkai Kanji Reference (New Tab) & Japanese Radicals Circle Browser (`/learn/radicals`), Implementation & Completion Report, Proposed Plan & User Approval, lucide-react, react, dynamic, GET(), AuthErrorContent() (+42 more)

### Community 31 - "questions/page.tsx"
Cohesion: 0.13
Nodes (9): 2026-11-29 — Proposed Plan: Dual ElevenLabs Voice Presets (`Cewek` & `Cowok`) + Selector UI, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval, QuestionBankRow, QuestionPreview, QuestionsDashboard() (+1 more)

### Community 32 - "types.ts"
Cohesion: 0.07
Nodes (54): Implementation & Completion Report, dynamic, GET(), GET(), dynamic, GET(), dynamic, GET() (+46 more)

### Community 33 - "audio/route.ts"
Cohesion: 0.17
Nodes (20): 2026-11-28 — ElevenLabs CLI Onboarding & Official SDK Integration (`@elevenlabs/elevenlabs-js`), 2026-11-28 — Proposed Plan: Admin Content CMS (Vocab, Mnemonic, Dokkai, Quiz) & Hybrid Audio (Manual Upload + Supabase Storage), Implementation & Completion Report, User Approval & Rationale, ALLOWED_AUDIO_MIME, dynamic, GET(), POST() (+12 more)

### Community 34 - "AdminAudioField"
Cohesion: 0.21
Nodes (10): 2026-11-29 — Proposed Plan & Approval: Upgrade `AdminAudioField` with ElevenLabs v3 Script Editor, Tag Chips, Speed Selector, & AI Prompt Copy, Implementation & Completion Report, Implementation Plan, User Request & Approval, AdminAudioField(), handleCopyAiPrompt(), handleElevenLabsGenerate(), insertTag() (+2 more)

### Community 35 - "types.ts"
Cohesion: 0.48
Nodes (4): KanaPage(), KanaClient(), Props, KanaEntry

### Community 36 - "seed-db.ts"
Cohesion: 0.06
Nodes (42): 2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets, 2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`), Audit Findings, Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Proposed Plan & Cost Analysis (Awaiting User Approval), Proposed Plan & User Request (+34 more)

### Community 37 - "useToast"
Cohesion: 0.31
Nodes (4): LoginForm(), LoginPage(), RegisterPage(), useToast()

### Community 38 - "AdminAudioField.tsx"
Cohesion: 0.25
Nodes (7): AudioStatus, DEFAULT_VOICE_OPTIONS, Props, SPEED_PRESETS, V3_TAGS, VoiceOption, VoicePreset

### Community 39 - "next-auth"
Cohesion: 0.40
Nodes (4): next-auth@^5.0.0-beta.32, next-auth, next-auth, Session

### Community 40 - "prisma"
Cohesion: 0.17
Nodes (9): bcryptjs@^3.0.3, bcryptjs, dynamic, dynamic, POST(), dynamic, POST(), globalForPrisma (+1 more)

### Community 41 - "vocab-exam/page.tsx"
Cohesion: 0.22
Nodes (6): ApplicationRow, ApplicationsDashboardPage(), AdminVocabExamPage(), EMPTY_FORM, VocabExamRow, AdminPagination()

### Community 42 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.5, eslint, eslint-config-next

### Community 44 - "useLanguage"
Cohesion: 0.25
Nodes (10): 2026-11-28 — Login UX, Pointer Cursors, Standalone Burgundy Admin Portal, `/dashboard/kanji` CRUD, and Global `BIZ UDPGothic` Japanese Font, Implementation & Completion Report, Proposed Plan & User Request, AppShell(), BottomNav(), Language, LanguageContext, LanguageContextType (+2 more)

### Community 45 - "next"
Cohesion: 0.60
Nodes (4): DashboardPage(), dynamic, getAdminDashboardCounts, getPendingApplicationsCount

### Community 47 - "2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval

### Community 48 - "app/layout.tsx"
Cohesion: 0.23
Nodes (9): Proposed Plan (Awaiting User Approval), bizUdpGothic, metadata, plusJakartaSans, RootLayout(), viewport, LanguageProvider(), ThemeProvider() (+1 more)

### Community 50 - "2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`)"
Cohesion: 0.50
Nodes (4): 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`), Implementation Status & Completion Report, Proposed Plan & Questions, User Approval & Rationale

### Community 51 - "AdminKanjiVocabTab.tsx"
Cohesion: 0.20
Nodes (7): AdminExampleItem, AdminKanjiVocabTab(), saveDraft(), EMPTY_DRAFT, Props, splitCsv(), VocabDraft

### Community 52 - "DashboardSidebar.tsx"
Cohesion: 0.33
Nodes (6): DashboardLayout(), DashboardSidebar(), Props, Theme, ThemeContext, useTheme()

### Community 53 - "2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Confirmation), User Approval

### Community 54 - "admin/kanji/route.ts"
Cohesion: 0.53
Nodes (5): dynamic, GET(), isStaff(), POST(), kanjiToSvgFilename()

### Community 55 - "VocabExamPractice.tsx"
Cohesion: 0.36
Nodes (6): dynamic, VocabExamPage(), Props, VocabExamPractice(), VocabExamMode, getVocabExamCounts

### Community 56 - "2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers, Diagnostic Findings, Implementation & Completion Report, User Approval

### Community 57 - "Toast.tsx"
Cohesion: 0.25
Nodes (6): CustomQuestionItem, Props, Toast, ToastContext, ToastContextType, ToastType

### Community 58 - "dashboard/dokkai/page.tsx"
Cohesion: 0.29
Nodes (4): AdminDokkaiPage(), DokkaiQ, DokkaiRow, EMPTY_DOC

### Community 59 - "dokkai/[id]/route.ts"
Cohesion: 0.40
Nodes (4): DELETE(), dynamic, PATCH(), QuestionInput

### Community 60 - "info/page.tsx"
Cohesion: 0.70
Nodes (4): GitHubIcon(), InfoPage(), InstagramIcon(), LinkedInIcon()

### Community 61 - "2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination, Proposed Plan (Awaiting User Approval), Root-Cause Analysis, User Approval

### Community 62 - "2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`)"
Cohesion: 0.67
Nodes (3): 2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`), Implementation & Completion Report, Proposed Plan & User Request

## Knowledge Gaps
- **25 isolated node(s):** `{ GET, POST }`, `Progress Engine`, `User Model`, `KanjiPaham Brand Name`, `Japanese Motifs (Rising Sun, Pagoda, Mount Fuji, Sakura)` (+20 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 314 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `useLanguage` to `package.json`, `VocabExamSession.tsx`, `auth`, `admin/dokkai/route.ts`, `dependencies`, `requireStaff`, `lucide-react`, `types.ts`, `audio/route.ts`, `useToast`, `prisma`, `useLanguage`, `next`, `app/layout.tsx`, `DashboardSidebar.tsx`, `admin/kanji/route.ts`, `VocabExamPractice.tsx`, `dokkai/[id]/route.ts`, `info/page.tsx`?**
  _High betweenness centrality (0.195) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `requireStaff()` (e.g. with `Findings` and `Implementation & Completion Report`) actually correct?**
  _`requireStaff()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `{ GET, POST }`, `Progress Engine`, `User Model` to the rest of the system?**
  _25 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1225296442687747 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `package.json`, `VocabExamSession.tsx`, `auth`, `AdminKanjiVocabTab.tsx`, `useLanguage`, `dependencies`, `questions/page.tsx`, `types.ts`, `useToast`, `AdminAudioField.tsx`, `vocab-exam/page.tsx`, `useLanguage`, `next`, `AdminKanjiVocabTab.tsx`, `DashboardSidebar.tsx`, `VocabExamPractice.tsx`, `Toast.tsx`, `dashboard/dokkai/page.tsx`, `info/page.tsx`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `auth` be split into smaller, more focused modules?**
  _Cohesion score 0.1422924901185771 - nodes in this community are weakly interconnected._
- **Why does `Decision & Implementation Log` connect `Decision & Implementation Log` to `audio/route.ts`, `AdminAudioField`, `seed-db.ts`, `useLanguage`, `useLanguage`, `2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket`, `2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001``, `2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`)`, `2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props`, `lucide-react`, `2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers`, `2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)`, `2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination`, `2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`)`, `questions/page.tsx`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._