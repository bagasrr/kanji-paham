# Graph Report - web belajar kanji  (2026-11-29)

## Corpus Check
- 124 files · ~985,185 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 6, .ndjson 2, .example 1)

## Summary
- 734 nodes · 1408 edges · 47 communities (34 shown, 13 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 76 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c83bd9b1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- useLanguage
- next
- AdminKanjiVocabTab.tsx
- useLanguage
- seed-db.ts
- Project Task Tracker (Phases 1-16)
- compilerOptions
- db
- KanjiCard Component
- scripts
- dependencies
- QuestionsDashboard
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
- react
- types.ts
- AdminAudioField
- VocabExamPractice.tsx
- eslint.config.mjs
- useToast
- next-auth
- lucide-react
- DokkaiPractice.tsx
- kanji.ts
- quiz/dokkai/page.tsx
- seed-exercises.ts
- KanaClient.tsx
- info/page.tsx

## God Nodes (most connected - your core abstractions)
1. `next` - 57 edges
2. `lucide-react` - 35 edges
3. `requireStaff()` - 34 edges
4. `auth` - 33 edges
5. `react` - 31 edges
6. `prisma` - 24 edges
7. `DokkaiPractice()` - 23 edges
8. `useLanguage()` - 23 edges
9. `useToast()` - 21 edges
10. `Decision & Implementation Log` - 19 edges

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

## Communities (47 total, 13 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, prisma@^5.22.0, tailwindcss@^4, @tailwindcss/postcss@^4, tsx@^4.23.13, @types/bcryptjs@^2.4.6, @types/node@^20, @types/react@^19 (+14 more)

### Community 1 - "useLanguage"
Cohesion: 0.11
Nodes (22): 2026-11-28 — Login UX, Pointer Cursors, Standalone Burgundy Admin Portal, `/dashboard/kanji` CRUD, and Global `BIZ UDPGothic` Japanese Font, Implementation & Completion Report, Proposed Plan & User Request, DashboardLayout(), metadata, RootLayout(), viewport, AppShell() (+14 more)

### Community 2 - "next"
Cohesion: 0.06
Nodes (42): nextConfig, bcryptjs@^3.0.3, bcryptjs, next, dynamic, GET(), PATCH(), dynamic (+34 more)

### Community 3 - "AdminKanjiVocabTab.tsx"
Cohesion: 0.11
Nodes (15): AdminKanjiPage(), handleSave(), AdminKanjiRow, EMPTY_FORM, KanjiFormState, SoundHookItem, splitCsv(), AdminExampleItem (+7 more)

### Community 4 - "useLanguage"
Cohesion: 0.08
Nodes (29): 2026-11-29 — Proposed Plan: Fix `/quiz` Level Selection URL & Browser Back Navigation, Implementation & Completion Report, Implementation & Completion Report, Proposed Plan (Awaiting User Approval), Root Cause, User Approval, dynamic, GET() (+21 more)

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
Cohesion: 0.12
Nodes (16): dependencies, @auth/prisma-adapter@^2.11.3, @elevenlabs/elevenlabs-js@^2.80.0, lucide-react@^1.45.0, mammoth@^1.12.3, next@16.3.5, nextjs-toploader@^3.9.17, pdf-parse@^2.4.5 (+8 more)

### Community 12 - "QuestionsDashboard"
Cohesion: 0.47
Nodes (4): QuestionsDashboard(), fetchBanks(), handleDeleteConfirm(), handleSaveBank()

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
Cohesion: 0.22
Nodes (5): QuestionBankRow, QuestionPreview, AdminBankItemsModal(), CustomQuestionItem, Props

### Community 27 - "Decision & Implementation Log"
Cohesion: 0.05
Nodes (37): 2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets, 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`), 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment), 2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`, 2026-11-27 — Ponytail Audit Cleanup, 2026-11-28 — Proposed Plan: Admin Content CMS (Vocab, Mnemonic, Dokkai, Quiz) & Hybrid Audio (Manual Upload + Supabase Storage), 2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic`, 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket (+29 more)

### Community 29 - "requireStaff"
Cohesion: 0.05
Nodes (59): 2026-11-28 — ElevenLabs CLI Onboarding & Official SDK Integration (`@elevenlabs/elevenlabs-js`), 2026-11-29 — Proposed Plan: Generate Single ElevenLabs Audio Sample for Dokkai `"A note from Mom"` (`rd001`), 2026-11-29 — Proposed Plan: Upgrade ElevenLabs to `eleven_v3` + Emotion Tags & Speed Control, Re-generate `rd001`, Findings, Implementation & Completion Report, Implementation & Completion Report, Implementation & Completion Report, Implementation & Completion Report (+51 more)

### Community 31 - "react"
Cohesion: 0.27
Nodes (5): react, AuthErrorContent(), AuthErrorPage(), ApplySenseiPage(), renderFuriganaText()

### Community 32 - "types.ts"
Cohesion: 0.16
Nodes (16): dynamic, GET(), Props, DokkaiQueryOptions, getDokkaiPassages, getVocabExamQuestions, loadDokkaiPassagesUncached(), loadVocabExamQuestionsUncached() (+8 more)

### Community 34 - "AdminAudioField"
Cohesion: 0.12
Nodes (10): AdminDokkaiPage(), DokkaiQ, DokkaiRow, EMPTY_DOC, AdminVocabExamPage(), EMPTY_FORM, VocabExamRow, AdminAudioField() (+2 more)

### Community 35 - "VocabExamPractice.tsx"
Cohesion: 0.14
Nodes (15): dynamic, VocabExamPage(), AnswerState, isUsageDetail(), Props, QuizModeFilter, renderBracketHighlight(), VocabExamPractice() (+7 more)

### Community 36 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.5, eslint, eslint-config-next

### Community 37 - "useToast"
Cohesion: 0.15
Nodes (12): LoginForm(), LoginPage(), RegisterPage(), ApplicationRow, ApplicationsDashboardPage(), fetchApps(), handleAction(), Toast (+4 more)

### Community 39 - "next-auth"
Cohesion: 0.40
Nodes (4): next-auth@^5.0.0-beta.32, next-auth, next-auth, Session

### Community 47 - "lucide-react"
Cohesion: 0.20
Nodes (12): 2026-11-27 — Dokkai Kanji Reference (New Tab) & Japanese Radicals Circle Browser (`/learn/radicals`), Implementation & Completion Report, Proposed Plan & User Approval, lucide-react, KanjiDetailPage(), RadicalKanjiDetailPage(), KanjiCard(), KanjiNavigation() (+4 more)

### Community 53 - "DokkaiPractice.tsx"
Cohesion: 0.12
Nodes (13): 2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`), Implementation & Completion Report, Proposed Plan & User Request, buildDokkaiUrl(), DokkaiPractice(), markDone(), selectAnswer(), extractUniqueKanji() (+5 more)

### Community 54 - "kanji.ts"
Cohesion: 0.10
Nodes (28): Implementation & Completion Report, dynamic, GET(), SubLevelPage(), dynamic, RadicalsPage(), RadicalDetailPage(), Props (+20 more)

### Community 55 - "quiz/dokkai/page.tsx"
Cohesion: 0.35
Nodes (12): Implementation & Completion Report, dynamic, GET(), DokkaiPage(), Props, handlePopState(), pickKanjiMapForPassages(), queryDokkaiPassages() (+4 more)

### Community 58 - "seed-exercises.ts"
Cohesion: 0.17
Nodes (15): Implementation & Completion Report, Proposed Plan & Cost Analysis (Awaiting User Approval), fetchJson(), main(), normalizeUsageWrong(), RawDokkaiPassage, RawDokkaiQuestion, RawVocabExamEntry (+7 more)

### Community 62 - "KanaClient.tsx"
Cohesion: 0.48
Nodes (4): KanaPage(), KanaClient(), Props, KanaEntry

### Community 64 - "info/page.tsx"
Cohesion: 0.70
Nodes (4): GitHubIcon(), InfoPage(), InstagramIcon(), LinkedInIcon()

## Knowledge Gaps
- **25 isolated node(s):** `{ GET, POST }`, `Progress Engine`, `User Model`, `KanjiPaham Brand Name`, `Japanese Motifs (Rising Sun, Pagoda, Mount Fuji, Sakura)` (+20 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 289 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `package.json`, `types.ts`, `useLanguage`, `info/page.tsx`, `useLanguage`, `useToast`, `VocabExamPractice.tsx`, `dependencies`, `lucide-react`, `DokkaiPractice.tsx`, `kanji.ts`, `quiz/dokkai/page.tsx`, `requireStaff`, `react`?**
  _High betweenness centrality (0.223) - this node is a cross-community bridge._
- **What connects `{ GET, POST }`, `Progress Engine`, `User Model` to the rest of the system?**
  _25 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1225296442687747 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `package.json`, `info/page.tsx`, `AdminAudioField`, `AdminKanjiVocabTab.tsx`, `next`, `useToast`, `useLanguage`, `useLanguage`, `VocabExamPractice.tsx`, `dependencies`, `DokkaiPractice.tsx`, `kanji.ts`, `AdminBankItemsModal.tsx`, `react`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `useLanguage` be split into smaller, more focused modules?**
  _Cohesion score 0.11290322580645161 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `package.json`, `info/page.tsx`, `next`, `AdminAudioField`, `AdminKanjiVocabTab.tsx`, `useToast`, `useLanguage`, `useLanguage`, `VocabExamPractice.tsx`, `dependencies`, `lucide-react`, `DokkaiPractice.tsx`, `kanji.ts`, `AdminBankItemsModal.tsx`, `KanaClient.tsx`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **Should `next` be split into smaller, more focused modules?**
  _Cohesion score 0.06196291270918137 - nodes in this community are weakly interconnected._