"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import type { QuizAnswerRecord } from "@/lib/quiz-history";

type FilterMode = "all" | "correct" | "wrong";

interface Props {
  records: QuizAnswerRecord[];
  lang: "id" | "en";
}

export function QuizRecap({ records, lang }: Props) {
  const isId = lang === "id";
  const [filter, setFilter] = useState<FilterMode>("all");

  const counts = useMemo(() => {
    let correct = 0;
    for (const r of records) {
      if (r.isCorrect) correct += 1;
    }
    return {
      all: records.length,
      correct,
      wrong: records.length - correct,
    };
  }, [records]);

  const filtered = useMemo(() => {
    if (filter === "correct") return records.filter((r) => r.isCorrect);
    if (filter === "wrong") return records.filter((r) => !r.isCorrect);
    return records;
  }, [records, filter]);

  if (records.length === 0) return null;

  return (
    <section aria-label={isId ? "Recap Jawaban" : "Answer Recap"} className="mt-8 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-text-main">
            {isId ? "Recap & Review Jawaban" : "Answer Recap & Review"}
          </h3>
          <p className="text-xs text-text-muted">
            {isId
              ? `${counts.correct} benar · ${counts.wrong} salah dari ${counts.all} soal`
              : `${counts.correct} correct · ${counts.wrong} wrong out of ${counts.all} questions`}
          </p>
        </div>

        <div
          role="group"
          aria-label={isId ? "Filter recap jawaban" : "Filter answer recap"}
          className="inline-flex items-center gap-1 bg-surface border border-border-color rounded-2xl p-1 self-start sm:self-auto"
        >
          {(
            [
              { key: "all", label: isId ? `Semua (${counts.all})` : `All (${counts.all})` },
              { key: "correct", label: isId ? `Benar (${counts.correct})` : `Correct (${counts.correct})` },
              { key: "wrong", label: isId ? `Salah (${counts.wrong})` : `Wrong (${counts.wrong})` },
            ] as const
          ).map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                aria-pressed={active}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  active ? "bg-primary text-white shadow-sm" : "text-text-muted hover:text-text-main"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-surface rounded-2xl border border-dashed border-border-color p-6 text-center text-xs sm:text-sm text-text-muted">
          {isId ? "Tidak ada soal pada kategori ini." : "No questions in this filter."}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((rec, i) => {
            const origIndex = records.indexOf(rec);
            const num = origIndex >= 0 ? origIndex + 1 : i + 1;
            return (
              <div
                key={`${num}-${rec.itemKey}`}
                className={`bg-surface rounded-2xl border-2 p-4 sm:p-5 shadow-sm space-y-2.5 ${
                  rec.isCorrect ? "border-success/35" : "border-error/35"
                }`}
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-bold uppercase tracking-wider text-text-muted">
                    {isId ? `Soal ${num}` : `Question ${num}`}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      rec.isCorrect ? "bg-success/15 text-success" : "bg-error/15 text-error"
                    }`}
                  >
                    {rec.isCorrect ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
                    {rec.isCorrect ? (isId ? "Benar" : "Correct") : isId ? "Salah" : "Wrong"}
                  </span>
                </div>

                <p className="text-sm sm:text-base font-bold text-text-main font-jp leading-relaxed">
                  {rec.prompt}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div
                    className={`rounded-xl p-2.5 border ${
                      rec.isCorrect
                        ? "bg-success/10 border-success/30 text-success"
                        : "bg-error/10 border-error/30 text-error"
                    }`}
                  >
                    <span className="block text-[10px] font-bold uppercase opacity-80 mb-0.5">
                      {isId ? "Jawabanmu" : "Your Answer"}
                    </span>
                    <span className="font-semibold font-jp">{rec.selectedText || "—"}</span>
                  </div>

                  {!rec.isCorrect && (
                    <div className="rounded-xl p-2.5 border bg-success/10 border-success/30 text-success">
                      <span className="block text-[10px] font-bold uppercase opacity-80 mb-0.5">
                        {isId ? "Jawaban Benar" : "Correct Answer"}
                      </span>
                      <span className="font-semibold font-jp">{rec.correctText}</span>
                    </div>
                  )}
                </div>

                {rec.explanation && (
                  <p className="text-xs text-text-muted leading-relaxed bg-card-muted/35 rounded-xl p-2.5 border border-border-color/60">
                    <span className="font-semibold text-text-main">{isId ? "Pembahasan: " : "Note: "}</span>
                    {rec.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
