# Graph Report - web belajar kanji  (2026-11-29)

## Corpus Check
- 124 files · ~984,479 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 6, .ndjson 2, .example 1)

## Summary
- 723 nodes · 1392 edges · 51 communities (38 shown, 13 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 71 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `44fa2d7e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- useLanguage
- auth
- AdminKanjiVocabTab.tsx
- useLanguage
- seed-db.ts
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
- seed-kanji.ts
- AdminBankItemsModal.tsx
- Decision & Implementation Log
- ATTRIBUTION.md
- requireStaff
- types.ts
- prisma.ts
- VocabExamPractice.tsx
- [character]/vocab/route.ts
- AdminAudioField
- seed-exercises.ts
- eslint.config.mjs
- useToast
- lucide-react
- next-auth
- DokkaiPractice.tsx
- quiz/dokkai/page.tsx
- react
- KanaClient.tsx
- useJapaneseSpeech
- next
- info/page.tsx
- parse/route.ts

## God Nodes (most connected - your core abstractions)
1. `next` - 57 edges
2. `lucide-react` - 35 edges
3. `requireStaff()` - 34 edges
4. `auth` - 33 edges
5. `react` - 31 edges
6. `prisma` - 24 edges
7. `useLanguage()` - 23 edges
8. `useToast()` - 21 edges
9. `DokkaiPractice()` - 21 edges
10. `Decision & Implementation Log` - 17 edges

## Surprising Connections (you probably didn't know these)
- `Proposed Plan (Awaiting User Approval)` --references--> `VocabExamQuestion`  [INFERRED]
  log.md → src/lib/types.ts
- `Target & Configuration Check` --references--> `DokkaiPassage`  [INFERRED]
  log.md → src/lib/types.ts
- `Implementation & Completion Report` --references--> `renderFuriganaText()`  [INFERRED]
  log.md → src/lib/ruby.tsx
- `Implementation & Completion Report` --references--> `MondaiInstruction()`  [INFERRED]
  log.md → src/components/MondaiInstruction.tsx
- `Proposed Plan & User Approval` --references--> `KanjiCard()`  [INFERRED]
  log.md → src/components/KanjiCard.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **KanjiPaham Core Learning & Assessment Loop** — readme_kana_module, readme_kanji_curriculum, readme_kanjicard, readme_quiz_system, readme_weak_kanji_tracker [EXTRACTED 1.00]
- **KanjiPaham Authentication & Security Architecture** — docs_security_password_policy, docs_security_auth_flow, docs_security_api_protection, docs_task_oauth_password_gate, readme_multi_role_auth [INFERRED 0.95]
- **KanjiPaham Data & Localization Pipeline** — docs_architecture_kanji_data_source, docs_architecture_kanjivg_hex_convention, docs_task_jaisho_localization, docs_task_hybrid_kanji_fetching, readme_model_kanji [INFERRED 0.95]

## Communities (51 total, 13 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, prisma@^5.22.0, tailwindcss@^4, @tailwindcss/postcss@^4, tsx@^4.23.13, @types/bcryptjs@^2.4.6, @types/node@^20, @types/react@^19 (+14 more)

### Community 1 - "useLanguage"
Cohesion: 0.08
Nodes (33): 2026-11-28 — Login UX, Pointer Cursors, Standalone Burgundy Admin Portal, `/dashboard/kanji` CRUD, and Global `BIZ UDPGothic` Japanese Font, Implementation & Completion Report, Proposed Plan & User Request, DashboardLayout(), metadata, RootLayout(), viewport, dynamic (+25 more)

### Community 2 - "auth"
Cohesion: 0.13
Nodes (21): dynamic, GET(), PATCH(), dynamic, GET(), POST(), dynamic, POST() (+13 more)

### Community 3 - "AdminKanjiVocabTab.tsx"
Cohesion: 0.11
Nodes (15): AdminKanjiPage(), handleSave(), AdminKanjiRow, EMPTY_FORM, KanjiFormState, SoundHookItem, splitCsv(), AdminExampleItem (+7 more)

### Community 4 - "useLanguage"
Cohesion: 0.07
Nodes (33): 2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation, Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Root Cause, User Approval, dynamic, GET() (+25 more)

### Community 5 - "seed-db.ts"
Cohesion: 0.12
Nodes (21): DATA_DIR, downloadSvg(), KanjiEntry, loadEntries(), main(), sleep(), SVG_DIR, main() (+13 more)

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

### Community 12 - "next"
Cohesion: 0.12
Nodes (24): Implementation & Completion Report, dynamic, GET(), isStaff(), POST(), dynamic, GET(), LevelPage() (+16 more)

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

### Community 26 - "AdminBankItemsModal.tsx"
Cohesion: 0.16
Nodes (9): QuestionBankRow, QuestionPreview, QuestionsDashboard(), fetchBanks(), handleDeleteConfirm(), handleSaveBank(), AdminBankItemsModal(), CustomQuestionItem (+1 more)

### Community 27 - "Decision & Implementation Log"
Cohesion: 0.05
Nodes (51): 2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets, 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`), 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment), 2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`, 2026-11-27 — Ponytail Audit Cleanup, 2026-11-28 — ElevenLabs CLI Onboarding & Official SDK Integration (`@elevenlabs/elevenlabs-js`), 2026-11-28 — Proposed Plan: Admin Content CMS (Vocab, Mnemonic, Dokkai, Quiz) & Hybrid Audio (Manual Upload + Supabase Storage), 2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic` (+43 more)

### Community 29 - "requireStaff"
Cohesion: 0.13
Nodes (21): DELETE(), dynamic, PATCH(), QuestionInput, dynamic, GET(), POST(), QuestionInput (+13 more)

### Community 30 - "types.ts"
Cohesion: 0.20
Nodes (13): Props, DokkaiQueryOptions, getDokkaiPassages, loadDokkaiPassagesUncached(), loadVocabExamQuestionsUncached(), parseStringRecord(), parseVocabWrongMap(), DEFAULT_DOKKAI_LIMIT (+5 more)

### Community 31 - "prisma.ts"
Cohesion: 0.20
Nodes (8): @prisma/client, DELETE(), dynamic, PATCH(), dynamic, GET(), POST(), globalForPrisma

### Community 32 - "VocabExamPractice.tsx"
Cohesion: 0.13
Nodes (15): 2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`), Implementation & Completion Report, Proposed Plan & User Request, dynamic, VocabExamPage(), MondaiInstruction(), Props, AnswerState (+7 more)

### Community 33 - "[character]/vocab/route.ts"
Cohesion: 0.33
Nodes (5): DELETE(), dynamic, PATCH(), POST(), VocabPayload

### Community 34 - "AdminAudioField"
Cohesion: 0.12
Nodes (10): AdminDokkaiPage(), DokkaiQ, DokkaiRow, EMPTY_DOC, AdminVocabExamPage(), EMPTY_FORM, VocabExamRow, AdminAudioField() (+2 more)

### Community 35 - "seed-exercises.ts"
Cohesion: 0.17
Nodes (15): Implementation & Completion Report, Proposed Plan & Cost Analysis (Awaiting User Approval), fetchJson(), main(), normalizeUsageWrong(), RawDokkaiPassage, RawDokkaiQuestion, RawVocabExamEntry (+7 more)

### Community 36 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.5, eslint, eslint-config-next

### Community 37 - "useToast"
Cohesion: 0.15
Nodes (12): LoginForm(), LoginPage(), RegisterPage(), ApplicationRow, ApplicationsDashboardPage(), fetchApps(), handleAction(), Toast (+4 more)

### Community 38 - "lucide-react"
Cohesion: 0.20
Nodes (10): 2026-11-27 — Dokkai Kanji Reference (New Tab) & Japanese Radicals Circle Browser (`/learn/radicals`), Implementation & Completion Report, Proposed Plan & User Approval, lucide-react, KanjiDetailPage(), LEVELS, RadicalKanjiDetailPage(), KanjiCard() (+2 more)

### Community 39 - "next-auth"
Cohesion: 0.40
Nodes (4): next-auth@^5.0.0-beta.32, next-auth, next-auth, Session

### Community 40 - "DokkaiPractice.tsx"
Cohesion: 0.17
Nodes (8): buildDokkaiUrl(), DokkaiPractice(), markDone(), selectAnswer(), extractUniqueKanji(), FONT_SIZES, getPageWindow(), KIND_LABELS

### Community 41 - "quiz/dokkai/page.tsx"
Cohesion: 0.35
Nodes (12): Implementation & Completion Report, dynamic, GET(), DokkaiPage(), Props, handlePopState(), pickKanjiMapForPassages(), queryDokkaiPassages() (+4 more)

### Community 42 - "react"
Cohesion: 0.18
Nodes (7): react, AuthErrorContent(), AuthErrorPage(), SetPasswordPage(), ApplySenseiPage(), Props, renderFuriganaText()

### Community 44 - "KanaClient.tsx"
Cohesion: 0.48
Nodes (4): KanaPage(), KanaClient(), Props, KanaEntry

### Community 45 - "useJapaneseSpeech"
Cohesion: 0.53
Nodes (5): getSpeechSupportServerSnapshot(), getSpeechSupportSnapshot(), noopSubscribe(), useJapaneseSpeech(), UseJapaneseSpeechReturn

### Community 47 - "next"
Cohesion: 0.14
Nodes (8): nextConfig, bcryptjs, next, dynamic, dynamic, POST(), config, proxy()

### Community 48 - "info/page.tsx"
Cohesion: 0.70
Nodes (4): GitHubIcon(), InfoPage(), InstagramIcon(), LinkedInIcon()

### Community 50 - "parse/route.ts"
Cohesion: 0.67
Nodes (3): dynamic, pdfParse, POST()

## Knowledge Gaps
- **25 isolated node(s):** `{ GET, POST }`, `Progress Engine`, `User Model`, `KanjiPaham Brand Name`, `Japanese Motifs (Rising Sun, Pagoda, Mount Fuji, Sakura)` (+20 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 283 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `package.json`, `useLanguage`, `auth`, `useLanguage`, `dependencies`, `next`, `Decision & Implementation Log`, `requireStaff`, `types.ts`, `prisma.ts`, `VocabExamPractice.tsx`, `[character]/vocab/route.ts`, `useToast`, `lucide-react`, `DokkaiPractice.tsx`, `quiz/dokkai/page.tsx`, `react`, `info/page.tsx`, `parse/route.ts`?**
  _High betweenness centrality (0.224) - this node is a cross-community bridge._
- **What connects `{ GET, POST }`, `Progress Engine`, `User Model` to the rest of the system?**
  _25 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1225296442687747 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `package.json`, `useLanguage`, `AdminAudioField`, `AdminKanjiVocabTab.tsx`, `auth`, `useToast`, `useLanguage`, `VocabExamPractice.tsx`, `DokkaiPractice.tsx`, `react`, `dependencies`, `next`, `info/page.tsx`, `AdminBankItemsModal.tsx`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Should `useLanguage` be split into smaller, more focused modules?**
  _Cohesion score 0.0782312925170068 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `package.json`, `useLanguage`, `AdminAudioField`, `AdminKanjiVocabTab.tsx`, `useLanguage`, `useToast`, `lucide-react`, `VocabExamPractice.tsx`, `DokkaiPractice.tsx`, `dependencies`, `KanaClient.tsx`, `useJapaneseSpeech`, `info/page.tsx`, `AdminBankItemsModal.tsx`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Should `auth` be split into smaller, more focused modules?**
  _Cohesion score 0.12873563218390804 - nodes in this community are weakly interconnected._