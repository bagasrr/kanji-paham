"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronRight, Eye, EyeOff, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { pickLocalized, type VocabExamQuestion, type VocabExamUsageWrongDetail } from "@/lib/types";
import { saveQuizAttempt, type QuizAnswerRecord } from "@/lib/quiz-history";
import { useLanguage } from "@/components/LanguageProvider";
import { MondaiInstruction } from "@/components/MondaiInstruction";
import { QuizRecap } from "@/components/QuizRecap";
import { useJapaneseSpeech } from "@/hooks/useJapaneseSpeech";

export type VocabExamMode = "all" | "para" | "usage";
type AnswerState = "unanswered" | "correct" | "wrong";

interface Props {
  mode: VocabExamMode;
}

function renderBracketHighlight(text: string) {
  const parts = text.split(/(【[^】]+】)/g);
  return parts.map((part, i) =>
    part.startsWith("【") && part.endsWith("】") ? (
      <span key={i} className="mx-0.5 px-1.5 py-0.5 rounded-md bg-primary/15 text-primary border-b-2 border-primary">
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

function isUsageDetail(value: string | VocabExamUsageWrongDetail | undefined): value is VocabExamUsageWrongDetail {
  return typeof value === "object" && value !== null && "why" in value;
}

export function VocabExamSession({ mode }: Props) {
  const { lang } = useLanguage();
  const isId = lang === "id";
  const { speak, stop, isPlaying, isSupported } = useJapaneseSpeech();

  const [questions, setQuestions] = useState<VocabExamQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [retryCount, setRetryCount] = useState(0);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answerState, setAnswerState] = useState<AnswerState>("unanswered");
  const [showGloss, setShowGloss] = useState(false);
  const [score, setScore] = useState(0);
  const [history, setHistory] = useState<QuizAnswerRecord[]>([]);
  const [done, setDone] = useState(false);
  const startedAtRef = useRef<number>(0);
  const savedAttemptRef = useRef<boolean>(false);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      try {
        const res = await fetch(`/api/exercises/vocab?mode=${mode}&limit=20`, {
          signal: controller.signal,
        });
        if (!res.ok) return;
        const data = (await res.json()) as { questions: VocabExamQuestion[] };
        startedAtRef.current = Date.now();
        savedAttemptRef.current = false;
        setQuestions(data.questions);
        setIdx(0);
        setSelected(null);
        setAnswerState("unanswered");
        setShowGloss(false);
        setScore(0);
        setHistory([]);
        setDone(false);
      } catch (err) {
        if ((err as { name?: string })?.name !== "AbortError") {
          console.error("[VocabExamSession] Failed to load questions:", err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void load();
    return () => controller.abort();
  }, [mode, retryCount]);

  function selectAnswer(optIdx: number) {
    if (answerState !== "unanswered" || !questions[idx]) return;
    const q = questions[idx];
    const correct = optIdx === q.answer;
    setSelected(optIdx);
    setAnswerState(correct ? "correct" : "wrong");
    if (correct) setScore((s) => s + 1);

    const wrongMap = isId && q.wrong_id ? q.wrong_id : (q.wrong ?? q.wrong_id);
    const wrongEntry = !correct && wrongMap ? wrongMap[String(optIdx)] : undefined;
    const wrongDetail =
      typeof wrongEntry === "string"
        ? wrongEntry
        : isUsageDetail(wrongEntry)
          ? [wrongEntry.why, wrongEntry.fix ? `${isId ? "Benar" : "Correct"}: ${wrongEntry.fix}` : ""].filter(Boolean).join(" · ")
          : "";
    const localizedWhy = pickLocalized(lang, q.why_id, q.why);
    const explanation = [wrongDetail, localizedWhy].filter(Boolean).join(" — ") || undefined;

    setHistory((prev) => [
      ...prev,
      {
        itemKey: q.targetWord,
        category: q.mode,
        prompt: q.prompt,
        selectedText: q.options[optIdx],
        correctText: q.options[q.answer] ?? "",
        selectedIndex: optIdx,
        correctIndex: q.answer,
        isCorrect: correct,
        explanation,
      },
    ]);
  }

  function goNext() {
    stop();
    if (idx + 1 >= questions.length) {
      if (!savedAttemptRef.current && history.length > 0) {
        savedAttemptRef.current = true;
        saveQuizAttempt({
          source: "VOCAB_EXAM",
          mode,
          startedAtMs: startedAtRef.current,
          answers: history,
        });
      }
      setDone(true);
      return;
    }
    setIdx((i) => i + 1);
    setSelected(null);
    setAnswerState("unanswered");
    setShowGloss(false);
  }

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-sm text-text-muted">{isId ? "Menyiapkan soal kosakata kontekstual..." : "Preparing contextual vocabulary questions..."}</p>
      </div>
    );
  }

  if (done) {
    const pct = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;
    return (
      <div className="max-w-2xl mx-auto py-8 pb-28">
        <div className="max-w-md mx-auto bg-surface rounded-3xl border border-border-color p-7 text-center shadow-sm mb-5">
          <div className="text-5xl mb-3">{pct >= 80 ? "🏆" : pct >= 50 ? "👏" : "📚"}</div>
          <h2 className="text-2xl font-bold text-text-main mb-1">{pct >= 80 ? (isId ? "Luar Biasa!" : "Awesome!") : pct >= 50 ? (isId ? "Bagus!" : "Well Done!") : isId ? "Terus Berlatih!" : "Keep Practicing!"}</h2>
          <p className="text-sm text-text-muted mb-5">
            {score} / {questions.length} ({pct}%)
          </p>
          <div className="space-y-3">
            <button onClick={() => setRetryCount((c) => c + 1)} className="w-full py-3.5 rounded-2xl bg-primary hover:bg-primary-hover text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer">
              <RotateCcw size={16} />
              {isId ? "Latihan 20 Soal Lagi" : "Practice 20 More"}
            </button>
            <Link
              href="/quiz/vocab"
              className="w-full py-3.5 rounded-2xl border-2 border-border-color bg-surface text-text-main font-semibold text-sm flex items-center justify-center"
            >
              {isId ? "Pilih Mode Lain" : "Choose Another Mode"}
            </Link>
          </div>
        </div>

        <QuizRecap records={history} lang={lang} />
      </div>
    );
  }

  if (questions.length === 0 || !questions[idx]) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4">
        <p className="text-sm text-text-muted">{isId ? "Belum ada soal untuk mode ini." : "No questions available for this mode."}</p>
        <Link href="/quiz/vocab" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border-color bg-surface text-sm font-semibold text-text-main">
          <ArrowLeft size={16} />
          {isId ? "Kembali" : "Back"}
        </Link>
      </div>
    );
  }

  const q = questions[idx];
  const progressPct = (idx / questions.length) * 100;
  const isAnswered = answerState !== "unanswered";
  const wrongMap = isId && q.wrong_id ? q.wrong_id : (q.wrong ?? q.wrong_id);
  const wrongEntry = isAnswered && answerState === "wrong" && selected !== null && wrongMap ? wrongMap[String(selected)] : undefined;
  const localizedPromptTranslation = pickLocalized(lang, q.translation_id, q.en);
  const localizedWhy = pickLocalized(lang, q.why_id, q.why);

  return (
    <div className="max-w-2xl mx-auto pb-28">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <Link
          href="/quiz/vocab"
          onClick={() => stop()}
          className="w-10 h-10 rounded-full border border-border-color bg-surface flex items-center justify-center text-text-muted hover:text-primary shrink-0"
          aria-label={isId ? "Kembali" : "Back"}
        >
          <ArrowLeft size={18} />
        </Link>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-bold uppercase tracking-wider text-primary">{q.mode === "para" ? (isId ? "Parafrasa Kata" : "Paraphrase") : isId ? "Pemakaian Kalimat" : "Context Usage"}</span>
            <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-bold tabular-nums">
              {isId ? "Soal" : "Q"} {idx + 1}/{questions.length}
            </span>
          </div>
          <div className="h-2 bg-card-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
          </div>
        </div>
      </div>

      {/* JLPT Instruction Banner */}
      <MondaiInstruction
        jp={q.mode === "para" ? "問題：【　】の言葉に意味が最も近いものを、1・2・3・4から一つ選びなさい。" : "問題：次の言葉の使い方として最もよいものを、1・2・3・4から一つ選びなさい。"}
        guideId={
          q.mode === "para"
            ? "Cara mengerjakan: Perhatikan kata di dalam tanda 【　】, lalu pilih 1 jawaban (1–4) yang artinya paling dekat."
            : `Cara mengerjakan: Pilih 1 kalimat (1–4) yang menggunakan kata 「${q.targetWord}」 secara paling tepat dan alami.`
        }
        guideEn={q.mode === "para" ? "How to answer: Look at the word inside 【　】 and pick 1 option (1–4) closest in meaning." : `How to answer: Pick the 1 sentence (1–4) that uses 「${q.targetWord}」 most accurately and naturally.`}
        lang={lang}
      />

      {/* Prompt Card */}
      <div className="bg-surface rounded-3xl border border-border-color p-5 sm:p-7 mb-5 shadow-sm">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="px-2.5 py-1 rounded-lg bg-primary/10 text-primary text-xs font-bold font-jp">{q.targetWord}</span>
          <div className="flex items-center gap-2">
            {isSupported && (
              <button
                type="button"
                onClick={() => (isPlaying ? stop() : speak(q.prompt.replace(/[【】]/g, ""), q.audioUrl))}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-semibold transition-colors cursor-pointer ${
                  isPlaying ? "bg-primary text-white border-primary" : "bg-surface border-border-color text-text-muted hover:text-primary"
                }`}
                aria-label={isPlaying ? "Stop audio" : "Play question audio"}
              >
                {isPlaying ? <VolumeX size={13} /> : <Volume2 size={13} />}
                <span>{isPlaying ? "Stop" : "Audio"}</span>
              </button>
            )}
            <button onClick={() => setShowGloss((v) => !v)} className="inline-flex items-center gap-1 text-xs font-semibold text-text-muted hover:text-primary cursor-pointer">
              {showGloss ? <EyeOff size={14} /> : <Eye size={14} />}
              <span>{isId ? "Arti" : "Meaning"}</span>
            </button>
          </div>
        </div>
        <p className="text-lg sm:text-xl font-bold text-text-main leading-relaxed font-jp">{q.mode === "para" ? renderBracketHighlight(q.prompt) : q.prompt}</p>
        {(showGloss || isAnswered) && localizedPromptTranslation && (
          <p className="mt-3 text-xs sm:text-sm text-text-muted border-t border-border-color/60 pt-2.5">{localizedPromptTranslation}</p>
        )}
      </div>

      {/* Options */}
      <div className="grid grid-cols-1 gap-2.5">
        {q.options.map((opt, optIdx) => {
          const optCorrect = optIdx === q.answer;
          const optSelected = selected === optIdx;
          const optWrong = optSelected && !optCorrect;

          let stateClass = "border-border-color bg-surface text-text-main hover:border-primary/60";
          if (isAnswered) {
            if (optCorrect) {
              stateClass = "border-success bg-success/15 text-success font-bold";
            } else if (optWrong) {
              stateClass = "border-error bg-error/15 text-error font-bold";
            } else {
              stateClass = "border-border-color bg-card-muted/40 text-text-subtle opacity-70";
            }
          }

          return (
            <button
              key={optIdx}
              onClick={() => selectAnswer(optIdx)}
              disabled={isAnswered}
              className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-start gap-3 disabled:cursor-default cursor-pointer ${stateClass}`}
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
                {(showGloss || isAnswered) && pickLocalized(lang, q.opts_id?.[optIdx], q.optsEn?.[optIdx]) && (
                  <p className="text-xs text-text-muted mt-1">{pickLocalized(lang, q.opts_id?.[optIdx], q.optsEn?.[optIdx])}</p>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Rich Feedback */}
      {isAnswered && (
        <div className="mt-5 space-y-3">
          <div className={`p-4 rounded-2xl border-2 text-sm space-y-2 ${answerState === "correct" ? "bg-success/10 border-success/30" : "bg-error/10 border-error/30"}`}>
            <p className={`font-bold ${answerState === "correct" ? "text-success" : "text-error"}`}>{answerState === "correct" ? (isId ? "✓ Benar!" : "✓ Correct!") : isId ? "✕ Kurang tepat" : "✕ Not quite right"}</p>

            {typeof wrongEntry === "string" && <p className="text-text-main leading-relaxed">{wrongEntry}</p>}

            {isUsageDetail(wrongEntry) && (
              <div className="space-y-1 text-text-main">
                <p className="leading-relaxed">{wrongEntry.why}</p>
                {wrongEntry.fix && (
                  <p className="text-xs bg-surface/80 rounded-xl p-2.5 border border-border-color">
                    <span className="font-bold text-primary block mb-0.5">{isId ? "Kalimat yang benar:" : "Corrected sentence:"}</span>
                    {wrongEntry.fix}
                    {pickLocalized(lang, wrongEntry.fixId, wrongEntry.fixEn) && (
                      <span className="block text-text-muted mt-0.5">{pickLocalized(lang, wrongEntry.fixId, wrongEntry.fixEn)}</span>
                    )}
                  </p>
                )}
              </div>
            )}

            {localizedWhy && (
              <p className="text-text-muted leading-relaxed">
                <span className="font-semibold text-text-main">{isId ? "Pembahasan: " : "Why: "}</span>
                {localizedWhy}
              </p>
            )}
          </div>

          <button onClick={goNext} className="w-full py-3.5 rounded-2xl bg-primary hover:bg-primary-hover text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer">
            {idx + 1 >= questions.length ? (isId ? "Lihat Hasil 🏆" : "View Results 🏆") : isId ? "Soal Berikutnya" : "Next Question"}
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
