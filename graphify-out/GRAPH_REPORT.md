# Graph Report - web belajar kanji  (2026-11-29)

## Corpus Check
- 137 files · ~994,359 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 6, .ndjson 2, .example 1)

## Summary
- 835 nodes · 1723 edges · 62 communities (48 shown, 14 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 108 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e8276a9b`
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
- JlptQuizSession.tsx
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
- requireStaff
- ATTRIBUTION.md
- audio-storage.ts
- lucide-react
- AdminBankItemsModal
- auth
- QuizRecap.tsx
- AdminAudioField
- types.ts
- seed-db.ts
- saveQuizAttempt
- AdminAudioField.tsx
- next-auth
- useLanguage
- useAdminUrlPagination
- DokkaiPractice
- useLanguage
- dashboard/dokkai/page.tsx
- quiz.ts
- exercises/vocab/route.ts
- [character]/vocab/route.ts
- 2026-11-29 — Proposed Plan: Dedicated Nested URLs for Every Exam & Quiz Page
- admin/kanji/route.ts
- admin.ts
- useJapaneseSpeech
- exercises.ts
- 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)
- lucide-react
- 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`
- register/route.ts
- dokkai/[id]/route.ts
- @types/bcryptjs@^2.4.6

## God Nodes (most connected - your core abstractions)
1. `next` - 66 edges
2. `lucide-react` - 40 edges
3. `auth` - 37 edges
4. `requireStaff()` - 36 edges
5. `react` - 35 edges
6. `useLanguage()` - 31 edges
7. `Decision & Implementation Log` - 26 edges
8. `prisma` - 26 edges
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

## Communities (62 total, 14 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.11
Nodes (25): eslintConfig, devDependencies, eslint@^9, eslint-config-next@16.3.5, prisma@^5.22.0, tailwindcss@^4, @tailwindcss/postcss@^4, tsx@^4.23.13 (+17 more)

### Community 1 - "VocabExamSession.tsx"
Cohesion: 0.19
Nodes (12): Props, VALID_MODES, VocabExamModePage(), MondaiInstruction(), Props, AnswerState, isUsageDetail(), Props (+4 more)

### Community 2 - "normalizeDokkaiLimit"
Cohesion: 0.21
Nodes (18): @prisma/client, GET(), dynamic, GET(), QuestionInput, GET(), dynamic, GET() (+10 more)

### Community 3 - "AdminKanjiVocabTab.tsx"
Cohesion: 0.11
Nodes (15): AdminKanjiPage(), handleSave(), AdminKanjiRow, EMPTY_FORM, KanjiFormState, SoundHookItem, splitCsv(), AdminExampleItem (+7 more)

### Community 4 - "[subLevel]/quiz/page.tsx"
Cohesion: 0.16
Nodes (14): AnswerState, Mode, QuizHeader(), QuizPage(), goMCQNext(), nextCard(), persistSubLevelAttempt(), startFlashcard() (+6 more)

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
Nodes (17): dependencies, @auth/prisma-adapter@^2.11.3, @elevenlabs/elevenlabs-js@^2.80.0, lucide-react@^1.45.0, mammoth@^1.12.3, next@16.3.5, nextjs-toploader@^3.9.17, pdf-parse@^2.4.5 (+9 more)

### Community 12 - "JlptQuizSession.tsx"
Cohesion: 0.26
Nodes (9): Implementation & Completion Report, AnswerState, JLPTQuestion, JlptQuizSession(), Props, renderUnderlinedPrompt(), getKanjiOptionFontSize(), hasJapanese() (+1 more)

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
Cohesion: 0.05
Nodes (39): 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`), 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment), 2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`), 2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`, 2026-11-27 — Ponytail Audit Cleanup, 2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic`, 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket, 2026-11-29 — Plan & Approval: Admin Panel Caching, Missing Pagination, & URL-Synced Pagination Controls (+31 more)

### Community 27 - "requireStaff"
Cohesion: 0.14
Nodes (18): POST(), DELETE(), dynamic, GET(), PATCH(), DELETE(), dynamic, GET() (+10 more)

### Community 29 - "audio-storage.ts"
Cohesion: 0.18
Nodes (20): 2026-11-28 — ElevenLabs CLI Onboarding & Official SDK Integration (`@elevenlabs/elevenlabs-js`), Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), ALLOWED_AUDIO_MIME, dynamic, GET(), POST() (+12 more)

### Community 30 - "lucide-react"
Cohesion: 0.06
Nodes (44): 2026-11-27 — Dokkai Kanji Reference (New Tab) & Japanese Radicals Circle Browser (`/learn/radicals`), Implementation & Completion Report, Proposed Plan & User Approval, nextConfig, next, dynamic, GET(), SetPasswordPage() (+36 more)

### Community 31 - "AdminBankItemsModal"
Cohesion: 0.29
Nodes (5): 2026-11-29 — Proposed Plan: Dual ElevenLabs Voice Presets (`Cewek` & `Cowok`) + Selector UI, Findings, Implementation & Completion Report, User Approval, AdminBankItemsModal()

### Community 32 - "auth"
Cohesion: 0.10
Nodes (26): dynamic, PATCH(), dynamic, POST(), dynamic, POST(), dynamic, POST() (+18 more)

### Community 33 - "QuizRecap.tsx"
Cohesion: 0.20
Nodes (10): 2026-11-29 — Proposed Plan 17.9: Persist Per-User Quiz History in DB (Analytics Foundation), Findings, Implementation & Completion Report (17.7, 17.8, 17.9), Order of work, Proposed Plan (Awaiting User Approval), User Approval (Updated 17.9), FilterMode, Props (+2 more)

### Community 34 - "AdminAudioField"
Cohesion: 0.21
Nodes (10): 2026-11-29 — Proposed Plan & Approval: Upgrade `AdminAudioField` with ElevenLabs v3 Script Editor, Tag Chips, Speed Selector, & AI Prompt Copy, Implementation & Completion Report, Implementation Plan, User Request & Approval, AdminAudioField(), handleCopyAiPrompt(), handleElevenLabsGenerate(), insertTag() (+2 more)

### Community 35 - "types.ts"
Cohesion: 0.48
Nodes (4): KanaPage(), KanaClient(), Props, KanaEntry

### Community 36 - "seed-db.ts"
Cohesion: 0.05
Nodes (46): 2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets, 2026-11-28 — Proposed Plan: Admin Content CMS (Vocab, Mnemonic, Dokkai, Quiz) & Hybrid Audio (Manual Upload + Supabase Storage), 2026-11-29 — Proposed Plan: Caching, Lean Queries & DB Indexes for All Remaining DB-Backed Pages (`/learn/*`, `/learn/radicals/*`, `/quiz/vocab`, `/profile`), Audit Findings, Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Proposed Plan & Cost Analysis (Awaiting User Approval) (+38 more)

### Community 37 - "saveQuizAttempt"
Cohesion: 0.28
Nodes (8): DokkaiReader(), markDone(), selectAnswer(), extractUniqueKanji(), goNext(), goNext(), getOrCreateGuestId(), saveQuizAttempt()

### Community 38 - "AdminAudioField.tsx"
Cohesion: 0.25
Nodes (7): AudioStatus, DEFAULT_VOICE_OPTIONS, Props, SPEED_PRESETS, V3_TAGS, VoiceOption, VoicePreset

### Community 39 - "next-auth"
Cohesion: 0.40
Nodes (4): next-auth@^5.0.0-beta.32, next-auth, next-auth, Session

### Community 40 - "useLanguage"
Cohesion: 0.39
Nodes (6): dynamic, VocabExamPage(), useLanguage(), Props, VocabExamPractice(), getVocabExamCounts

### Community 41 - "useAdminUrlPagination"
Cohesion: 0.13
Nodes (13): Implementation & Completion Report, ApplicationRow, ApplicationsDashboardPage(), QuestionBankRow, QuestionPreview, QuestionsDashboard(), AdminVocabExamPage(), EMPTY_FORM (+5 more)

### Community 42 - "DokkaiPractice"
Cohesion: 0.29
Nodes (4): buildDokkaiUrl(), DokkaiPractice(), saveLastListUrl(), getPageWindow()

### Community 44 - "useLanguage"
Cohesion: 0.06
Nodes (39): 2026-11-28 — Login UX, Pointer Cursors, Standalone Burgundy Admin Portal, `/dashboard/kanji` CRUD, and Global `BIZ UDPGothic` Japanese Font, 2026-11-29 — Proposed Plan: Batch `short` Dokkai Audio (50% Credits), Running Server & ESLint Fixes, & Sticky Admin Table Headers, Diagnostic Findings, Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Proposed Plan & User Request, User Approval (+31 more)

### Community 45 - "dashboard/dokkai/page.tsx"
Cohesion: 0.29
Nodes (4): AdminDokkaiPage(), DokkaiQ, DokkaiRow, EMPTY_DOC

### Community 47 - "quiz.ts"
Cohesion: 0.20
Nodes (12): 2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Root Cause, User Approval, JlptLevelQuizPage(), Props, GlobalQuizPage() (+4 more)

### Community 48 - "exercises/vocab/route.ts"
Cohesion: 0.36
Nodes (6): dynamic, GET(), dynamic, GET(), getVocabExamQuestions, shuffle()

### Community 50 - "[character]/vocab/route.ts"
Cohesion: 0.33
Nodes (5): DELETE(), dynamic, PATCH(), POST(), VocabPayload

### Community 51 - "2026-11-29 — Proposed Plan: Dedicated Nested URLs for Every Exam & Quiz Page"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Dedicated Nested URLs for Every Exam & Quiz Page, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval

### Community 52 - "admin/kanji/route.ts"
Cohesion: 0.53
Nodes (5): dynamic, GET(), isStaff(), POST(), kanjiToSvgFilename()

### Community 53 - "admin.ts"
Cohesion: 0.60
Nodes (4): DashboardPage(), dynamic, getAdminDashboardCounts, getPendingApplicationsCount

### Community 54 - "useJapaneseSpeech"
Cohesion: 0.53
Nodes (5): getSpeechSupportServerSnapshot(), getSpeechSupportSnapshot(), noopSubscribe(), useJapaneseSpeech(), UseJapaneseSpeechReturn

### Community 55 - "exercises.ts"
Cohesion: 0.20
Nodes (12): Implementation & Completion Report, DokkaiDetailPage(), Props, getDokkaiPassageBySlug(), getDokkaiPassages, loadDokkaiPassagesUncached(), loadVocabExamQuestionsUncached(), parseStringRecord() (+4 more)

### Community 56 - "2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`), Implementation & Completion Report, Proposed Action (Awaiting User Confirmation), Target & Configuration Check, User Approval

### Community 57 - "lucide-react"
Cohesion: 0.14
Nodes (17): lucide-react, react, AuthErrorContent(), AuthErrorPage(), RegisterPage(), GitHubIcon(), InfoPage(), InstagramIcon() (+9 more)

### Community 58 - "2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`"
Cohesion: 0.40
Nodes (5): 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`, Findings, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), User Approval

### Community 59 - "register/route.ts"
Cohesion: 0.40
Nodes (3): bcryptjs@^3.0.3, bcryptjs, dynamic

### Community 60 - "dokkai/[id]/route.ts"
Cohesion: 0.40
Nodes (4): DELETE(), dynamic, PATCH(), QuestionInput

## Knowledge Gaps
- **25 isolated node(s):** `{ GET, POST }`, `Progress Engine`, `User Model`, `KanjiPaham Brand Name`, `Japanese Motifs (Rising Sun, Pagoda, Mount Fuji, Sakura)` (+20 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 321 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `lucide-react` to `package.json`, `VocabExamSession.tsx`, `normalizeDokkaiLimit`, `[subLevel]/quiz/page.tsx`, `types.ts`, `dependencies`, `JlptQuizSession.tsx`, `requireStaff`, `audio-storage.ts`, `auth`, `useLanguage`, `useLanguage`, `quiz.ts`, `exercises/vocab/route.ts`, `[character]/vocab/route.ts`, `admin/kanji/route.ts`, `admin.ts`, `exercises.ts`, `lucide-react`, `register/route.ts`, `dokkai/[id]/route.ts`?**
  _High betweenness centrality (0.197) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `requireStaff()` (e.g. with `Findings` and `Implementation & Completion Report`) actually correct?**
  _`requireStaff()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `{ GET, POST }`, `Progress Engine`, `User Model` to the rest of the system?**
  _25 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.10541310541310542 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `package.json`, `auth`, `VocabExamSession.tsx`, `AdminKanjiVocabTab.tsx`, `[subLevel]/quiz/page.tsx`, `types.ts`, `AdminAudioField.tsx`, `QuizRecap.tsx`, `useLanguage`, `useAdminUrlPagination`, `dependencies`, `useLanguage`, `dashboard/dokkai/page.tsx`, `JlptQuizSession.tsx`, `quiz.ts`, `admin.ts`, `lucide-react`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `AdminKanjiVocabTab.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1067193675889328 - nodes in this community are weakly interconnected._
- **Why does `Decision & Implementation Log` connect `Decision & Implementation Log` to `QuizRecap.tsx`, `AdminAudioField`, `seed-db.ts`, `useLanguage`, `quiz.ts`, `2026-11-29 — Proposed Plan: Dedicated Nested URLs for Every Exam & Quiz Page`, `2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`)`, `2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001``, `audio-storage.ts`, `lucide-react`, `AdminBankItemsModal`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._