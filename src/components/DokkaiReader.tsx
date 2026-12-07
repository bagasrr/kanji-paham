"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Eye, EyeOff, Grid2x2, RotateCcw, Type, Volume2, VolumeX } from "lucide-react";
import {
  DOKKAI_DONE_STORAGE_KEY,
  DOKKAI_KIND_LABELS,
  DOKKAI_LAST_LIST_SESSION_KEY,
  pickLocalized,
  type DokkaiPassage,
  type KanjiReferenceItem,
} from "@/lib/types";
import { saveQuizAttempt } from "@/lib/quiz-history";
import { useLanguage } from "@/components/LanguageProvider";
import { useJapaneseSpeech } from "@/hooks/useJapaneseSpeech";
import { MondaiInstruction } from "@/components/MondaiInstruction";
import { KanjiNavigation } from "@/components/KanjiNavigation";

const FONT_SIZES = ["text-base leading-loose", "text-lg leading-loose", "text-xl leading-loose"] as const;
const KANJI_CHAR_REGEX = /[\u4e00-\u9faf\u3400-\u4dbf]/g;

function extractUniqueKanji(passage: DokkaiPassage): string[] {
  const combined = [passage.text, ...passage.questions.flatMap((q) => [q.prompt, ...q.options])].join(" ");
  const seen = new Set<string>();
  const ordered: string[] = [];
  for (const match of combined.matchAll(KANJI_CHAR_REGEX)) {
    const ch = match[0];
    if (!seen.has(ch)) {
      seen.add(ch);
      ordered.push(ch);
    }
  }
  return ordered;
}

interface Props {
  passage: DokkaiPassage;
  prevPassage: { slug: string; title: string } | null;
  nextPassage: { slug: string; title: string } | null;
}

export function DokkaiReader({ passage, prevPassage, nextPassage }: Props) {
  const { lang } = useLanguage();
  const isId = lang === "id";
  const { speak, stop, isPlaying, isSupported } = useJapaneseSpeech();

  const [fontIdx, setFontIdx] = useState<number>(1);
  const [showTranslation, setShowTranslation] = useState(false);
  const [showOptionEn, setShowOptionEn] = useState(false);
  const [showKanjiRef, setShowKanjiRef] = useState(false);
  const [kanjiMap, setKanjiMap] = useState<Record<string, KanjiReferenceItem> | null>(null);
  const [loadingKanjiRef, setLoadingKanjiRef] = useState(false);
  const [kanjiRefError, setKanjiRefError] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [backHref, setBackHref] = useState("/quiz/dokkai?page=1&limit=10");

  const startedAtRef = useRef<number>(0);
  const savedAttemptRef = useRef<boolean>(false);

  useEffect(() => {
    startedAtRef.current = Date.now();
    savedAttemptRef.current = false;
    try {
      const saved = sessionStorage.getItem(DOKKAI_LAST_LIST_SESSION_KEY);
      if (saved && saved.startsWith("/quiz/dokkai")) {
        const rafId = window.requestAnimationFrame(() => setBackHref(saved));
        return () => window.cancelAnimationFrame(rafId);
      }
    } catch {
      // ignore storage errors
    }
  }, [passage.id]);

  const passageKanjiChars = useMemo(() => extractUniqueKanji(passage), [passage]);

  async function handleToggleKanjiRef() {
    if (showKanjiRef) {
      setShowKanjiRef(false);
      return;
    }
    setShowKanjiRef(true);
    if (kanjiMap !== null || passageKanjiChars.length === 0 || loadingKanjiRef) return;

    setLoadingKanjiRef(true);
    setKanjiRefError(false);
    try {
      const res = await fetch(`/api/kanji/reference?chars=${encodeURIComponent(passageKanjiChars.join(","))}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as { kanjiMap?: Record<string, KanjiReferenceItem> };
      setKanjiMap(data.kanjiMap ?? {});
    } catch {
      setKanjiRefError(true);
    } finally {
      setLoadingKanjiRef(false);
    }
  }

  function markDone(id: string) {
    try {
      const raw = localStorage.getItem(DOKKAI_DONE_STORAGE_KEY);
      const parsed = raw ? (JSON.parse(raw) as unknown) : [];
      const current = Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
      if (!current.includes(id)) {
        localStorage.setItem(DOKKAI_DONE_STORAGE_KEY, JSON.stringify([...current, id]));
      }
    } catch {
      // ignore storage errors
    }
  }

  function selectAnswer(qIdx: number, optIdx: number) {
    if (answers[qIdx] !== undefined) return;
    const next = { ...answers, [qIdx]: optIdx };
    setAnswers(next);
    if (Object.keys(next).length >= passage.questions.length) {
      markDone(passage.id);
      if (!savedAttemptRef.current) {
        savedAttemptRef.current = true;
        saveQuizAttempt({
          source: "DOKKAI",
          mode: passage.kind,
          refId: passage.id,
          startedAtMs: startedAtRef.current,
          answers: passage.questions.map((q, i) => {
            const picked = next[i];
            return {
              itemKey: `${passage.id}#${q.orderIdx ?? i}`,
              category: passage.kind,
              prompt: q.prompt,
              selectedText: picked !== undefined ? q.options[picked] : undefined,
              correctText: q.options[q.answer] ?? "",
              selectedIndex: picked,
              correctIndex: q.answer,
              isCorrect: picked === q.answer,
            };
          }),
        });
      }
    }
  }

  function resetAnswers() {
    stop();
    startedAtRef.current = Date.now();
    savedAttemptRef.current = false;
    setShowTranslation(false);
    setShowOptionEn(false);
    setShowKanjiRef(false);
    setAnswers({});
  }

  const kindMeta = DOKKAI_KIND_LABELS[passage.kind] ?? {
    id: passage.kind,
    en: passage.kind,
    badge: "bg-card-muted text-text-muted",
  };
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount >= passage.questions.length;
  const correctCount = passage.questions.reduce((acc, q, i) => (answers[i] === q.answer ? acc + 1 : acc), 0);

  return (
    <div className="max-w-3xl mx-auto pb-28">
      {/* Top Controls */}
      <div className="flex items-center justify-between gap-2 mb-4">
        <Link
          href={backHref}
          onClick={() => stop()}
          className="inline-flex items-center gap-2 text-xs sm:text-sm text-text-muted hover:text-primary font-semibold bg-surface px-3.5 py-2 rounded-full border border-border-color shadow-sm"
        >
          <ArrowLeft size={16} />
          {isId ? "Daftar Bacaan" : "Passage List"}
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setFontIdx((i) => (i + 1) % FONT_SIZES.length)}
            className="px-3 py-2 rounded-full border border-border-color bg-surface text-xs font-bold text-text-main hover:border-primary/50 flex items-center gap-1.5 shadow-sm cursor-pointer"
            title={isId ? "Ubah ukuran huruf" : "Change font size"}
          >
            <Type size={14} />
            <span>A{fontIdx === 0 ? "-" : fontIdx === 2 ? "+" : ""}</span>
          </button>

          {isSupported && (
            <button
              onClick={() => (isPlaying ? stop() : speak(passage.text, passage.audioUrl))}
              className={`px-3 py-2 rounded-full border text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer ${
                isPlaying ? "bg-primary text-white border-primary" : "bg-surface border-border-color text-text-main hover:border-primary/50"
              }`}
              aria-label={isPlaying ? "Stop audio" : "Play passage audio"}
            >
              {isPlaying ? <VolumeX size={14} /> : <Volume2 size={14} />}
              <span className="hidden sm:inline">{isPlaying ? "Stop" : "Audio"}</span>
            </button>
          )}
        </div>
      </div>

      {/* Passage Card */}
      <div className="bg-surface rounded-3xl border border-border-color p-5 sm:p-7 shadow-sm mb-6">
        <div className="flex items-center justify-between gap-2 flex-wrap mb-3">
          <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${kindMeta.badge}`}>{isId ? kindMeta.id : kindMeta.en}</span>
          <span className="text-xs font-semibold text-text-subtle uppercase">{passage.id}</span>
        </div>

        <h1 className="text-lg sm:text-xl font-bold text-text-main mb-4">{pickLocalized(lang, passage.title_id, passage.title)}</h1>

        <div className={`whitespace-pre-line text-text-main bg-card-muted/25 rounded-2xl p-4 sm:p-5 border border-border-color/70 font-jp ${FONT_SIZES[fontIdx]}`}>{passage.text}</div>

        {/* Translation & Kanji Reference Toggles */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            onClick={() => setShowTranslation((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border-color bg-surface hover:bg-card-muted text-xs font-bold text-text-main transition-colors cursor-pointer"
          >
            {showTranslation ? <EyeOff size={14} /> : <Eye size={14} />}
            <span>{showTranslation ? (isId ? "Sembunyikan Terjemahan" : "Hide Translation") : isId ? "Lihat Terjemahan" : "Show Translation"}</span>
          </button>

          <button
            onClick={() => setShowOptionEn((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border-color bg-surface hover:bg-card-muted text-xs font-bold text-text-muted transition-colors cursor-pointer"
          >
            {showOptionEn ? <EyeOff size={14} /> : <Eye size={14} />}
            <span>{isId ? "Arti Opsi" : "Option Gloss"}</span>
          </button>

          <button
            onClick={() => void handleToggleKanjiRef()}
            aria-expanded={showKanjiRef}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
              showKanjiRef ? "bg-primary text-white border-primary" : "bg-surface border-border-color text-primary hover:bg-primary/5"
            }`}
          >
            <Grid2x2 size={14} />
            <span>{isId ? `Referensi Kanji (${passageKanjiChars.length})` : `Kanji Reference (${passageKanjiChars.length})`}</span>
          </button>
        </div>

        {showTranslation && (
          <div className="mt-3 p-4 rounded-2xl bg-primary/5 border border-primary/15 text-sm text-text-main leading-relaxed">
            <p className="text-[11px] font-bold uppercase tracking-wider text-primary mb-1">
              {isId && passage.translation_id ? "Terjemahan (ID)" : "English Translation"}
            </p>
            {pickLocalized(lang, passage.translation_id, passage.en)}
          </div>
        )}

        {showKanjiRef && (
          <div className="mt-3 p-4 rounded-2xl bg-card-muted/35 border border-border-color">
            <div className="flex items-center justify-between gap-2 mb-2.5 flex-wrap">
              <p className="text-xs font-bold uppercase tracking-wider text-text-main">{isId ? "Kanji di Bacaan Ini" : "Kanji in This Passage"}</p>
              <span className="text-[11px] text-text-muted">{isId ? "Klik kanji untuk membuka detail di tab baru" : "Click any kanji to open details in a new tab"}</span>
            </div>

            {passageKanjiChars.length === 0 ? (
              <p className="text-xs text-text-subtle">{isId ? "Tidak ada kanji di bacaan ini." : "No kanji found in this passage."}</p>
            ) : loadingKanjiRef ? (
              <div data-testid="kanji-ref-skeleton" className="grid grid-cols-2 sm:grid-cols-3 gap-2 animate-pulse">
                {Array.from({ length: Math.min(6, passageKanjiChars.length) }).map((_, idx) => (
                  <div key={idx} className="h-14 rounded-xl bg-surface/80 border border-border-color/60" />
                ))}
              </div>
            ) : kanjiRefError ? (
              <div className="text-xs text-red-600 dark:text-red-400 flex items-center justify-between gap-2 bg-red-500/10 rounded-xl px-3 py-2">
                <span>{isId ? "Gagal memuat referensi kanji." : "Failed to load kanji references."}</span>
                <button
                  type="button"
                  onClick={() => {
                    setShowKanjiRef(false);
                    void handleToggleKanjiRef();
                  }}
                  className="font-bold underline cursor-pointer"
                >
                  {isId ? "Coba lagi" : "Retry"}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-72 overflow-y-auto pr-1 scrollbar-thin">
                {passageKanjiChars.map((ch) => {
                  const info = kanjiMap?.[ch];
                  if (!info) {
                    return (
                      <div key={ch} className="p-2.5 rounded-xl border border-dashed border-border-color bg-surface/60 flex items-center gap-2.5 opacity-75">
                        <span className="text-2xl font-bold text-text-main font-jp">{ch}</span>
                        <span className="text-[10px] text-text-subtle leading-tight">{isId ? "Di luar JLPT N5–N1" : "Outside JLPT N5–N1"}</span>
                      </div>
                    );
                  }

                  const meaningText = isId && info.meanings_id && info.meanings_id.length > 0 ? info.meanings_id[0] : (info.meanings[0] ?? "");

                  return (
                    <Link
                      key={ch}
                      href={`/learn/${info.jlpt}/${info.subLevel}/${encodeURIComponent(info.character)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-2.5 rounded-xl border border-border-color bg-surface hover:border-primary hover:shadow-sm transition-all flex items-center justify-between gap-2 min-w-0"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-2xl font-bold text-text-main group-hover:text-primary transition-colors shrink-0 font-jp">{info.character}</span>
                        <div className="min-w-0">
                          <span className="inline-block px-1.5 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-bold">N{info.jlpt}</span>
                          <p className="text-[11px] font-medium text-text-muted truncate capitalize mt-0.5">{meaningText}</p>
                        </div>
                      </div>
                      <ExternalLink size={13} className="text-text-subtle group-hover:text-primary shrink-0" />
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Questions */}
      <MondaiInstruction
        jp="問題：次の文章を読んで、後の問いに対する答えとして最もよいものを、1・2・3・4から一つ選びなさい。"
        guideId="Cara mengerjakan: Baca wacana di atas, lalu pilih 1 jawaban paling tepat dari opsi 1, 2, 3, atau 4 untuk setiap pertanyaan."
        guideEn="How to answer: Read the passage above and choose the 1 best answer from options 1, 2, 3, or 4 for each question."
        lang={lang}
      />

      <div className="space-y-5">
        {passage.questions.map((q, qIdx) => {
          const chosen = answers[qIdx];
          const isAnswered = chosen !== undefined;
          const isCorrect = chosen === q.answer;
          const wrongReason = isAnswered && !isCorrect ? pickLocalized(lang, q.wrong_id?.[String(chosen)], q.wrong?.[String(chosen)]) : undefined;
          const localizedWhy = pickLocalized(lang, q.why_id, q.why);

          return (
            <div key={qIdx} className="bg-surface rounded-3xl border border-border-color p-5 sm:p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  {isId ? `Soal ${qIdx + 1}` : `Question ${qIdx + 1}`} / {passage.questions.length}
                </span>
              </div>

              <p className="text-base sm:text-lg font-bold text-text-main leading-relaxed mb-4 font-jp">{q.prompt}</p>

              <div className="grid grid-cols-1 gap-2.5">
                {q.options.map((opt, optIdx) => {
                  const optCorrect = optIdx === q.answer;
                  const optSelected = chosen === optIdx;
                  const optWrong = optSelected && !optCorrect;

                  let style = "border-border-color bg-surface text-text-main hover:border-primary/60";
                  if (isAnswered) {
                    if (optCorrect) {
                      style = "border-success bg-success/15 text-success font-bold";
                    } else if (optWrong) {
                      style = "border-error bg-error/15 text-error font-bold";
                    } else {
                      style = "border-border-color bg-card-muted/40 text-text-subtle opacity-70";
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      onClick={() => selectAnswer(qIdx, optIdx)}
                      disabled={isAnswered}
                      className={`w-full text-left p-3.5 rounded-2xl border-2 transition-all flex items-start gap-3 disabled:cursor-default cursor-pointer ${style}`}
                    >
                      <span
                        className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold mt-0.5 ${
                          !isAnswered ? "bg-card-muted text-text-muted" : optCorrect ? "bg-success text-white" : optWrong ? "bg-error text-white" : "bg-card-muted text-text-subtle"
                        }`}
                      >
                        {isAnswered && optCorrect ? "✓" : isAnswered && optWrong ? "✕" : ["1", "2", "3", "4"][optIdx]}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm sm:text-base font-medium leading-snug font-jp">{opt}</p>
                        {(showOptionEn || isAnswered) && pickLocalized(lang, q.opts_id?.[optIdx], q.optsEn?.[optIdx]) && (
                          <p className="text-xs text-text-muted mt-1">{pickLocalized(lang, q.opts_id?.[optIdx], q.optsEn?.[optIdx])}</p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className={`mt-4 p-4 rounded-2xl border-2 text-sm space-y-1.5 ${isCorrect ? "bg-success/10 border-success/30" : "bg-error/10 border-error/30"}`}>
                  <p className={`font-bold ${isCorrect ? "text-success" : "text-error"}`}>{isCorrect ? (isId ? "✓ Jawaban Benar!" : "✓ Correct!") : isId ? "✕ Kurang Tepat" : "✕ Not Quite Right"}</p>
                  {wrongReason && (
                    <p className="text-text-main leading-relaxed">
                      <span className="font-semibold">{isId ? "Kenapa pilihanmu salah: " : "Why your choice is wrong: "}</span>
                      {wrongReason}
                    </p>
                  )}
                  {localizedWhy && (
                    <p className="text-text-muted leading-relaxed">
                      <span className="font-semibold text-text-main">{isId ? "Pembahasan: " : "Explanation: "}</span>
                      {localizedWhy}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Passage Completion Footer */}
      {allAnswered && (
        <div className="mt-6 bg-surface rounded-3xl border border-border-color p-5 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-text-main">{isId ? `Selesai! Skor wacana ini: ${correctCount} / ${passage.questions.length}` : `Done! Score for this passage: ${correctCount} / ${passage.questions.length}`}</p>
            <p className="text-xs text-text-muted">{isId ? "Status selesai tersimpan di perangkat ini." : "Completion saved locally."}</p>
          </div>
          <button
            onClick={resetAnswers}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-border-color bg-surface hover:bg-card-muted text-xs font-bold text-text-main flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <RotateCcw size={14} />
            {isId ? "Ulangi" : "Retry"}
          </button>
        </div>
      )}

      {/* Always-visible Prev/Next Passage & Keyboard Navigation */}
      <KanjiNavigation
        prevUrl={prevPassage ? `/quiz/dokkai/${prevPassage.slug}` : undefined}
        nextUrl={nextPassage ? `/quiz/dokkai/${nextPassage.slug}` : undefined}
        onNavigate={stop}
      />
    </div>
  );
}
