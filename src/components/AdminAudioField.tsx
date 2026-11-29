"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp, Copy, Loader2, Play, RotateCcw, Sparkles, Square, Upload } from "lucide-react";
import { useToast } from "@/components/Toast";

type VoicePreset = "female" | "male";

interface VoiceOption {
  id: VoicePreset;
  label: string;
}

interface AudioStatus {
  supabaseConfigured: boolean;
  elevenLabsConfigured: boolean;
  voices?: VoiceOption[];
}

interface Props {
  label?: string;
  value: string;
  onChange: (nextUrl: string) => void;
  folder: string;
  slug: string;
  sourceText?: string;
  contextTitle?: string;
}

const DEFAULT_VOICE_OPTIONS: readonly VoiceOption[] = [
  { id: "female", label: "Cewek" },
  { id: "male", label: "Cowok" },
];
const V3_TAGS = ["[pause]", "[warmly]", "[gentle]", "[calm]", "[cheerful]", "[serious]", "[slows down]"] as const;
const SPEED_PRESETS = [0.8, 0.85, 0.95, 1.0] as const;

let cachedStatus: AudioStatus | null = null;

function buildAiTagPrompt(text: string, contextTitle?: string): string {
  const ctx = contextTitle?.trim() || "(sesuai teks)";
  return [
    "Kamu adalah voice director untuk materi belajar bahasa Jepang (JLPT).",
    "Tambahkan inline Audio Tags ElevenLabs v3 ke teks bahasa Jepang berikut agar terdengar natural, ekspresif, dan nyaman dipelajari (tidak terburu-buru).",
    "",
    "Aturan ketat:",
    "1. JANGAN ubah, tambah, atau hapus satu huruf pun dari kata/kalimat bahasa Jepang aslinya.",
    "2. Hanya sisipkan tag ElevenLabs v3 dalam tanda kurung siku `[...]` dan tanda baca jeda (`、` atau `。`) bila perlu.",
    "3. Tag yang boleh dipakai (pilih sesuai konteks): `[warmly]`, `[gentle]`, `[calm]`, `[cheerful]`, `[serious]`, `[informative]`, `[worried]`, `[conversational]`, `[pause]`, `[slows down]`.",
    "4. Jangan gunakan tag XML/SSML seperti `<break>`. Cukup 1 tag emosi di awal/perubahan nada + `[pause]` di batas kalimat penting.",
    "5. Berikan output HANYA naskah siap tempel ke ElevenLabs tanpa penjelasan tambahan.",
    "",
    `Konteks/Judul: ${ctx}`,
    "Teks bahasa Jepang:",
    text.trim() || "<TEMPEL TEKS BACAAN DI SINI>",
  ].join("\n");
}

export function AdminAudioField({
  label = "Audio (Supabase Storage / ElevenLabs)",
  value,
  onChange,
  folder,
  slug,
  sourceText = "",
  contextTitle,
}: Props) {
  const { showToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const scriptRef = useRef<HTMLTextAreaElement | null>(null);

  const [status, setStatus] = useState<AudioStatus>(
    cachedStatus ?? { supabaseConfigured: false, elevenLabsConfigured: false }
  );
  const [busy, setBusy] = useState<"upload" | "elevenlabs" | null>(null);
  const [playing, setPlaying] = useState(false);
  const [showV3Panel, setShowV3Panel] = useState(false);
  const [speed, setSpeed] = useState<number>(0.85);
  const [voicePreset, setVoicePreset] = useState<VoicePreset>("female");
  const [customScript, setCustomScript] = useState<{ key: string; text: string } | null>(null);

  const voiceOptions = status.voices?.length ? status.voices : DEFAULT_VOICE_OPTIONS;
  const activeVoiceLabel =
    voiceOptions.find((v) => v.id === voicePreset)?.label ??
    (voicePreset === "male" ? "Cowok" : "Cewek");

  const scriptKey = `${folder}:${slug}`;
  const isCustomized = customScript !== null && customScript.key === scriptKey;
  const ttsScript = isCustomized ? customScript.text : sourceText;
  const effectiveText = ttsScript.trim() || sourceText.trim();

  useEffect(() => {
    if (cachedStatus) return;
    let active = true;
    fetch("/api/admin/audio")
      .then((res) => (res.ok ? (res.json() as Promise<AudioStatus>) : null))
      .then((data) => {
        if (active && data) {
          cachedStatus = data;
          setStatus(data);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  function togglePlay() {
    if (!value.trim()) return;
    if (playing && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setPlaying(false);
      return;
    }
    const audio = new Audio(value.trim());
    audioRef.current = audio;
    audio.onplay = () => setPlaying(true);
    audio.onended = () => setPlaying(false);
    audio.onerror = () => {
      setPlaying(false);
      showToast("Gagal memutar URL audio tersebut.", "error");
    };
    void audio.play().catch(() => setPlaying(false));
  }

  function updateScript(nextText: string) {
    setCustomScript({ key: scriptKey, text: nextText });
  }

  function insertTag(tag: string) {
    const el = scriptRef.current;
    const current = ttsScript;
    if (!el) {
      updateScript(current ? `${current} ${tag}` : tag);
      return;
    }
    const start = el.selectionStart ?? current.length;
    const end = el.selectionEnd ?? current.length;
    const prefix = current.slice(0, start);
    const suffix = current.slice(end);
    const padBefore = prefix && !/\s$/.test(prefix) ? " " : "";
    const padAfter = suffix && !/^\s/.test(suffix) ? " " : "";
    const next = `${prefix}${padBefore}${tag}${padAfter}${suffix}`;
    updateScript(next);

    const nextCaret = start + padBefore.length + tag.length + padAfter.length;
    window.requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(nextCaret, nextCaret);
    });
  }

  async function handleCopyAiPrompt() {
    const prompt = buildAiTagPrompt(sourceText, contextTitle);
    try {
      await navigator.clipboard.writeText(prompt);
      showToast("Prompt AI disalin! Tempel ke AI pilihanmu lalu paste hasilnya ke Naskah v3.", "success");
    } catch {
      showToast("Gagal menyalin ke clipboard.", "error");
    }
  }

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy("upload");
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", folder);
      fd.append("slug", slug);
      const res = await fetch("/api/admin/audio", { method: "POST", body: fd });
      const data = (await res.json()) as { audioUrl?: string; error?: string };
      if (res.ok && data.audioUrl) {
        onChange(data.audioUrl);
        showToast("Audio diunggah ke Supabase Storage.", "success");
      } else {
        showToast(data.error || "Gagal mengunggah audio.", "error");
      }
    } finally {
      setBusy(null);
    }
  }

  async function handleElevenLabsGenerate() {
    if (!effectiveText) {
      showToast("Isi teks Jepang dulu sebelum generate audio.", "error");
      return;
    }
    if (
      !window.confirm(
        `Generate suara ElevenLabs v3 (${activeVoiceLabel}, ${effectiveText.length} karakter, speed ${speed}x)? URL audio saat ini akan diganti dengan hasil baru.`
      )
    ) {
      return;
    }
    setBusy("elevenlabs");
    try {
      const res = await fetch("/api/admin/audio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "elevenlabs",
          text: effectiveText,
          folder,
          slug,
          voicePreset,
          modelId: "eleven_v3",
          voiceSettings: {
            stability: 0.5,
            similarityBoost: 0.75,
            speed,
          },
        }),
      });
      const data = (await res.json()) as {
        audioUrl?: string;
        charactersUsed?: number;
        error?: string;
      };
      if (res.ok && data.audioUrl) {
        onChange(data.audioUrl);
        showToast(
          `Audio ElevenLabs v3 (${activeVoiceLabel}, ${data.charactersUsed ?? effectiveText.length} kar.) dibuat & disimpan ke Supabase.`,
          "success"
        );
      } else {
        showToast(data.error || "Gagal generate suara ElevenLabs.", "error");
      }
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="space-y-2">
      <label className="block text-xs font-bold uppercase text-text-muted">{label}</label>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="url"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://.../storage/v1/object/public/audio/..."
          className="flex-1 min-w-0 px-3 py-2 rounded-xl border border-border-color bg-surface text-xs text-text-main focus:outline-none focus:border-[#800020]"
        />
        <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
          {value.trim() && (
            <button
              type="button"
              onClick={togglePlay}
              className="px-2.5 py-2 rounded-xl border border-border-color bg-surface text-xs font-semibold text-text-main hover:border-[#800020] flex items-center gap-1 cursor-pointer"
              title="Preview audio"
            >
              {playing ? <Square size={13} /> : <Play size={13} />}
              <span>{playing ? "Stop" : "Putar"}</span>
            </button>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept=".mp3,.wav,.m4a,.ogg,.webm,audio/*"
            onChange={handleFileSelect}
            className="hidden"
          />
          <button
            type="button"
            disabled={busy !== null}
            onClick={() => fileInputRef.current?.click()}
            title={
              status.supabaseConfigured
                ? "Upload MP3/WAV/M4A ke Supabase Storage"
                : "Konfigurasi SUPABASE_URL & SUPABASE_SERVICE_ROLE_KEY di .env untuk upload"
            }
            className="px-2.5 py-2 rounded-xl border border-border-color bg-surface text-xs font-semibold text-text-main hover:border-[#800020] disabled:opacity-50 flex items-center gap-1 cursor-pointer"
          >
            {busy === "upload" ? <Loader2 size={13} className="animate-spin" /> : <Upload size={13} />}
            <span>Upload</span>
          </button>
          <div
            role="group"
            aria-label="Pilih suara ElevenLabs"
            className="inline-flex items-center bg-surface border border-border-color rounded-xl p-0.5"
          >
            {voiceOptions.map((opt) => {
              const active = voicePreset === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={busy !== null}
                  onClick={() => setVoicePreset(opt.id)}
                  aria-pressed={active}
                  title={`Pilih suara ${opt.label}`}
                  className={`px-2 py-1.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer disabled:opacity-50 ${
                    active ? "bg-[#800020] text-white" : "text-text-muted hover:text-text-main"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            disabled={busy !== null || !status.elevenLabsConfigured || !status.supabaseConfigured}
            onClick={handleElevenLabsGenerate}
            title={
              !status.elevenLabsConfigured
                ? "Tambahkan ELEVENLABS_API_KEY di .env untuk mengaktifkan"
                : !status.supabaseConfigured
                  ? "Tambahkan SUPABASE_URL & SUPABASE_SERVICE_ROLE_KEY di .env untuk menyimpan hasil"
                  : `Generate via ElevenLabs v3 (${activeVoiceLabel}, ${effectiveText.length} karakter, speed ${speed}x)`
            }
            className="px-2.5 py-2 rounded-xl bg-[#800020] text-white text-xs font-semibold hover:bg-[#660019] disabled:opacity-45 flex items-center gap-1 cursor-pointer"
          >
            {busy === "elevenlabs" ? <Loader2 size={13} className="animate-spin" /> : <Sparkles size={13} />}
            <span>ElevenLabs{effectiveText ? ` (${effectiveText.length})` : ""}</span>
          </button>
        </div>
      </div>

      {/* Collapsible ElevenLabs v3 Emotion Script & Prompt Helper */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <button
          type="button"
          onClick={() => setShowV3Panel((v) => !v)}
          aria-expanded={showV3Panel}
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#800020] hover:underline cursor-pointer"
        >
          {showV3Panel ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          <span>Atur Emosi & Naskah ElevenLabs v3</span>
          {isCustomized && ttsScript !== sourceText && (
            <span className="px-1.5 py-0.5 rounded bg-[#800020]/10 text-[#800020] text-[10px] font-bold">
              Kustom
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={handleCopyAiPrompt}
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-text-muted hover:text-[#800020] cursor-pointer"
          title="Salin prompt siap pakai untuk AI eksternal agar menghasilkan naskah bertag emosi ElevenLabs v3"
        >
          <Copy size={12} />
          <span>Copy Prompt AI</span>
        </button>
      </div>

      {showV3Panel && (
        <div className="p-3 rounded-2xl border border-border-color bg-card-muted/25 space-y-2.5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <p className="text-[11px] text-text-muted">
              Khusus dikirim ke ElevenLabs v3 — tidak mengubah teks bacaan/soal asli.
            </p>
            {isCustomized && ttsScript !== sourceText && (
              <button
                type="button"
                onClick={() => setCustomScript(null)}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-text-muted hover:text-[#800020] cursor-pointer"
              >
                <RotateCcw size={11} />
                <span>Reset ke Teks Asli</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] font-semibold text-text-muted mr-0.5">Sisip tag:</span>
            {V3_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => insertTag(tag)}
                className="px-2 py-0.5 rounded-lg border border-border-color bg-surface hover:border-[#800020] text-[11px] font-mono text-text-main cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>

          <textarea
            ref={scriptRef}
            rows={4}
            value={ttsScript}
            onChange={(e) => updateScript(e.target.value)}
            placeholder="Tempel atau edit naskah Jepang dengan tag emosi [warmly], [pause], [gentle]..."
            className="w-full px-3 py-2 rounded-xl border border-border-color bg-surface font-jp text-xs text-text-main focus:outline-none focus:border-[#800020]"
          />

          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[11px] font-semibold text-text-muted">Kecepatan:</span>
              <div
                role="group"
                aria-label="Kecepatan suara ElevenLabs"
                className="inline-flex items-center gap-1 bg-surface border border-border-color rounded-xl p-0.5"
              >
                {SPEED_PRESETS.map((preset) => {
                  const active = speed === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setSpeed(preset)}
                      aria-pressed={active}
                      className={`px-2 py-0.5 rounded-lg text-[11px] font-bold cursor-pointer ${
                        active ? "bg-[#800020] text-white" : "text-text-muted hover:text-text-main"
                      }`}
                    >
                      {preset.toFixed(2).replace(/0$/, "")}x
                    </button>
                  );
                })}
              </div>
            </div>

            <span className="text-[11px] text-text-subtle">
              Model: <strong>eleven_v3</strong> · {activeVoiceLabel} · {effectiveText.length} kar.
            </span>
          </div>
        </div>
      )}

      {(!status.supabaseConfigured || !status.elevenLabsConfigured) && (
        <p className="text-[11px] text-text-subtle">
          {!status.supabaseConfigured && "Supabase Storage belum diset (.env) · "}
          {!status.elevenLabsConfigured && "ElevenLabs API belum diset (.env) · "}
          URL audio manual tetap bisa diisi kapan saja.
        </p>
      )}
    </div>
  );
}
