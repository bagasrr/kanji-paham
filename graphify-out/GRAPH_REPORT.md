# Graph Report - web belajar kanji  (2026-11-29)

## Corpus Check
- 125 files · ~987,467 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 6, .ndjson 2, .example 1)

## Summary
- 753 nodes · 1494 edges · 59 communities (46 shown, 13 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 81 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `862082a4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- useLanguage
- auth
- AdminKanjiVocabTab.tsx
- useLanguage
- types.ts
- Project Task Tracker (Phases 1-16)
- compilerOptions
- db
- KanjiCard Component
- scripts
- dependencies
- audio/route.ts
- POST /api/auth/register
- KanjiPaham App Icon (src/app/icon.png)
- Next.js Agent Rules
- POST /api/user/quiz-result
- Mobile-First & Strict TypeScript Standards
- postcss.config.mjs
- GET /api/quiz/jlpt
- { GET, POST }
- seed-kanji.ts
- types.ts
- Decision & Implementation Log
- ATTRIBUTION.md
- requireStaff
- lucide-react
- QuestionsDashboard
- normalizeDokkaiLimit
- normalizeDokkaiLimit
- AdminAudioField
- prisma.ts
- eslint.config.mjs
- useToast
- DokkaiPractice.tsx
- next-auth
- 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment)
- AdminPagination.tsx
- 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)
- 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`
- next
- prisma
- 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`)
- 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket
- 2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls
- dashboard/dokkai/page.tsx
- VocabExamPractice.tsx
- kanji.ts
- useJapaneseSpeech
- 2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props
- 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination
- 2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`)

## God Nodes (most connected - your core abstractions)
1. `next` - 57 edges
2. `lucide-react` - 36 edges
3. `requireStaff()` - 34 edges
4. `auth` - 33 edges
5. `react` - 32 edges
6. `prisma` - 24 edges
7. `useLanguage()` - 23 edges
8. `DokkaiPractice()` - 23 edges
9. `normalizeDokkaiLimit()` - 22 edges
10. `normalizeDokkaiPage()` - 22 edges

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

## Communities (59 total, 13 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, prisma@^5.22.0, tailwindcss@^4, @tailwindcss/postcss@^4, tsx@^4.23.13, @types/bcryptjs@^2.4.6, @types/node@^20, @types/react@^19 (+14 more)

### Community 1 - "useLanguage"
Cohesion: 0.09
Nodes (28): 2026-11-28 — Login UX, Pointer Cursors, Standalone Burgundy Admin Portal, `/dashboard/kanji` CRUD, and Global `BIZ UDPGothic` Japanese Font, Implementation & Completion Report, Proposed Plan & User Request, nextjs-toploader@^3.9.17, nextjs-toploader, DashboardLayout(), GitHubIcon(), InfoPage() (+20 more)

### Community 2 - "auth"
Cohesion: 0.12
Nodes (19): dynamic, pdfParse, POST(), dynamic, POST(), dynamic, GET(), POST() (+11 more)

### Community 3 - "AdminKanjiVocabTab.tsx"
Cohesion: 0.11
Nodes (15): AdminKanjiPage(), handleSave(), AdminKanjiRow, EMPTY_FORM, KanjiFormState, SoundHookItem, splitCsv(), AdminExampleItem (+7 more)

### Community 4 - "useLanguage"
Cohesion: 0.07
Nodes (32): 2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation, Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Root Cause, User Approval, dynamic, GET() (+24 more)

### Community 5 - "types.ts"
Cohesion: 0.06
Nodes (45): 2026-11-28 — Proposed Plan: Admin Content CMS (Vocab, Mnemonic, Dokkai, Quiz) & Hybrid Audio (Manual Upload + Supabase Storage), Implementation & Completion Report, Implementation & Completion Report, Proposed Plan & Cost Analysis (Awaiting User Approval), User Approval & Rationale, DATA_DIR, downloadSvg(), KanjiEntry (+37 more)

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
Nodes (16): dependencies, @auth/prisma-adapter@^2.11.3, bcryptjs@^3.0.3, @elevenlabs/elevenlabs-js@^2.80.0, lucide-react@^1.45.0, mammoth@^1.12.3, next@16.3.5, pdf-parse@^2.4.5 (+8 more)

### Community 12 - "audio/route.ts"
Cohesion: 0.27
Nodes (11): ALLOWED_AUDIO_MIME, dynamic, GET(), POST(), AudioIntegrationStatus, buildSafeAudioPath(), DEFAULT_VOICE_SETTINGS, getAudioIntegrationStatus() (+3 more)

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
Cohesion: 0.11
Nodes (23): args, convertToKatakana(), fetchJson(), filterByJlpt(), JaishoKanjiLine, JaishoVocabLine, levelArg, loadJaishoDictionaries() (+15 more)

### Community 26 - "types.ts"
Cohesion: 0.23
Nodes (10): Props, DokkaiQueryOptions, loadDokkaiPassagesUncached(), loadVocabExamQuestionsUncached(), parseStringRecord(), parseVocabWrongMap(), DEFAULT_DOKKAI_LIMIT, DokkaiPaginatedResult (+2 more)

### Community 27 - "Decision & Implementation Log"
Cohesion: 0.14
Nodes (13): 2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets, 2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`, 2026-11-27 — Ponytail Audit Cleanup, 2026-11-28 — ElevenLabs CLI Onboarding & Official SDK Integration (`@elevenlabs/elevenlabs-js`), 2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic`, Decision & Implementation Log, Implementation & Completion Report, Implementation & Completion Report (+5 more)

### Community 29 - "requireStaff"
Cohesion: 0.14
Nodes (18): DELETE(), dynamic, GET(), PATCH(), DELETE(), dynamic, PATCH(), POST() (+10 more)

### Community 30 - "lucide-react"
Cohesion: 0.16
Nodes (7): lucide-react, react, AuthErrorContent(), AuthErrorPage(), SetPasswordPage(), LEVELS, ApplySenseiPage()

### Community 31 - "QuestionsDashboard"
Cohesion: 0.15
Nodes (6): QuestionBankRow, QuestionPreview, QuestionsDashboard(), AdminBankItemsModal(), CustomQuestionItem, Props

### Community 32 - "normalizeDokkaiLimit"
Cohesion: 0.30
Nodes (10): Implementation & Completion Report, dynamic, GET(), DokkaiPage(), Props, getDokkaiPassages, pickKanjiMapForPassages(), queryDokkaiPassages() (+2 more)

### Community 33 - "normalizeDokkaiLimit"
Cohesion: 0.16
Nodes (18): dynamic, GET(), PATCH(), dynamic, GET(), POST(), QuestionInput, dynamic (+10 more)

### Community 34 - "AdminAudioField"
Cohesion: 0.15
Nodes (14): 2026-11-29 — Proposed Plan & Approval: Upgrade `AdminAudioField` with ElevenLabs v3 Script Editor, Tag Chips, Speed Selector, & AI Prompt Copy, Implementation & Completion Report, Implementation Plan, User Request & Approval, AdminAudioField(), handleCopyAiPrompt(), handleElevenLabsGenerate(), insertTag() (+6 more)

### Community 35 - "prisma.ts"
Cohesion: 0.15
Nodes (11): @prisma/client, DELETE(), dynamic, PATCH(), QuestionInput, DELETE(), dynamic, PATCH() (+3 more)

### Community 36 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.5, eslint, eslint-config-next

### Community 37 - "useToast"
Cohesion: 0.20
Nodes (8): LoginForm(), LoginPage(), RegisterPage(), Toast, ToastContext, ToastContextType, ToastType, useToast()

### Community 38 - "DokkaiPractice.tsx"
Cohesion: 0.16
Nodes (9): buildDokkaiUrl(), DokkaiPractice(), markDone(), selectAnswer(), extractUniqueKanji(), FONT_SIZES, getPageWindow(), KIND_LABELS (+1 more)

### Community 39 - "next-auth"
Cohesion: 0.40
Nodes (4): next-auth@^5.0.0-beta.32, next-auth, next-auth, Session

### Community 40 - "2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment)"
Cohesion: 0.67
Nodes (3): 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment), Implementation & Completion Report, Proposed Plan & User Approval

### Community 41 - "AdminPagination.tsx"
Cohesion: 0.21
Nodes (10): Implementation & Completion Report, ApplicationRow, ApplicationsDashboardPage(), AdminVocabExamPage(), EMPTY_FORM, VocabExamRow, AdminPagination(), AdminPaginationProps (+2 more)

### Community 42 - "2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`), Implementation & Completion Report, Proposed Action (Awaiting User Confirmation), Target & Configuration Check, User Approval

### Community 44 - "2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`"
Cohesion: 0.40
Nodes (6): 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval, generateElevenLabsAudio()

### Community 45 - "next"
Cohesion: 0.27
Nodes (6): nextConfig, next, DashboardPage(), dynamic, getAdminDashboardCounts, getPendingApplicationsCount

### Community 47 - "prisma"
Cohesion: 0.29
Nodes (5): bcryptjs, dynamic, dynamic, POST(), prisma

### Community 48 - "2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`)"
Cohesion: 0.50
Nodes (4): 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`), Implementation Status & Completion Report, Proposed Plan & Questions, User Approval & Rationale

### Community 50 - "2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket, Findings & Proposed Action, Implementation & Completion Report, User Approval

### Community 51 - "2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls"
Cohesion: 0.67
Nodes (3): 2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls, Implementation Plan, User Request & Approval

### Community 52 - "dashboard/dokkai/page.tsx"
Cohesion: 0.29
Nodes (4): AdminDokkaiPage(), DokkaiQ, DokkaiRow, EMPTY_DOC

### Community 53 - "VocabExamPractice.tsx"
Cohesion: 0.17
Nodes (11): dynamic, VocabExamPage(), MondaiInstruction(), Props, AnswerState, isUsageDetail(), Props, QuizModeFilter (+3 more)

### Community 54 - "kanji.ts"
Cohesion: 0.06
Nodes (45): 2026-11-27 — Dokkai Kanji Reference (New Tab) & Japanese Radicals Circle Browser (`/learn/radicals`), 2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`), Audit Findings, Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Proposed Plan & User Approval, User Approval (+37 more)

### Community 55 - "useJapaneseSpeech"
Cohesion: 0.53
Nodes (5): getSpeechSupportServerSnapshot(), getSpeechSupportSnapshot(), noopSubscribe(), useJapaneseSpeech(), UseJapaneseSpeechReturn

### Community 56 - "2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Confirmation), User Approval

### Community 57 - "2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination, Proposed Plan (Awaiting User Approval), Root-Cause Analysis, User Approval

### Community 58 - "2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`)"
Cohesion: 0.67
Nodes (3): 2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`), Implementation & Completion Report, Proposed Plan & User Request

## Knowledge Gaps
- **25 isolated node(s):** `{ GET, POST }`, `Progress Engine`, `User Model`, `KanjiPaham Brand Name`, `Japanese Motifs (Rising Sun, Pagoda, Mount Fuji, Sakura)` (+20 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 298 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `package.json`, `normalizeDokkaiLimit`, `auth`, `prisma.ts`, `normalizeDokkaiLimit`, `useLanguage`, `useToast`, `useLanguage`, `DokkaiPractice.tsx`, `dependencies`, `audio/route.ts`, `prisma`, `VocabExamPractice.tsx`, `kanji.ts`, `types.ts`, `requireStaff`, `lucide-react`?**
  _High betweenness centrality (0.189) - this node is a cross-community bridge._
- **What connects `{ GET, POST }`, `Progress Engine`, `User Model` to the rest of the system?**
  _25 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1225296442687747 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `package.json`, `useLanguage`, `auth`, `AdminKanjiVocabTab.tsx`, `useLanguage`, `useToast`, `AdminAudioField`, `DokkaiPractice.tsx`, `AdminPagination.tsx`, `dependencies`, `next`, `dashboard/dokkai/page.tsx`, `VocabExamPractice.tsx`, `kanji.ts`, `QuestionsDashboard`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **Should `useLanguage` be split into smaller, more focused modules?**
  _Cohesion score 0.09176788124156546 - nodes in this community are weakly interconnected._
- **Why does `react` connect `lucide-react` to `package.json`, `useLanguage`, `AdminAudioField`, `AdminKanjiVocabTab.tsx`, `useLanguage`, `useToast`, `DokkaiPractice.tsx`, `types.ts`, `AdminPagination.tsx`, `dependencies`, `dashboard/dokkai/page.tsx`, `VocabExamPractice.tsx`, `kanji.ts`, `useJapaneseSpeech`, `QuestionsDashboard`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Should `auth` be split into smaller, more focused modules?**
  _Cohesion score 0.12433862433862433 - nodes in this community are weakly interconnected._