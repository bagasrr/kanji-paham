# Project Task Tracker

## Phase 1: Setup & Data Engine

- [x] 1.1: Initialize Next.js project with Tailwind CSS v4, Lucide React, and TypeScript.
- [x] 1.2: Setup Prisma schema & configure PostgreSQL connection.
- [x] 1.3: Create data ingestion script (`scripts/seed-kanji.ts`) to fetch/parse `kanji.json` from `davidluzgouveia/kanji-data`.
- [x] 1.4: Map Unicode character to hex code to dynamically load KanjiVG SVG files from `public/svg/kanji/`.
- [x] 1.5: Implement Web Speech API audio hook as lightweight pronunciation fallback.

## Phase 2: Auth System

- [x] 2.1: Implement NextAuth with Credentials (bcrypt) & Google OAuth.
- [x] 2.2: Setup login, register, and middleware protected routes.

## Phase 3: Core Learning UI (Mobile-First)

- [x] 3.1: Build Kanji Card layout with large main Kanji & Reading grid.
- [x] 3.2: Implement Kanji stroke animation viewer.
- [x] 3.3: Implement Furigana toggle (HTML ruby/rt tag switcher).
- [x] 3.4: Integrate sentence audio player with Lucide icon controls.

## Phase 4: Progress & Levels

- [x] 4.1: Build Level and Sublevel selector screens (N5 - N1 split).
- [x] 4.2: Implement user progress tracking (save last viewed & completion to DB).

## Phase 5: Quiz & Testing

- [x] 5.1: Build Flashcard matching game (Kanji <-> Indo).
- [x] 5.2: Build 4-option MCQ Quiz with score tracking.

## Phase 6: Polish & E2E

- [x] 6.1: Theme toggle (Cream Light vs. Soft Dark Navy).
- [x] 6.2: Playwright E2E testing for auth, learning card, and quiz flow.

## Phase 7 : Add Dark & light theme work

- [x] 7.1: make the toggle theme working : use this pallete color for light theme [800020, F3E6D5, FFF9F2, D45060], for dark theme [092328, 12544F, 2A835F, 8BBB92]
- [x] 7.2: Change the ui i want the example font is bigger that the romaji (furigana) and i want the furigana position is up the word example like normally japanese place furigana, so it can reference which one pronounce that furigana

## Phase 8 : Search all the public data on github for SVG & SVG animation, Word Example Text, Word Example Voice,

- [x] 8.1 Search for data on github (public) for N5 Kanji SVG WriteFlow & Example word text & voice, if possible search for the meaning in indonesia not english, if doesnt exist you could seed the json with bahasa indonesia meaning
- [x] 8.2 for the word example, search as much as list of kun-yomi and on-yomi have, because i want every -yomi have example for it.
- [x] 8.3 After get data completed, put the data on folder that exists for that, @public/svg for svg and others you can explore in this projects
- [x] 8.4 if possible or you found the word example voice, change the ui like in left example the voice button shows up for pronounce the example, if not just show it but disable the button

## Phase 9: Kanji Navigation & UX Improvements

- [x] 9.1 Add previous/next kanji navigation buttons within a sub-level.
- [x] 9.2 Add left/right keyboard arrow event listeners for fast navigation between kanji cards.

## Phase 10: N4 & N3 Data Implementation

- [x] 10.1 Seed and generate kanji data and vocabulary for N4.
- [x] 10.2 Seed and generate kanji data and vocabulary for N3.
- [x] 10.3 Unlock N4 and N3 in the learning UI.

## Phase 11: N2 & N1 Data Implementation & Vocabulary Expansion

- [x] 11.1 Increase vocabulary limit to maximum available (cap at 20) for all levels.
- [x] 11.2 Seed and generate kanji data and massive vocabulary list for N2.
- [x] 11.3 Seed and generate kanji data and massive vocabulary list for N1.
- [x] 11.4 Unlock N2 and N1 in the learning UI.

## Phase 12: Advanced Quiz & JLPT Simulation

- [x] 12.1 Convert all On'yomi readings from Hiragana to Katakana in data seeding.
- [x] 12.2 Add Floating Action Button (FAB) for Quiz on Sublevel pages.
- [x] 12.3 Randomize questions and options in Sublevel Quiz with Fisher-Yates shuffle. Include 5 modes: Kanji -> Arti, Kanji -> On'yomi, Kanji -> Kun'yomi, Arti -> Kanji, Bacaan -> Kanji.
- [x] 12.4 Build Global JLPT Vocabulary Simulation in `/quiz` with robust randomization. Include 5 vocab modes (Word->Reading, Reading->Word, Word->Meaning, Meaning->Word, Reading->Word Alt).

## Phase 13: Indonesian Localization & Language Toggle

- [x] 13.1 Download and integrate JaIsho Indonesian Dictionary (`jaisho-kanji.ndjson` and `jaisho-vocab.ndjson`).
- [x] 13.2 Map and inject Indonesian meanings (`meanings_id`) into all Kanji and Vocab arrays via `seed-kanji.ts`.
- [x] 13.3 Add global Language Context provider (`LanguageProvider.tsx`) for EN/ID switching.
- [x] 13.4 Create `TopBar.tsx` for Language and Theme toggles (moved from BottomNav to Top Right).
- [x] 13.5 Support dynamic language switching in KanjiCard, Sublevel Quiz, and JLPT Quiz Simulation.

## Phase 14: Profile & OAuth Post-Login Setup

- [x] 14.1 Update `/profile` page to display real logged-in user information (Avatar, Name, Email) dynamically based on NextAuth session.
- [x] 14.2 Modify `auth.ts` to inject `hasPassword` flag into JWT and Session object on initial login.
- [x] 14.3 Create middleware/proxy interception to detect OAuth users without a password and force redirect them to `/auth/set-password`.
- [x] 14.4 Build API route (`/api/auth/set-password`) and UI page to allow Google OAuth users to set their initial account password, integrating with `password_set` cookie for seamless redirect unblocking.

## Phase 15: Progress Tracking & Weak Kanji Detection

- [x] 15.1 Expand Prisma Schema (`Kanji`, `Vocab`, `WeakKanji`) to store kanji data in Postgres for relational querying.
- [x] 15.2 Create `seed-db.ts` script to inject all N1-N5 JSON data into the database.
- [x] 15.3 Refactor `getKanjiByLevel` to use a Hybrid approach (try Database first, fallback to JSON files if DB is empty).
- [x] 15.4 Update Sublevel UI (`/learn/[level]/page.tsx`) to show green checkmarks (Tuntas) if a user scores >= 80% on a sublevel quiz.
- [x] 15.5 Update Sublevel Quiz (`/learn/[level]/[subLevel]/quiz/page.tsx`) to track mistakes per character and save to a new `/api/user/quiz-result` endpoint.
- [x] 15.6 Add "Kanji yang Perlu Dilatih" section to `/profile` page showing top 10 kanji the user struggled with.

## Phase 16: Roles & Teacher Dashboard (Foundation)

- [x] 16.1 Extend Prisma Schema with `Role` enum (GAKUSEI, SENSEI, ADMIN) and new models `TeacherApplication`, `CustomQuestionBank`, and `CustomQuestion`.
- [x] 16.2 Update `auth.ts` NextAuth configuration to persist and expose user `role` in JWT and Session.
- [x] 16.3 Build UI and API (`/profile/apply-sensei`) for Gakusei to upload JLPT certificates and apply to become a Sensei.
- [x] 16.4 Create protected routing layout for the unified Teacher/Admin Dashboard (`/dashboard/*`).
- [x] 16.5 Build UI/API for Admins to verify/approve Sensei applications.
- [x] 16.6 Build CRUD interfaces for modifying Kanji/Vocab data in the dashboard.
- [x] 16.7 Build Question Bank manager to allow uploading (PDF/Word parsing), previewing, mapping to optional Kanji reference, and deleting custom multiple-choice packages.
- [x] 16.8 Expand Admin Portal CMS for Dokkai (`/dashboard/dokkai`), Contextual Vocab (`/dashboard/vocab-exam`), and per-item Custom Question editing (`/dashboard/questions`).
- [x] 16.9 Setup Hybrid Audio pipeline (`Supabase Storage` upload + optional on-demand `ElevenLabs` TTS generation in Admin UI + `useJapaneseSpeech` native/Web Speech fallback).

## Phase 17: User Revisions & Feature Requests (filled at planning, updated at finishing)

> Workflow: every revision/feature requested by the user is added here as `[ ]` when the plan is written, and flipped to `[x]` only after implementation + checks (`npm run lint`, `npx tsc --noEmit`, `npx next build --webpack`, Playwright) pass. Details & decisions live in `log.md`.

- [x] 17.1 Admin panel caching + URL-synced pagination (kanji, dokkai, vocab-exam, questions, applications).
- [x] 17.2 Admin audio field: ElevenLabs v3 script editor, emotion tag chips, speed selector, AI prompt copy.
- [x] 17.3 Batch-generate `short` Dokkai audio (`rd001`–`rd035`) with `eleven_v3` within 50% credit budget.
- [x] 17.4 Fix dev-server Router render warning (`AdminPagination`), Prisma pool timeouts, all 14 ESLint problems, sticky admin table `<thead>`.
- [x] 17.5 Dual ElevenLabs voice presets (Cewek / Cowok) + selector in Admin/Sensei audio form.
- [x] 17.6 Dedicated nested URLs for exams: `/quiz/dokkai/[slug]`, `/quiz/vocab/[mode]`, `/quiz/jlpt/[level]` (legacy `/quiz?level=N` redirects).
- [x] 17.7 Dokkai `[slug]` page: always-visible Previous/Next buttons (within the same `kind`) + `←` / `→` keyboard navigation (like `/learn/[level]/[subLevel]/[character]`).
- [x] 17.8 Vocab (`/quiz/vocab/[mode]`) & JLPT (`/quiz/jlpt/[level]`) sessions: prominent question counter on top (e.g. `1/20`) + recap/review page after finishing (per-question correct/wrong, chosen vs correct answer, explanation).
- [x] 17.9 Persist per-user quiz history in DB (attempt + per-question answers for Kanji sub-level quiz, JLPT sim, Contextual Vocab, Dokkai) as analytics foundation for weakness detection (storage only, no analytics UI yet).
- [x] 17.10 Enable Row Level Security (RLS) across all remaining 16 public Supabase tables to block unauthorized anon/PostgREST access while keeping server-side Prisma functional.
- [x] 17.11 Generate ElevenLabs `eleven_v3` audio for Kanji N4 (`Vocab` words + `Vocab.examples` sentences) using remaining ElevenLabs credits, upload to Supabase Storage, clear Next fetch cache, and verify playback.

## Phase 18: Feature Backlog

- [x] 18.1 Admin CSV Export (per JLPT level / incomplete filter, UTF-8 BOM, 1-row-per-kanji with nested `vocabJson` + `missingReadings` + AI enrichment prompt helper targeting >=10 vocab/kanji, >=1 vocab per `on'yomi`/`kun'yomi` reading, & <=2 examples/vocab) & Non-Destructive Merge/Upsert Import with Dry-Run Preview Modal (preserving existing fields & `audioUrl`).
- [x] 18.2 Add paired EN + ID columns across all content tables (`Kanji.keyword_id`/`mnemonic_id`, `Vocab.mnemonic_id` + `examples[].id`, `Radical.meanings_id`, `DokkaiPassage`, `DokkaiQuestion`, `VocabExamQuestion`), update bilingual fallback rendering, admin forms, and Kanji CSV Export/Merge Import + AI prompt.
- [x] 18.3 Configure tag-only Vercel Production CI/CD pipeline (`vercel.json` disabling Git auto-deploy on all branches + `.github/workflows/deploy-production.yml` triggering on `v*` tags / manual dispatch with `lint`, `next typegen`, `tsc`, and `vercel deploy --prod`).
- [x] 18.4 Add sub-level range filter (`subLevelFrom`–`subLevelTo` dropdowns & backward-compatible `subLevel`) to Kanji CSV Export API and `KanjiCsvModal`, plus restart Next.js dev server cleanly.
- [x] 18.5 Exhaust remaining ElevenLabs credits (`3,049` chars -> `0` remaining) for missing N4 Kanji audio (`Vocab` / `Vocab.examples`), upload to Supabase Storage, clear cache, and verify playback.
- [x] 18.6 Create `Level` (`id`: 5..1) & `SubLevel` tables with `Kanji.levelId`/`Kanji.subLevelId` FKs + indexes + RLS, optimize `/learn/*`, `/quiz/dokkai/*`, `/learn/radicals/*` queries, add on-click lazy fetch + skeletons for `KanjiCard` examples & `DokkaiReader` Kanji Reference, and build `/dashboard/levels` + relational Level/SubLevel form in `/dashboard/kanji`.
- [x] 18.7 Backfill Indonesian `title_id` & `translation_id` for all 97 Dokkai passages (`DokkaiPassage` DB + `dokkai.json`), enforce language-aware `/quiz/dokkai` & `/quiz/dokkai/[slug]` wording, sort Dokkai list unfinished-first then completed last (`createdAt DESC`, merging DB `QuizAttempt` + `localStorage` `doneIds`), and center/fix background of `/learn/[level]/[subLevel]/quiz`.
- [x] 18.8 Pilot bilingual Kanji & Vocab enrichment for N3 Sub-Level 16 (`声`, `念`, `助`, `労`, `例`, `然`, `限`, `追`, `商`, `葉`): non-destructively inject `keyword_id`, `mnemonic_id`, `soundHooks[].hook_id`, 10+ bilingual `Vocab` entries per kanji covering authentic On/Kun readings, and 2 `{ ja, furigana, en, id }` examples per vocab into PostgreSQL & `src/data/kanji/n3.json`, plus add `keyword_id`/`mnemonic_id` support in `scripts/seed-db.ts`.
- [x] 18.9 Full bilingual Kanji & Vocab enrichment for remaining N3 sub-levels (1–37, excluding completed 16):
  - [x] Batch 1 (Sub-Levels 1–12, `120` kanji, `1,261` total vocabs, `2,518` bilingual examples)
  - [x] Batch 2 (Sub-Levels 13–24, excluding 16; `110` kanji, `1,116` total vocabs, `2,232` bilingual examples)
  - [x] Batch 3a (Sub-Levels 25–30; `60` kanji, `606` total vocabs, `1,213` bilingual examples)
  - [x] Batch 3b (Sub-Levels 31–37; `67` kanji, `672` total vocabs, `1,343` bilingual examples) — **Full N3 complete: `367` kanji, `3,755` vocabs, `7,506` bilingual examples**

## Phase 19: UI Polish & Skeletons

- [x] 19.1 Align all page skeletons (`loading.tsx` + client-side loading states) with rendered page layouts (`src/components/Skeletons.tsx`, updated all 7 existing `loading.tsx`, added 12 missing `loading.tsx`, replaced client spinners/`Memuat...` text in quiz & dashboard tables, and replaced dev-facing copy on `/auth/error` with user-friendly messaging).
- [x] 19.2 Make Kanji CSV commit import asynchronous in `/dashboard/kanji` (`KanjiCsvModal` closes immediately on submit and triggers background commit) with live async import status banner directly above the Kanji table head.
- [x] 19.3 Add `ADMIN`-only Backup Data & Voice center (`/dashboard/backup` + `/api/admin/backup/*`): full & scoped JSON database snapshots (excluding password hashes/OAuth/session tokens), Supabase Storage + DB audio manifest, and browser-side batched `.zip` voice downloader.
- [x] 19.4 Complete `/kana` dataset (Gojūon, Dakuten/Handakuten, Yōon, Extended Katakana), interactive Tenten/Maru (`゛`/`゜`) transformation toggle & inspector modal, and click-to-pronounce audio via `useJapaneseSpeech`.
- [x] 19.5 Add Kana Exam (`/kana/quiz`): Hiragana/Katakana/Mixed, group filters, 4 modes (`char→romaji`, `romaji→char`, `audio→char`, mixed), smart distractors, `QuizRecap`, DB score persistence for logged-in users (`QuizAttempt.source = 'KANA_EXAM'`), and `localStorage` fallback for guests.
- [x] 19.6 Add Kana Writing Practice (`/kana/write`): KanjiVG SVG stroke-order parser & sequential stroke animation, quadrant guidelines, toggleable tracing guide & stroke numbers, HTML5 Pointer Events canvas with DPR scaling, live stroke counter, undo/clear, audio, `?char=` deep-link, and entry links from `/kana` & `/quiz`.
- [x] 19.7 Replace static Kanji text + small `<img>` stroke-order box in `KanjiCard` with a unified animated KanjiVG vector hero (`KanjiStrokePlayer`): auto-plays on render, shows subtle ghost silhouette + stroke numbers while animating, rests on the full crisp Kanji, and replays on click/tap or hover (shared `src/lib/kanjivg.ts` parser).
- [x] 19.8 Hide Kana characters by default on `/kana/write` (Romaji-only recall test) and add a sticky `Lihat Hasil` / `Show Result` toggle alongside `Panduan` & `Nomor`.
- [x] 19.9 Hide stroke counter (`Goresan: X / Y`, match message, and guide error) on `/kana/write` when `Panduan` (`showGuide`) is off.
