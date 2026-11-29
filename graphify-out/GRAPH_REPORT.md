# Graph Report - web belajar kanji  (2026-11-29)

## Corpus Check
- 137 files · ~994,674 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 6, .ndjson 2, .example 1)

## Summary
- 838 nodes · 1730 edges · 61 communities (48 shown, 13 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 112 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `51bdb62c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- VocabExamSession.tsx
- normalizeDokkaiLimit
- AdminKanjiVocabTab.tsx
- [subLevel]/quiz/page.tsx
- types.ts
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
- useLanguage
- Decision & Implementation Log
- requireStaff
- ATTRIBUTION.md
- audio-storage.ts
- kanji.ts
- questions/page.tsx
- auth
- QuizRecap.tsx
- AdminAudioField
- types.ts
- seed-kanji.ts
- KanjiCard
- AdminAudioField.tsx
- next-auth
- exercises.ts
- useAdminUrlPagination
- DokkaiPractice
- app/layout.tsx
- dashboard/dokkai/page.tsx
- seed-exercises.ts
- VocabExamQuestion
- [character]/vocab/route.ts
- react
- eslint.config.mjs
- admin.ts
- useJapaneseSpeech
- getDokkaiPassageBySlug
- 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)
- useToast
- 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`
- admin/dokkai/route.ts
- @prisma/client

## God Nodes (most connected - your core abstractions)
1. `next` - 66 edges
2. `lucide-react` - 40 edges
3. `auth` - 37 edges
4. `requireStaff()` - 36 edges
5. `react` - 35 edges
6. `useLanguage()` - 31 edges
7. `Decision & Implementation Log` - 27 edges
8. `prisma` - 26 edges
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

## Communities (61 total, 13 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, prisma@^5.22.0, tailwindcss@^4, @tailwindcss/postcss@^4, tsx@^4.23.13, @types/bcryptjs@^2.4.6, @types/node@^20, @types/react@^19 (+14 more)

### Community 1 - "VocabExamSession.tsx"
Cohesion: 0.16
Nodes (14): Props, VALID_MODES, VocabExamModePage(), MondaiInstruction(), Props, Props, AnswerState, isUsageDetail() (+6 more)

### Community 2 - "normalizeDokkaiLimit"
Cohesion: 0.23
Nodes (16): dynamic, GET(), PATCH(), dynamic, GET(), POST(), dynamic, GET() (+8 more)

### Community 3 - "AdminKanjiVocabTab.tsx"
Cohesion: 0.11
Nodes (15): AdminKanjiPage(), handleSave(), AdminKanjiRow, EMPTY_FORM, KanjiFormState, SoundHookItem, splitCsv(), AdminExampleItem (+7 more)

### Community 4 - "[subLevel]/quiz/page.tsx"
Cohesion: 0.06
Nodes (49): 2026-11-27 — Ponytail Audit Cleanup, 2026-11-29 — Proposed Plan: Dedicated Nested URLs for Every Exam & Quiz Page, 2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation, Findings, Implementation & Completion Report, Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval) (+41 more)

### Community 5 - "types.ts"
Cohesion: 0.25
Nodes (13): Props, FONT_SIZES, Props, DokkaiQueryOptions, DOKKAI_DONE_STORAGE_KEY, DOKKAI_KIND_LABELS, DOKKAI_LAST_LIST_SESSION_KEY, DOKKAI_PAGE_SIZES (+5 more)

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

### Community 12 - "next"
Cohesion: 0.13
Nodes (8): nextConfig, lucide-react, next, AuthErrorContent(), AuthErrorPage(), SetPasswordPage(), LEVELS, ApplySenseiPage()

### Community 13 - "POST /api/auth/register"
Cohesion: 0.29
Nodes (5): Progress Engine, POST /api/auth/register, GET / POST /api/user/progress, User Model, UserProgress Model

### Community 14 - "KanjiPaham App Icon (src/app/icon.png)"
Cohesion: 0.33
Nodes (7): KanjiPaham App Icon (src/app/icon.png), Japanese Motifs (Rising Sun, Pagoda, Mount Fuji, Sakura), Open Book Displaying Kanji (漢字), KanjiPaham Brand Name, Shiba Inu Mascot Wearing Hachimaki, Indonesian Tagline: Kanji Jadi Lebih Mudah, Japanese Tagline: 学んで、もっとわかる

### Community 16 - "POST /api/user/quiz-result"
Cohesion: 0.67
Nodes (3): POST /api/user/quiz-result, QuizResult Model, WeakKanji Model

### Community 25 - "useLanguage"
Cohesion: 0.22
Nodes (11): 2026-11-28 — Login UX, Pointer Cursors, Standalone Burgundy Admin Portal, `/dashboard/kanji` CRUD, and Global `BIZ UDPGothic` Japanese Font, Implementation & Completion Report, Proposed Plan & User Request, AppShell(), BottomNav(), Props, useLanguage(), Theme (+3 more)

### Community 26 - "Decision & Implementation Log"
Cohesion: 0.06
Nodes (33): 2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets, 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`), 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment), 2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`), 2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`, 2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic`, 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket, 2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`) (+25 more)

### Community 27 - "requireStaff"
Cohesion: 0.16
Nodes (16): DELETE(), dynamic, GET(), PATCH(), DELETE(), dynamic, GET(), PATCH() (+8 more)

### Community 29 - "audio-storage.ts"
Cohesion: 0.14
Nodes (24): 2026-11-28 — ElevenLabs CLI Onboarding & Official SDK Integration (`@elevenlabs/elevenlabs-js`), 2026-11-29 — Proposed Plan: Dual ElevenLabs Voice Presets (`Cewek` & `Cowok`) + Selector UI, Findings, Implementation & Completion Report, Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval (+16 more)

### Community 30 - "kanji.ts"
Cohesion: 0.11
Nodes (25): Implementation & Completion Report, dynamic, GET(), LevelPage(), SubLevelPage(), dynamic, RadicalsPage(), RadicalDetailPage() (+17 more)

### Community 31 - "questions/page.tsx"
Cohesion: 0.15
Nodes (6): QuestionBankRow, QuestionPreview, QuestionsDashboard(), AdminBankItemsModal(), CustomQuestionItem, Props

### Community 32 - "auth"
Cohesion: 0.07
Nodes (38): bcryptjs@^3.0.3, bcryptjs, dynamic, GET(), isStaff(), POST(), dynamic, POST() (+30 more)

### Community 33 - "QuizRecap.tsx"
Cohesion: 0.16
Nodes (13): 2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation), Findings, Implementation & Completion Report (17.7, 17.8, 17.9), Order of work, Proposed Plan (Awaiting User Approval), User Approval (Updated 17.9), AnswerState, JLPTQuestion (+5 more)

### Community 34 - "AdminAudioField"
Cohesion: 0.21
Nodes (10): 2026-11-29 — Proposed Plan & Approval: Upgrade `AdminAudioField` with ElevenLabs v3 Script Editor, Tag Chips, Speed Selector, & AI Prompt Copy, Implementation & Completion Report, Implementation Plan, User Request & Approval, AdminAudioField(), handleCopyAiPrompt(), handleElevenLabsGenerate(), insertTag() (+2 more)

### Community 35 - "types.ts"
Cohesion: 0.48
Nodes (4): KanaPage(), KanaClient(), Props, KanaEntry

### Community 36 - "seed-kanji.ts"
Cohesion: 0.05
Nodes (50): DATA_DIR, downloadSvg(), KanjiEntry, loadEntries(), main(), sleep(), SVG_DIR, main() (+42 more)

### Community 37 - "KanjiCard"
Cohesion: 0.24
Nodes (9): 2026-11-27 — Dokkai Kanji Reference (New Tab) & Japanese Radicals Circle Browser (`/learn/radicals`), Implementation & Completion Report, Proposed Plan & User Approval, KanjiDetailPage(), RadicalKanjiDetailPage(), KanjiCard(), KanjiNavigation(), Props (+1 more)

### Community 38 - "AdminAudioField.tsx"
Cohesion: 0.25
Nodes (7): AudioStatus, DEFAULT_VOICE_OPTIONS, Props, SPEED_PRESETS, V3_TAGS, VoiceOption, VoicePreset

### Community 39 - "next-auth"
Cohesion: 0.40
Nodes (4): next-auth@^5.0.0-beta.32, next-auth, next-auth, Session

### Community 40 - "exercises.ts"
Cohesion: 0.26
Nodes (9): dynamic, VocabExamPage(), VocabExamPractice(), getVocabExamCounts, loadDokkaiPassagesUncached(), loadVocabExamQuestionsUncached(), parseStringRecord(), parseVocabWrongMap() (+1 more)

### Community 41 - "useAdminUrlPagination"
Cohesion: 0.16
Nodes (13): 2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls, Implementation & Completion Report, Implementation Plan, User Request & Approval, ApplicationRow, ApplicationsDashboardPage(), AdminVocabExamPage(), EMPTY_FORM (+5 more)

### Community 42 - "DokkaiPractice"
Cohesion: 0.18
Nodes (9): 2026-11-29 — Proposed Plan: Remove Web Speech Fallback When `audioUrl` Exists in DB & Sync `DokkaiPractice` Props, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Confirmation), User Approval, buildDokkaiUrl(), DokkaiPractice(), saveLastListUrl() (+1 more)

### Community 44 - "app/layout.tsx"
Cohesion: 0.12
Nodes (18): 2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers, Diagnostic Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval, LoginForm(), handleSubmit(), LoginPage() (+10 more)

### Community 45 - "dashboard/dokkai/page.tsx"
Cohesion: 0.29
Nodes (4): AdminDokkaiPage(), DokkaiQ, DokkaiRow, EMPTY_DOC

### Community 47 - "seed-exercises.ts"
Cohesion: 0.20
Nodes (11): fetchJson(), main(), normalizeUsageWrong(), RawDokkaiPassage, RawDokkaiQuestion, RawVocabExamEntry, RawVocabPara, RawVocabUsage (+3 more)

### Community 48 - "VocabExamQuestion"
Cohesion: 0.24
Nodes (10): 2026-11-28 — Proposed Plan: Admin Content CMS (Vocab, Mnemonic, Dokkai, Quiz) & Hybrid Audio (Manual Upload + Supabase Storage), Implementation & Completion Report, Implementation & Completion Report (17.10), Proposed Plan & Cost Analysis (Awaiting User Approval), User Approval & Rationale, dynamic, GET(), getVocabExamQuestions (+2 more)

### Community 50 - "[character]/vocab/route.ts"
Cohesion: 0.33
Nodes (5): DELETE(), dynamic, PATCH(), POST(), VocabPayload

### Community 51 - "react"
Cohesion: 0.27
Nodes (6): react, Language, LanguageContext, LanguageContextType, LEVEL_BADGE_COLORS, renderFuriganaText()

### Community 52 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.5, eslint, eslint-config-next

### Community 53 - "admin.ts"
Cohesion: 0.60
Nodes (4): DashboardPage(), dynamic, getAdminDashboardCounts, getPendingApplicationsCount

### Community 54 - "useJapaneseSpeech"
Cohesion: 0.53
Nodes (5): getSpeechSupportServerSnapshot(), getSpeechSupportSnapshot(), noopSubscribe(), useJapaneseSpeech(), UseJapaneseSpeechReturn

### Community 55 - "getDokkaiPassageBySlug"
Cohesion: 0.18
Nodes (12): 2026-11-29 — Proposed Plan: Dokkai `[slug]` Previous/Next Buttons + Keyboard Navigation, and `docs/task.md` Phase 17 Tracker, Extended Plan 17.8 (Awaiting User Approval), Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Answer, DokkaiDetailPage(), Props (+4 more)

### Community 56 - "2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`), Implementation & Completion Report, Proposed Action (Awaiting User Confirmation), Target & Configuration Check, User Approval

### Community 57 - "useToast"
Cohesion: 0.22
Nodes (10): RegisterPage(), GitHubIcon(), InfoPage(), InstagramIcon(), LinkedInIcon(), Toast, ToastContext, ToastContextType (+2 more)

### Community 58 - "2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval

### Community 59 - "admin/dokkai/route.ts"
Cohesion: 0.40
Nodes (4): dynamic, GET(), POST(), QuestionInput

### Community 60 - "@prisma/client"
Cohesion: 0.18
Nodes (9): @prisma/client@^5.22.0, @prisma/client, DELETE(), dynamic, PATCH(), QuestionInput, dynamic, GET() (+1 more)

## Knowledge Gaps
- **25 isolated node(s):** `{ GET, POST }`, `Progress Engine`, `User Model`, `KanjiPaham Brand Name`, `Japanese Motifs (Rising Sun, Pagoda, Mount Fuji, Sakura)` (+20 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 321 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `package.json`, `VocabExamSession.tsx`, `normalizeDokkaiLimit`, `[subLevel]/quiz/page.tsx`, `types.ts`, `dependencies`, `useLanguage`, `requireStaff`, `audio-storage.ts`, `kanji.ts`, `auth`, `QuizRecap.tsx`, `KanjiCard`, `exercises.ts`, `app/layout.tsx`, `VocabExamQuestion`, `[character]/vocab/route.ts`, `react`, `admin.ts`, `getDokkaiPassageBySlug`, `useToast`, `admin/dokkai/route.ts`, `@prisma/client`?**
  _High betweenness centrality (0.195) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `requireStaff()` (e.g. with `Findings` and `Implementation & Completion Report`) actually correct?**
  _`requireStaff()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `{ GET, POST }`, `Progress Engine`, `User Model` to the rest of the system?**
  _25 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1225296442687747 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `next` to `package.json`, `VocabExamSession.tsx`, `AdminKanjiVocabTab.tsx`, `[subLevel]/quiz/page.tsx`, `types.ts`, `dependencies`, `useLanguage`, `kanji.ts`, `questions/page.tsx`, `auth`, `QuizRecap.tsx`, `KanjiCard`, `AdminAudioField.tsx`, `useAdminUrlPagination`, `app/layout.tsx`, `dashboard/dokkai/page.tsx`, `react`, `admin.ts`, `useToast`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `AdminKanjiVocabTab.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1067193675889328 - nodes in this community are weakly interconnected._
- **Why does `Decision & Implementation Log` connect `Decision & Implementation Log` to `QuizRecap.tsx`, `AdminAudioField`, `[subLevel]/quiz/page.tsx`, `KanjiCard`, `useAdminUrlPagination`, `DokkaiPractice`, `app/layout.tsx`, `VocabExamQuestion`, `getDokkaiPassageBySlug`, `2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)`, `useLanguage`, `2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001``, `audio-storage.ts`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._