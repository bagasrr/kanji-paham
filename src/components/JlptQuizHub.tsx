"use client";

import Link from "next/link";
import { BookOpen, ChevronRight, ClipboardCheck, FileText, Languages, Zap } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { JLPT_QUIZ_LEVELS } from "@/lib/quiz";

export function JlptQuizHub() {
  const { lang } = useLanguage();

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 pb-32">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-primary/10 rounded-2xl flex items-center justify-center">
            <BookOpen size={20} className="text-primary" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-text-main">{lang === "id" ? "Simulasi Ujian JLPT" : "JLPT Exam Simulation"}</h1>
            <p className="text-text-muted text-sm font-medium">{lang === "id" ? "Uji kemampuan kosakatamu sebelum ujian asli" : "Test your vocabulary before the real exam"}</p>
          </div>
        </div>

        {/* Motivational banner */}
        <div className="mt-4 bg-primary/5 border border-primary/15 rounded-2xl px-4 py-3 flex items-center gap-3">
          <span className="text-2xl">⚡</span>
          <p className="text-sm text-text-main font-medium">{lang === "id" ? "Latihan sedikit hari ini, biar besok makin paham." : "A little daily practice makes mastery effortless."}</p>
        </div>
      </div>

      {/* Exercise Modes: Dokkai & Contextual Vocab */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs font-bold uppercase tracking-widest text-text-muted">{lang === "id" ? "Latihan Baru · Bacaan & Konteks" : "New Practice · Reading & Context"}</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Link href="/quiz/dokkai?page=1&limit=10" className="group rounded-2xl border-2 border-border-color bg-surface p-5 hover:border-primary hover:shadow-md transition-all flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-lg bg-primary/10 text-primary text-xs font-bold font-jp">読解 Dokkai</span>
                <span className="text-xs font-semibold text-text-subtle">{lang === "id" ? "97 wacana" : "97 passages"}</span>
              </div>
              <h3 className="text-base font-bold text-text-main group-hover:text-primary transition-colors">{lang === "id" ? "Latihan Membaca (Dokkai)" : "Reading Comprehension"}</h3>
              <p className="text-xs text-text-muted mt-1">{lang === "id" ? "Bacaan pendek, info, hingga panjang lengkap dengan audio & pembahasan" : "Short, notice, medium & long passages with audio & explanations"}</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
              <FileText size={17} />
            </div>
          </Link>

          <Link href="/quiz/vocab" className="group rounded-2xl border-2 border-border-color bg-surface p-5 hover:border-secondary hover:shadow-md transition-all flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-lg bg-secondary/15 text-secondary text-xs font-bold font-jp">文脈 Vocab</span>
                <span className="text-xs font-semibold text-text-subtle">{lang === "id" ? "772 soal" : "772 questions"}</span>
              </div>
              <h3 className="text-base font-bold text-text-main group-hover:text-secondary transition-colors">{lang === "id" ? "Kosakata Kontekstual" : "Contextual Vocabulary"}</h3>
              <p className="text-xs text-text-muted mt-1">{lang === "id" ? "Latihan parafrasa & ketepatan pemakaian kata dalam kalimat" : "Paraphrase & correct sentence usage drills with fixes"}</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-secondary/15 text-secondary group-hover:bg-secondary group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
              <Languages size={17} />
            </div>
          </Link>

          <Link href="/kana/quiz" className="sm:col-span-2 group rounded-2xl border-2 border-border-color bg-surface p-5 hover:border-primary hover:shadow-md transition-all flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-lg bg-primary/10 text-primary text-xs font-bold font-jp">かな Kana</span>
                <span className="text-xs font-semibold text-text-subtle">{lang === "id" ? "238 huruf" : "238 chars"}</span>
              </div>
              <h3 className="text-base font-bold text-text-main group-hover:text-primary transition-colors">{lang === "id" ? "Ujian Hiragana & Katakana" : "Hiragana & Katakana Exam"}</h3>
              <p className="text-xs text-text-muted mt-1">{lang === "id" ? "Dasar, tenten/maru, gabungan, serapan asing, mode suara & recap jawaban" : "Basic, tenten/maru, combinations, loanwords, listening mode & recap"}</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
              <ClipboardCheck size={17} />
            </div>
          </Link>
        </div>
      </div>

      {/* Mode info */}
      <div className="flex items-center gap-2 mb-4">
        <div className="flex items-center gap-1.5 bg-surface border border-border-color rounded-full px-3 py-1.5 shadow-sm">
          <Zap size={13} className="text-warning" />
          <span className="text-xs font-semibold text-text-main">{lang === "id" ? "Soal Acak" : "Randomized"}</span>
        </div>
        <div className="flex items-center gap-1.5 bg-surface border border-border-color rounded-full px-3 py-1.5 shadow-sm">
          <span className="text-xs">🕐</span>
          <span className="text-xs font-semibold text-text-main">{lang === "id" ? "~5 Menit" : "~5 Mins"}</span>
        </div>
      </div>

      {/* Level Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {JLPT_QUIZ_LEVELS.map(({ level, label, title, titleEn, subtitle, subtitleEn, emoji, badge, accentBg }) => (
          <Link
            key={level}
            href={`/quiz/jlpt/n${level}`}
            className="group relative overflow-hidden rounded-2xl border-2 border-border-color bg-surface p-5 text-left transition-all duration-200 hover:border-primary hover:shadow-lg hover:-translate-y-1 active:scale-[0.98] active:translate-y-0"
          >
            {/* Decorative corner */}
            <div className="absolute top-0 right-0 text-5xl opacity-10 leading-none -mt-1 -mr-2 select-none pointer-events-none group-hover:opacity-20 transition-opacity" aria-hidden>
              {emoji}
            </div>

            {/* Level badge */}
            <span className={`inline-block px-2.5 py-1 rounded-lg text-xs font-bold mb-3 ${badge}`}>{label}</span>

            <h3 className="text-base font-bold text-text-main mb-0.5">{lang === "id" ? title : titleEn}</h3>
            <p className="text-xs text-text-muted mb-4">{lang === "id" ? subtitle : subtitleEn}</p>

            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-text-muted group-hover:text-text-main transition-colors">{lang === "id" ? "Mulai Ujian" : "Start Exam"}</span>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white transition-transform group-hover:scale-110 ${accentBg}`}>
                <ChevronRight size={16} />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Footer hint */}
      <p className="text-center text-xs text-text-subtle mt-8">{lang === "id" ? "Soal diacak dari kosakata JLPT yang sering muncul di ujian asli" : "Questions are randomized from frequent JLPT vocabulary in real exams"}</p>
    </div>
  );
}
