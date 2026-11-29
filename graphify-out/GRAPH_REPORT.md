# Graph Report - web belajar kanji  (2026-11-29)

## Corpus Check
- 122 files · ~982,957 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 6, .ndjson 2, .example 1)

## Summary
- 697 nodes · 1349 edges · 45 communities (33 shown, 12 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 57 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fdd30e24`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- useLanguage
- auth
- AdminKanjiVocabTab.tsx
- [subLevel]/quiz/page.tsx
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
- react
- prisma.ts
- Toast.tsx
- exercises.ts
- AdminAudioField
- types.ts
- eslint.config.mjs
- useToast
- dashboard/dokkai/page.tsx
- next-auth
- applications/page.tsx
- parse/route.ts
- prisma
- admin/kanji/route.ts

## God Nodes (most connected - your core abstractions)
1. `next` - 56 edges
2. `lucide-react` - 35 edges
3. `requireStaff()` - 34 edges
4. `auth` - 33 edges
5. `react` - 31 edges
6. `prisma` - 24 edges
7. `useLanguage()` - 23 edges
8. `useToast()` - 21 edges
9. `DokkaiPractice()` - 21 edges
10. `compilerOptions` - 16 edges

## Surprising Connections (you probably didn't know these)
- `Root-Cause Analysis` --references--> `getKanjiByLevel()`  [INFERRED]
  log.md → src/lib/kanji.ts
- `Implementation & Completion Report` --references--> `renderFuriganaText()`  [INFERRED]
  log.md → src/lib/ruby.tsx
- `Implementation & Completion Report` --references--> `MondaiInstruction()`  [INFERRED]
  log.md → src/components/MondaiInstruction.tsx
- `Proposed Plan & User Approval` --references--> `KanjiCard()`  [INFERRED]
  log.md → src/components/KanjiCard.tsx
- `Proposed Plan & User Request` --references--> `BottomNav()`  [INFERRED]
  log.md → src/components/BottomNav.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **KanjiPaham Core Learning & Assessment Loop** — readme_kana_module, readme_kanji_curriculum, readme_kanjicard, readme_quiz_system, readme_weak_kanji_tracker [EXTRACTED 1.00]
- **KanjiPaham Authentication & Security Architecture** — docs_security_password_policy, docs_security_auth_flow, docs_security_api_protection, docs_task_oauth_password_gate, readme_multi_role_auth [INFERRED 0.95]
- **KanjiPaham Data & Localization Pipeline** — docs_architecture_kanji_data_source, docs_architecture_kanjivg_hex_convention, docs_task_jaisho_localization, docs_task_hybrid_kanji_fetching, readme_model_kanji [INFERRED 0.95]

## Communities (45 total, 12 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, prisma@^5.22.0, tailwindcss@^4, @tailwindcss/postcss@^4, tsx@^4.23.13, @types/bcryptjs@^2.4.6, @types/node@^20, @types/react@^19 (+14 more)

### Community 1 - "useLanguage"
Cohesion: 0.10
Nodes (26): 2026-11-28 — Login UX, Pointer Cursors, Standalone Burgundy Admin Portal, `/dashboard/kanji` CRUD, and Global `BIZ UDPGothic` Japanese Font, Implementation & Completion Report, Proposed Plan & User Request, DashboardLayout(), GitHubIcon(), InfoPage(), InstagramIcon(), LinkedInIcon() (+18 more)

### Community 2 - "auth"
Cohesion: 0.11
Nodes (22): dynamic, GET(), PATCH(), dynamic, GET(), POST(), dynamic, POST() (+14 more)

### Community 3 - "AdminKanjiVocabTab.tsx"
Cohesion: 0.11
Nodes (15): AdminKanjiPage(), handleSave(), AdminKanjiRow, EMPTY_FORM, KanjiFormState, SoundHookItem, splitCsv(), AdminExampleItem (+7 more)

### Community 4 - "[subLevel]/quiz/page.tsx"
Cohesion: 0.10
Nodes (25): Implementation & Completion Report, dynamic, GET(), dynamic, GET(), AnswerState, Mode, QuizHeader() (+17 more)

### Community 5 - "seed-db.ts"
Cohesion: 0.07
Nodes (39): 2026-11-26 — Enrich Kanji/Vocab Datasets (Mnemonics, Examples) & Add Dokkai / Contextual Vocab Datasets, Implementation & Completion Report, Proposed Plan & Cost Analysis (Awaiting User Approval), Proposed Plan & User Request, Research & Decisions, DATA_DIR, downloadSvg(), KanjiEntry (+31 more)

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
Cohesion: 0.17
Nodes (12): dependencies, @auth/prisma-adapter@^2.11.3, @elevenlabs/elevenlabs-js@^2.80.0, lucide-react@^1.45.0, next@16.3.5, nextjs-toploader@^3.9.17, react@19.2.8, react-dom@19.2.8 (+4 more)

### Community 12 - "next"
Cohesion: 0.05
Nodes (49): 2026-11-27 — Dokkai Kanji Reference (New Tab) & Japanese Radicals Circle Browser (`/learn/radicals`), Implementation & Completion Report, Proposed Plan & User Approval, nextConfig, lucide-react, next, dynamic, GET() (+41 more)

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

### Community 26 - "AdminBankItemsModal.tsx"
Cohesion: 0.19
Nodes (7): QuestionBankRow, QuestionPreview, QuestionsDashboard(), fetchBanks(), handleDeleteConfirm(), handleSaveBank(), AdminBankItemsModal()

### Community 27 - "Decision & Implementation Log"
Cohesion: 0.07
Nodes (39): 2026-11-26 — Setup Graphify & Adapt Global Agent Rules (`AGENTS.md`), 2026-11-26 — Supabase DB Seed Completion & Tahap 1 UI Implementation (Dokkai, Contextual Vocab, KanjiCard Enrichment), 2026-11-27 — Add Ponytail Skill Rule to `AGENTS.md`, 2026-11-27 — Ponytail Audit Cleanup, 2026-11-28 — ElevenLabs CLI Onboarding & Official SDK Integration (`@elevenlabs/elevenlabs-js`), 2026-11-28 — Proposed Plan: Admin Content CMS (Vocab, Mnemonic, Dokkai, Quiz) & Hybrid Audio (Manual Upload + Supabase Storage), 2026-11-28 — Upgrade Japanese Typography to `BIZ UDPGothic`, 2026-11-29 — Fix `SUPABASE_URL` & Create Public `audio` Storage Bucket (+31 more)

### Community 29 - "requireStaff"
Cohesion: 0.11
Nodes (24): DELETE(), dynamic, GET(), PATCH(), DELETE(), dynamic, PATCH(), POST() (+16 more)

### Community 31 - "prisma.ts"
Cohesion: 0.15
Nodes (11): @prisma/client@^5.22.0, @prisma/client, DELETE(), dynamic, PATCH(), QuestionInput, dynamic, GET() (+3 more)

### Community 32 - "Toast.tsx"
Cohesion: 0.20
Nodes (8): AudioStatus, Props, CustomQuestionItem, Props, Toast, ToastContext, ToastContextType, ToastType

### Community 33 - "exercises.ts"
Cohesion: 0.06
Nodes (49): 2026-11-27 — Add JLPT Mondai Instructions & Option Numbering (`1・2・3・4`), Implementation & Completion Report, Implementation & Completion Report, Proposed Plan & User Request, dynamic, GET(), DokkaiPage(), Props (+41 more)

### Community 34 - "AdminAudioField"
Cohesion: 0.22
Nodes (4): AdminVocabExamPage(), EMPTY_FORM, VocabExamRow, AdminAudioField()

### Community 35 - "types.ts"
Cohesion: 0.48
Nodes (4): KanaPage(), KanaClient(), Props, KanaEntry

### Community 36 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.3.5, eslint, eslint-config-next

### Community 37 - "useToast"
Cohesion: 0.31
Nodes (4): LoginForm(), LoginPage(), RegisterPage(), useToast()

### Community 38 - "dashboard/dokkai/page.tsx"
Cohesion: 0.29
Nodes (4): AdminDokkaiPage(), DokkaiQ, DokkaiRow, EMPTY_DOC

### Community 39 - "next-auth"
Cohesion: 0.40
Nodes (4): next-auth@^5.0.0-beta.32, next-auth, next-auth, Session

### Community 40 - "applications/page.tsx"
Cohesion: 0.50
Nodes (4): ApplicationRow, ApplicationsDashboardPage(), fetchApps(), handleAction()

### Community 44 - "parse/route.ts"
Cohesion: 0.29
Nodes (7): mammoth@^1.12.3, pdf-parse@^2.4.5, mammoth, pdf-parse, dynamic, pdfParse, POST()

### Community 47 - "prisma"
Cohesion: 0.25
Nodes (6): bcryptjs@^3.0.3, bcryptjs, dynamic, dynamic, POST(), prisma

### Community 48 - "admin/kanji/route.ts"
Cohesion: 0.53
Nodes (5): dynamic, GET(), isStaff(), POST(), kanjiToSvgFilename()

## Knowledge Gaps
- **25 isolated node(s):** `{ GET, POST }`, `Progress Engine`, `User Model`, `KanjiPaham Brand Name`, `Japanese Motifs (Rising Sun, Pagoda, Mount Fuji, Sakura)` (+20 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 274 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `package.json`, `exercises.ts`, `auth`, `useLanguage`, `[subLevel]/quiz/page.tsx`, `useToast`, `dependencies`, `parse/route.ts`, `prisma`, `admin/kanji/route.ts`, `Decision & Implementation Log`, `requireStaff`, `prisma.ts`?**
  _High betweenness centrality (0.224) - this node is a cross-community bridge._
- **What connects `{ GET, POST }`, `Progress Engine`, `User Model` to the rest of the system?**
  _25 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1225296442687747 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `next` to `package.json`, `useLanguage`, `auth`, `AdminKanjiVocabTab.tsx`, `AdminAudioField`, `useToast`, `dashboard/dokkai/page.tsx`, `[subLevel]/quiz/page.tsx`, `applications/page.tsx`, `Toast.tsx`, `exercises.ts`, `dependencies`, `AdminBankItemsModal.tsx`, `react`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `useLanguage` be split into smaller, more focused modules?**
  _Cohesion score 0.0990990990990991 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `package.json`, `useLanguage`, `AdminAudioField`, `AdminKanjiVocabTab.tsx`, `[subLevel]/quiz/page.tsx`, `useToast`, `dashboard/dokkai/page.tsx`, `Toast.tsx`, `applications/page.tsx`, `exercises.ts`, `types.ts`, `dependencies`, `next`, `AdminBankItemsModal.tsx`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `auth` be split into smaller, more focused modules?**
  _Cohesion score 0.10685483870967742 - nodes in this community are weakly interconnected._