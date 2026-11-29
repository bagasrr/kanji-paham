"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronRight, RotateCcw } from "lucide-react";
import { saveQuizAttempt, type QuizAnswerRecord } from "@/lib/quiz-history";
import { useLanguage } from "@/components/LanguageProvider";
import { MondaiInstruction } from "@/components/MondaiInstruction";
import { QuizRecap } from "@/components/QuizRecap";
import { getKanjiOptionFontSize, hasJapanese, isKanjiLike, JLPT_QUIZ_LEVELS } from "@/lib/quiz";

type JLPTQuestion = {
  prompt: string;
  options: string[];
  correctIndex: number;
  word: string;
  meaning: string;
  meaning_id?: string;
  meaning_en?: string;
};

type AnswerState = "unanswered" | "correct" | "wrong";

function renderUnderlinedPrompt(text: string) {
  const parts = text.split(/(__[^_]+__)/g);
  return parts.map((part, i) =>
    part.startsWith("__") && part.endsWith("__") ? (
      <span key={i} className="underline decoration-primary decoration-2 underline-offset-4 text-primary">
        {part.slice(2, -2)}
      </span>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

interface Props {
  level: number;
}

export function JlptQuizSession({ level }: Props) {
  const { lang } = useLanguage();

  const [loading, setLoading] = useState(true);
  const [retryCount, setRetryCount] = useState(0);
  const [questions, setQuestions] = useState<JLPTQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answerState, setAnswerState] = useState<AnswerState>("unanswered");
  const [score, setScore] = useState(0);
  const [history, setHistory] = useState<QuizAnswerRecord[]>([]);
  const [done, setDone] = useState(false);
  const [showNext, setShowNext] = useState(false);
  const startedAtRef = useRef<number>(0);
  const savedAttemptRef = useRef<boolean>(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadQuestions() {
      setLoading(true);
      try {
        const res = await fetch(`/api/quiz/jlpt?level=${level}&lang=${lang}`, {
          signal: controller.signal,
        });
        if (!res.ok) return;
        const data = (await res.json()) as { questions: JLPTQuestion[] };
        startedAtRef.current = Date.now();
        savedAttemptRef.current = false;
        setQuestions(data.questions);
        setIdx(0);
        setSelected(null);
        setAnswerState("unanswered");
        setScore(0);
        setHistory([]);
        setDone(false);
        setShowNext(false);
      } catch (err) {
        if ((err as { name?: string })?.name !== "AbortError") {
          console.error("[JlptQuizSession] Failed to load quiz:", err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadQuestions();
    return () => controller.abort();
  }, [level, lang, retryCount]);

  function selectAnswer(optionIdx: number) {
    if (answerState !== "unanswered") return;
    const q = questions[idx];
    const correct = optionIdx === q.correctIndex;
    setSelected(optionIdx);
    setAnswerState(correct ? "correct" : "wrong");
    if (correct) setScore((s) => s + 1);
    setShowNext(true);

    const meaning = lang === "id" ? q.meaning_id || q.meaning : q.meaning_en || q.meaning;
    setHistory((prev) => [
      ...prev,
      {
        itemKey: q.word,
        category: `N${level}`,
        prompt: q.prompt.replace(/__/g, ""),
        selectedText: q.options[optionIdx],
        correctText: q.options[q.correctIndex] ?? "",
        selectedIndex: optionIdx,
        correctIndex: q.correctIndex,
        isCorrect: correct,
        explanation: `${q.word} — ${meaning}`,
      },
    ]);
  }

  function goNext() {
    if (idx + 1 >= questions.length) {
      if (!savedAttemptRef.current && history.length > 0) {
        savedAttemptRef.current = true;
        saveQuizAttempt({
          source: "JLPT_SIM",
          level,
          mode: `N${level}`,
          startedAtMs: startedAtRef.current,
          answers: history,
        });
      }
      setDone(true);
    } else {
      setIdx((i) => i + 1);
      setSelected(null);
      setAnswerState("unanswered");
      setShowNext(false);
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] gap-5">
        <div className="relative w-16 h-16">
          <div className="w-16 h-16 border-4 border-border-color rounded-full" />
          <div className="w-16 h-16 border-4 border-t-primary border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin absolute inset-0" />
        </div>
        <div className="text-center">
          <p className="text-text-main font-semibold mb-1">{lang === "id" ? "Menyiapkan soal..." : "Preparing questions..."}</p>
          <p className="text-text-muted text-sm">{lang === "id" ? "Mengacak pertanyaan untuk kamu" : "Shuffling questions for you"}</p>
        </div>
      </div>
    );
  }

  if (done) {
    const pct = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;
    const isGreat = pct >= 80;
    const isOk = pct >= 50;
    const currentLevel = JLPT_QUIZ_LEVELS.find((l) => l.level === level);

    return (
      <div className="min-h-[70vh] flex flex-col justify-center py-8 px-4 pb-28">
        <div className="w-full max-w-2xl mx-auto">
          <div className="w-full max-w-md mx-auto">
            {/* Sakura decoration */}
            <div className="text-center mb-2 text-4xl opacity-30 select-none">🌸 🌸 🌸</div>

            <div className="bg-surface rounded-3xl border border-border-color p-8 text-center shadow-sm mb-6">
              {/* Trophy */}
              <div className="text-6xl mb-4 animate-bounce" style={{ animationDuration: "2s", animationIterationCount: 3 }}>
                {isGreat ? "🏆" : isOk ? "👏" : "📚"}
              </div>

              <h2 className="text-2xl font-bold text-text-main mb-1">
                {isGreat ? (lang === "id" ? "Luar Biasa!" : "Awesome!") : isOk ? (lang === "id" ? "Bagus sekali!" : "Well done!") : lang === "id" ? "Terus berlatih!" : "Keep practicing!"}
              </h2>
              <p className="text-text-muted mb-6 text-sm">{lang === "id" ? `Simulasi N${level} · ${currentLevel?.title ?? ""}` : `Simulation N${level} · ${currentLevel?.titleEn ?? ""}`}</p>

              {/* Score circle */}
              <div className="relative w-36 h-36 mx-auto mb-4">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle className="text-card-muted stroke-current" strokeWidth="8" cx="50" cy="50" r="40" fill="transparent" />
                  <circle
                    className={`${isGreat ? "text-success" : isOk ? "text-warning" : "text-primary"} stroke-current`}
                    strokeWidth="8"
                    strokeLinecap="round"
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                    strokeDasharray="251.2"
                    strokeDashoffset={251.2 - (251.2 * pct) / 100}
                    style={{ transition: "stroke-dashoffset 1s ease-out" }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-text-main">{pct}%</span>
                  <span className="text-xs text-text-muted">{lang === "id" ? "Benar" : "Correct"}</span>
                </div>
              </div>

              <p className="text-lg font-semibold text-text-main">{lang === "id" ? `${score} dari ${questions.length} soal benar` : `${score} of ${questions.length} questions correct`}</p>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <button
                onClick={() => setRetryCount((c) => c + 1)}
                className="w-full py-4 rounded-2xl bg-primary text-white font-bold text-base flex items-center justify-center gap-2 hover:bg-primary-hover transition-colors shadow-md active:scale-[0.98] cursor-pointer"
              >
                <RotateCcw size={18} /> {lang === "id" ? `Ulangi N${level}` : `Retry N${level}`}
              </button>
              <Link
                href="/quiz"
                className="w-full py-4 rounded-2xl border-2 border-border-color bg-surface text-text-main font-semibold text-base hover:border-primary/40 transition-colors active:scale-[0.98] flex items-center justify-center"
              >
                {lang === "id" ? "Pilih Level Lain" : "Choose Another Level"}
              </Link>
            </div>

            <div className="text-center mt-6 text-3xl opacity-20 select-none">✿ ✿ ✿</div>
          </div>

          <QuizRecap records={history} lang={lang} />
        </div>
      </div>
    );
  }

  if (questions.length === 0 || !questions[idx]) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4">
        <p className="text-sm text-text-muted">{lang === "id" ? "Soal belum tersedia untuk level ini." : "No questions available for this level."}</p>
        <Link href="/quiz" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border-color bg-surface text-sm font-semibold text-text-main">
          <ArrowLeft size={16} />
          {lang === "id" ? "Kembali" : "Back"}
        </Link>
      </div>
    );
  }

  const q = questions[idx];
  const progressPct = (idx / questions.length) * 100;
  const optionsAreKanji = q.options.every((o) => isKanjiLike(o));

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 pb-32">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Link
          href="/quiz"
          className="w-10 h-10 rounded-full border border-border-color bg-surface flex items-center justify-center text-text-muted hover:text-primary hover:border-primary transition-all shadow-sm shrink-0"
          aria-label={lang === "id" ? "Keluar dari quiz" : "Exit quiz"}
        >
          <ArrowLeft size={18} />
        </Link>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-bold uppercase tracking-widest text-text-muted">{lang === "id" ? `Simulasi N${level}` : `N${level} Simulation`}</span>
            <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-bold tabular-nums">
              {lang === "id" ? "Soal" : "Q"} {idx + 1}/{questions.length}
            </span>
          </div>
          {/* Progress bar */}
          <div className="h-2 bg-card-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full transition-all duration-500 ease-out" style={{ width: `${progressPct}%` }} />
          </div>
        </div>
      </div>

      {/* JLPT Instruction Banner */}
      <MondaiInstruction
        jp="問題：次の質問に最もよいものを、1・2・3・4から一つ選びなさい。"
        guideId="Cara mengerjakan: Baca pertanyaan di bawah, lalu pilih 1 jawaban yang paling tepat dari opsi 1, 2, 3, atau 4."
        guideEn="How to answer: Read the prompt below and choose the 1 best answer from options 1, 2, 3, or 4."
        lang={lang}
      />

      {/* Question Card */}
      <div className="bg-surface rounded-3xl border border-border-color p-6 md:p-10 mb-6 text-center shadow-sm min-h-[160px] flex flex-col items-center justify-center">
        <p className="text-xl md:text-2xl font-bold text-text-main leading-relaxed font-jp">{renderUnderlinedPrompt(q.prompt)}</p>
      </div>

      {/* Answer Grid */}
      <div className={`grid gap-3 ${optionsAreKanji ? "grid-cols-2" : "grid-cols-1"}`}>
        {q.options.map((option, i) => {
          const isCorrect = i === q.correctIndex;
          const isSelected = i === selected;
          const isWrong = isSelected && answerState === "wrong";

          let stateClass = "border-border-color bg-surface text-text-main hover:border-primary/60 hover:shadow-md hover:-translate-y-0.5";
          if (selected !== null) {
            if (isCorrect) stateClass = "border-success bg-success/15 text-success font-bold";
            else if (isWrong) stateClass = "border-error bg-error/15 text-error font-bold";
            else stateClass = "border-border-color bg-card-muted/50 text-text-subtle opacity-60";
          }

          return (
            <button
              key={i}
              onClick={() => selectAnswer(i)}
              disabled={answerState !== "unanswered"}
              aria-label={`${lang === "id" ? "Pilihan" : "Option"} ${["1", "2", "3", "4"][i]}: ${option}`}
              className={`
                relative border-2 rounded-2xl transition-all duration-200 text-left cursor-pointer
                disabled:cursor-default active:scale-[0.98]
                ${stateClass}
                ${optionsAreKanji ? "flex flex-col items-center justify-center py-5 px-2 sm:px-4 min-h-[84px]" : "flex items-center gap-4 p-4"}
              `}
            >
              {/* Option label badge */}
              <span
                className={`
                shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors
                ${selected === null ? "bg-card-muted text-text-muted" : isCorrect ? "bg-success text-white" : isWrong ? "bg-error text-white" : "bg-card-muted text-text-subtle"}
                ${optionsAreKanji ? "absolute top-2 left-2 w-6 h-6 text-[10px]" : ""}
              `}
              >
                {selected !== null && isCorrect ? "✓" : selected !== null && isWrong ? "✕" : ["1", "2", "3", "4"][i]}
              </span>

              <span
                className={`font-semibold leading-snug whitespace-nowrap text-center max-w-full overflow-hidden text-ellipsis px-1 ${
                  optionsAreKanji ? `${getKanjiOptionFontSize(option)} font-jp` : hasJapanese(option) ? "text-base md:text-lg font-jp" : "text-base md:text-lg"
                }`}
              >
                {option}
              </span>
            </button>
          );
        })}
      </div>

      {/* Feedback + Next */}
      {showNext && (
        <div className="mt-6">
          {/* Feedback panel */}
          <div
            className={`
            p-4 rounded-2xl mb-4 border-2
            ${answerState === "correct" ? "bg-success/15 border-success/30" : "bg-error/15 border-error/30"}
          `}
          >
            <p className={`font-bold mb-1 flex items-center gap-2 ${answerState === "correct" ? "text-success" : "text-error"}`}>
              {answerState === "correct" ? (lang === "id" ? "✓ Benar!" : "✓ Correct!") : lang === "id" ? "✕ Kurang tepat" : "✕ Not quite right"}
            </p>
            <p className="text-sm text-text-muted">
              <span className="font-semibold text-text-main font-jp">{q.word}</span> {lang === "id" ? "berarti" : "means"}{" "}
              <span className="font-semibold text-text-main">{lang === "id" ? q.meaning_id || q.meaning : q.meaning_en || q.meaning}</span>
            </p>
          </div>

          {/* Next CTA */}
          <button onClick={goNext} className="w-full py-4 rounded-2xl bg-primary text-white font-bold text-base flex items-center justify-center gap-2 hover:bg-primary-hover transition-colors shadow-md active:scale-[0.98] cursor-pointer">
            {idx + 1 >= questions.length ? (lang === "id" ? "Lihat Hasil 🏆" : "View Results 🏆") : lang === "id" ? "Soal Berikutnya" : "Next Question"}
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
}
