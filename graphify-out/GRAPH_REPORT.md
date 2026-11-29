# Graph Report - web belajar kanji  (2026-11-29)

## Corpus Check
- 125 files · ~989,220 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 6, .ndjson 2, .example 1)

## Summary
- 771 nodes · 1527 edges · 59 communities (46 shown, 13 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 95 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e70047ea`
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
- audio-storage.ts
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
- AdminBankItemsModal.tsx
- normalizeDokkaiLimit
- audio/route.ts
- AdminAudioField
- types.ts
- seed-radicals.ts
- useToast
- AdminAudioField.tsx
- next-auth
- parse/route.ts
- useAdminUrlPagination
- eslint.config.mjs
- seed-db.ts
- next
- 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`
- download-svg.ts
- 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`)
- 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket
- dashboard/dokkai/page.tsx
- VocabExamPractice.tsx
- admin/kanji/route.ts
- vocab-exam/page.tsx
- 2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers
- 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination
- 2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`

## God Nodes (most connected - your core abstractions)
1. `next` - 57 edges
2. `requireStaff()` - 36 edges
3. `lucide-react` - 36 edges
4. `auth` - 33 edges
5. `react` - 32 edges
6. `prisma` - 24 edges
7. `Decision & Implementation Log` - 23 edges
8. `useLanguage()` - 23 edges
9. `DokkaiPractice()` - 23 edges
10. `normalizeDokkaiLimit()` - 22 edges

## Surprising Connections (you probably didn't know these)
- `Proposed Plan (Awaiting User Approval)` --references--> `VocabExamQuestion`  [INFERRED]
  log.md → src/lib/types.ts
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

## Communities (59 total, 13 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, prisma@^5.22.0, tailwindcss@^4, @tailwindcss/postcss@^4, tsx@^4.23.13, @types/bcryptjs@^2.4.6, @types/node@^20, @types/react@^19 (+14 more)

### Community 1 - "useLanguage"
Cohesion: 0.10
Nodes (25): 2026-11-28 — Login UX, Pointer Cursors, Standalone Burgundy Admin Portal, `/dashboard/kanji` CRUD, and Global `BIZ UDPGothic` Japanese Font, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Proposed Plan & User Request, DashboardLayout(), bizUdpGothic, metadata, plusJakartaSans (+17 more)

### Community 2 - "auth"
Cohesion: 0.11
Nodes (23): bcryptjs, dynamic, PATCH(), dynamic, POST(), dynamic, dynamic, POST() (+15 more)

### Community 3 - "AdminKanjiVocabTab.tsx"
Cohesion: 0.11
Nodes (15): AdminKanjiPage(), handleSave(), AdminKanjiRow, EMPTY_FORM, KanjiFormState, SoundHookItem, splitCsv(), AdminExampleItem (+7 more)

### Community 4 - "useLanguage"
Cohesion: 0.07
Nodes (34): 2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation, Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Root Cause, User Approval, dynamic, GET() (+26 more)

### Community 5 - "types.ts"
Cohesion: 0.14
Nodes (20): Implementation & Completion Report, Proposed Plan & Cost Analysis (Awaiting User Approval), fetchJson(), main(), normalizeUsageWrong(), RawDokkaiPassage, RawDokkaiQuestion, RawVocabExamEntry (+12 more)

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

### Community 12 - "audio-storage.ts"
Cohesion: 0.22
Nodes (13): 2026-11-29 — Proposed Plan: Dual ElevenLabs Voice Presets (`Cewek` & `Cowok`) + Selector UI, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval, AudioIntegrationStatus, DEFAULT_VOICE_SETTINGS, ELEVENLABS_VOICE_OPTIONS, generateElevenLabsAudio() (+5 more)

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
Nodes (22): args, convertToKatakana(), fetchJson(), filterByJlpt(), JaishoKanjiLine, JaishoVocabLine, levelArg, loadJaishoDictionaries() (+14 more)

### Community 26 - "Decision & Implementation Log"
Cohesion: 0.12
Nodes (16): 2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets, 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment), 2026-11-27 — Ponytail Audit Cleanup, 2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic`, 2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`), Audit Findings, Decision & Implementation Log, Implementation & Completion Report (+8 more)

### Community 27 - "2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`), Implementation & Completion Report, Proposed Action (Awaiting User Confirmation), Target & Configuration Check, User Approval

### Community 29 - "requireStaff"
Cohesion: 0.09
Nodes (30): @prisma/client, DELETE(), dynamic, PATCH(), QuestionInput, dynamic, POST(), QuestionInput (+22 more)

### Community 30 - "lucide-react"
Cohesion: 0.05
Nodes (51): 2026-11-27 — Dokkai Kanji Reference (New Tab) & Japanese Radicals Circle Browser (`/learn/radicals`), Implementation & Completion Report, Implementation & Completion Report, Proposed Plan & User Approval, nextConfig, lucide-react, next, react (+43 more)

### Community 31 - "AdminBankItemsModal.tsx"
Cohesion: 0.25
Nodes (4): Findings, AdminBankItemsModal(), CustomQuestionItem, Props

### Community 32 - "normalizeDokkaiLimit"
Cohesion: 0.18
Nodes (21): Implementation & Completion Report, GET(), GET(), GET(), GET(), dynamic, GET(), DokkaiPage() (+13 more)

### Community 33 - "audio/route.ts"
Cohesion: 0.21
Nodes (11): 2026-11-28 — ElevenLabs CLI Onboarding & Official SDK Integration (`@elevenlabs/elevenlabs-js`), 2026-11-28 — Proposed Plan: Admin Content CMS (Vocab, Mnemonic, Dokkai, Quiz) & Hybrid Audio (Manual Upload + Supabase Storage), Implementation & Completion Report, User Approval & Rationale, ALLOWED_AUDIO_MIME, dynamic, GET(), POST() (+3 more)

### Community 34 - "AdminAudioField"
Cohesion: 0.21
Nodes (10): 2026-11-29 — Proposed Plan & Approval: Upgrade `AdminAudioField` with ElevenLabs v3 Script Editor, Tag Chips, Speed Selector, & AI Prompt Copy, Implementation & Completion Report, Implementation Plan, User Request & Approval, AdminAudioField(), handleCopyAiPrompt(), handleElevenLabsGenerate(), insertTag() (+2 more)

### Community 35 - "types.ts"
Cohesion: 0.48
Nodes (4): KanaPage(), KanaClient(), Props, KanaEntry

### Community 36 - "seed-radicals.ts"
Cohesion: 0.22
Nodes (6): generate(), hiraganaMap, katakanaMap, toSvgFilename(), RawRadicalItem, RawRadicalsFile

### Community 37 - "useToast"
Cohesion: 0.22
Nodes (10): RegisterPage(), GitHubIcon(), InfoPage(), InstagramIcon(), LinkedInIcon(), Toast, ToastContext, ToastContextType (+2 more)

### Community 38 - "AdminAudioField.tsx"
Cohesion: 0.25
Nodes (7): AudioStatus, DEFAULT_VOICE_OPTIONS, Props, SPEED_PRESETS, V3_TAGS, VoiceOption, VoicePreset

### Community 39 - "next-auth"
Cohesion: 0.40
Nodes (4): next-auth@^5.0.0-beta.32, next-auth, next-auth, Session

### Community 40 - "parse/route.ts"
Cohesion: 0.29
Nodes (6): mammoth@^1.12.3, pdf-parse@^2.4.5, mammoth, pdf-parse, dynamic, POST()

### Community 41 - "useAdminUrlPagination"
Cohesion: 0.14
Nodes (13): 2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls, Implementation & Completion Report, Implementation Plan, User Request & Approval, ApplicationRow, ApplicationsDashboardPage(), QuestionBankRow, QuestionPreview (+5 more)

### Community 42 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.5, eslint, eslint-config-next

### Community 44 - "seed-db.ts"
Cohesion: 0.53
Nodes (8): main(), prisma, runInBatches(), seedDokkai(), seedKanjis(), seedRadicals(), seedVocabExam(), toJsonInput()

### Community 45 - "next"
Cohesion: 0.33
Nodes (6): dynamic, POST(), DashboardPage(), dynamic, getAdminDashboardCounts, getPendingApplicationsCount

### Community 47 - "2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval

### Community 48 - "download-svg.ts"
Cohesion: 0.36
Nodes (7): DATA_DIR, downloadSvg(), KanjiEntry, loadEntries(), main(), sleep(), SVG_DIR

### Community 50 - "2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`)"
Cohesion: 0.50
Nodes (4): 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`), Implementation Status & Completion Report, Proposed Plan & Questions, User Approval & Rationale

### Community 51 - "2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket, Findings & Proposed Action, Implementation & Completion Report, User Approval

### Community 52 - "dashboard/dokkai/page.tsx"
Cohesion: 0.29
Nodes (4): AdminDokkaiPage(), DokkaiQ, DokkaiRow, EMPTY_DOC

### Community 53 - "VocabExamPractice.tsx"
Cohesion: 0.06
Nodes (37): 2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`), 2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props, Findings, Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Confirmation), Proposed Plan & User Request, User Approval (+29 more)

### Community 54 - "admin/kanji/route.ts"
Cohesion: 0.53
Nodes (5): dynamic, GET(), isStaff(), POST(), kanjiToSvgFilename()

### Community 55 - "vocab-exam/page.tsx"
Cohesion: 0.33
Nodes (3): AdminVocabExamPage(), EMPTY_FORM, VocabExamRow

### Community 56 - "2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers, Diagnostic Findings, Implementation & Completion Report, User Approval

### Community 57 - "2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination"
Cohesion: 0.50
Nodes (4): 2026-11-29 — Proposed Plan: `/quiz/dokkai` Caching, Lean Kanji Query, DB Indexes, & URL-Synced Fetch Pagination, Proposed Plan (Awaiting User Approval), Root-Cause Analysis, User Approval

### Community 58 - "2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`"
Cohesion: 0.67
Nodes (3): 2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`, Implementation & Completion Report, Proposed Plan & User Request

## Knowledge Gaps
- **25 isolated node(s):** `{ GET, POST }`, `Progress Engine`, `User Model`, `KanjiPaham Brand Name`, `Japanese Motifs (Rising Sun, Pagoda, Mount Fuji, Sakura)` (+20 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 310 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `lucide-react` to `package.json`, `audio/route.ts`, `auth`, `normalizeDokkaiLimit`, `useLanguage`, `useLanguage`, `useToast`, `parse/route.ts`, `dependencies`, `next`, `VocabExamPractice.tsx`, `admin/kanji/route.ts`, `requireStaff`?**
  _High betweenness centrality (0.181) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `requireStaff()` (e.g. with `Findings` and `Implementation & Completion Report`) actually correct?**
  _`requireStaff()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `{ GET, POST }`, `Progress Engine`, `User Model` to the rest of the system?**
  _25 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1225296442687747 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `package.json`, `useLanguage`, `auth`, `AdminKanjiVocabTab.tsx`, `useLanguage`, `useToast`, `AdminAudioField.tsx`, `useAdminUrlPagination`, `dependencies`, `next`, `dashboard/dokkai/page.tsx`, `VocabExamPractice.tsx`, `vocab-exam/page.tsx`, `AdminBankItemsModal.tsx`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `useLanguage` be split into smaller, more focused modules?**
  _Cohesion score 0.10084033613445378 - nodes in this community are weakly interconnected._
- **Why does `react` connect `lucide-react` to `package.json`, `useLanguage`, `AdminKanjiVocabTab.tsx`, `useLanguage`, `useToast`, `AdminAudioField.tsx`, `types.ts`, `useAdminUrlPagination`, `dependencies`, `dashboard/dokkai/page.tsx`, `VocabExamPractice.tsx`, `vocab-exam/page.tsx`, `AdminBankItemsModal.tsx`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._