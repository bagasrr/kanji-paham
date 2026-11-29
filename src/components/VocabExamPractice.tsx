"use client";

import Link from "next/link";
import { ArrowLeft, ChevronRight, Languages, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import type { VocabExamMode } from "@/components/VocabExamSession";

interface Props {
  counts: { all: number; para: number; usage: number };
}

export function VocabExamPractice({ counts }: Props) {
  const { lang } = useLanguage();
  const isId = lang === "id";

  const modeCards: Array<{
    key: VocabExamMode;
    badge: string;
    titleId: string;
    titleEn: string;
    descId: string;
    descEn: string;
    count: number;
  }> = [
    {
      key: "all",
      badge: "Mix",
      titleId: "Campuran Kontekstual (20 Soal)",
      titleEn: "Mixed Contextual Drill (20 Qs)",
      descId: "Gabungan acak soal parafrasa dan ketepatan pemakaian kata dalam kalimat.",
      descEn: "Random mix of paraphrase and contextual word usage questions.",
      count: counts.all,
    },
    {
      key: "para",
      badge: "類義語",
      titleId: "Parafrasa / Sinonim dalam Kalimat",
      titleEn: "Paraphrase in Context",
      descId: "Tebak arti paling tepat untuk kata bertanda 【...】 di dalam kalimat.",
      descEn: "Choose the closest expression for the bracketed 【...】 word.",
      count: counts.para,
    },
    {
      key: "usage",
      badge: "用法",
      titleId: "Ketepatan Pemakaian Kata",
      titleEn: "Correct Word Usage",
      descId: "Pilih kalimat yang memakai kosakata target secara alami & benar, lengkap dengan koreksi.",
      descEn: "Pick the sentence using the target word naturally, with fixes for wrong choices.",
      count: counts.usage,
    },
  ];

  return (
    <div className="max-w-3xl mx-auto pb-28">
      <Link href="/quiz" className="inline-flex items-center gap-2 text-xs sm:text-sm text-text-muted hover:text-primary font-semibold bg-surface px-3.5 py-2 rounded-full border border-border-color shadow-sm mb-4">
        <ArrowLeft size={16} />
        {isId ? "Kembali ke Hub Latihan" : "Back to Practice Hub"}
      </Link>

      <div className="flex items-center gap-3 mb-6">
        <div className="w-11 h-11 rounded-2xl bg-secondary/15 text-secondary flex items-center justify-center shrink-0">
          <Languages size={22} />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-text-main">{isId ? "Kosakata Kontekstual" : "Contextual Vocabulary"}</h1>
          <p className="text-xs sm:text-sm text-text-muted">{isId ? `${counts.all} soal format JLPT lengkap dengan pembahasan & koreksi kalimat` : `${counts.all} JLPT-style questions with detailed feedback & sentence fixes`}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5">
        {modeCards.map((c) => (
          <Link
            key={c.key}
            href={`/quiz/vocab/${c.key}`}
            className="group text-left bg-surface rounded-2xl border-2 border-border-color hover:border-primary p-5 transition-all hover:shadow-md active:scale-[0.99] flex items-center justify-between gap-4"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-lg bg-primary/10 text-primary text-xs font-bold">{c.badge}</span>
                <span className="text-xs font-semibold text-text-subtle flex items-center gap-1">
                  <Sparkles size={12} /> {c.count} {isId ? "soal" : "questions"}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-text-main group-hover:text-primary transition-colors">{isId ? c.titleId : c.titleEn}</h3>
              <p className="text-xs sm:text-sm text-text-muted mt-1 leading-relaxed">{isId ? c.descId : c.descEn}</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <ChevronRight size={18} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
