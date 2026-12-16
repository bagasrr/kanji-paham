/**
 * Server-only helpers for uploading audio to Supabase Storage and optionally
 * synthesizing single-item TTS via ElevenLabs on explicit admin action.
 */

import { ElevenLabsClient, type ElevenLabs } from '@elevenlabs/elevenlabs-js'

export type VoicePreset = 'female' | 'male'

export interface VoicePresetOption {
  id: VoicePreset
  label: string
}

export const ELEVENLABS_VOICE_OPTIONS: readonly VoicePresetOption[] = [
  { id: 'female', label: 'Cewek' },
  { id: 'male', label: 'Cowok' },
]

const DEFAULT_ELEVENLABS_FEMALE_VOICE_ID = 'iTqcz0mjbxzCZAfsqojU'
const DEFAULT_ELEVENLABS_MALE_VOICE_ID = 'XcNp8LNJEAywITl2JzUT'
const DEFAULT_ELEVENLABS_MODEL_ID = 'eleven_v3'

const DEFAULT_VOICE_SETTINGS: ElevenLabs.VoiceSettings = {
  stability: 0.5,
  similarityBoost: 0.75,
  speed: 0.85,
}

export interface AudioIntegrationStatus {
  supabaseConfigured: boolean
  elevenLabsConfigured: boolean
  bucket: string
  defaultModel: string
  voices: readonly VoicePresetOption[]
}

export function getSupabaseStorageConfig() {
  const url = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '').replace(/\/+$/, '')
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || ''
  const bucket = (process.env.SUPABASE_AUDIO_BUCKET || 'audio').trim() || 'audio'
  return { url, serviceKey, bucket }
}

function getSupabaseConfig() {
  return getSupabaseStorageConfig()
}

function getElevenLabsConfig() {
  const apiKey = process.env.ELEVENLABS_API_KEY || ''
  const femaleVoiceId = (
    process.env.ELEVENLABS_VOICE_ID_FEMALE ||
    process.env.ELEVENLABS_VOICE_ID ||
    DEFAULT_ELEVENLABS_FEMALE_VOICE_ID
  ).trim()
  const maleVoiceId = (
    process.env.ELEVENLABS_VOICE_ID_MALE || DEFAULT_ELEVENLABS_MALE_VOICE_ID
  ).trim()
  const modelId = (process.env.ELEVENLABS_MODEL_ID || DEFAULT_ELEVENLABS_MODEL_ID).trim()
  return { apiKey, femaleVoiceId, maleVoiceId, modelId }
}

/** Resolve the server-side ElevenLabs voice ID for the chosen preset or explicit ID. */
export function resolveElevenLabsVoiceId(
  voicePreset?: VoicePreset,
  explicitVoiceId?: string
): string {
  if (explicitVoiceId?.trim()) return explicitVoiceId.trim()
  const { femaleVoiceId, maleVoiceId } = getElevenLabsConfig()
  return voicePreset === 'male' ? maleVoiceId : femaleVoiceId
}

/** Return non-secret configuration readiness booleans for the Admin UI. */
export function getAudioIntegrationStatus(): AudioIntegrationStatus {
  const sb = getSupabaseConfig()
  const el = getElevenLabsConfig()
  return {
    supabaseConfigured: Boolean(sb.url && sb.serviceKey),
    elevenLabsConfigured: Boolean(el.apiKey),
    bucket: sb.bucket,
    defaultModel: el.modelId,
    voices: ELEVENLABS_VOICE_OPTIONS,
  }
}

/** Build an ASCII-safe storage object path using UTF-16 codepoints for Japanese glyphs. */
export function buildSafeAudioPath(folder: string, slug: string, ext: string): string {
  const cleanFolder = folder.replace(/[^a-zA-Z0-9_-]/g, '') || 'misc'
  const hexSlug = Array.from(slug.trim() || 'clip')
    .slice(0, 24)
    .map((ch) => (/^[a-zA-Z0-9_-]$/.test(ch) ? ch : ch.codePointAt(0)?.toString(16) || 'x'))
    .join('')
  const cleanExt = ext.replace(/[^a-zA-Z0-9]/g, '').toLowerCase() || 'mp3'
  return `${cleanFolder}/${hexSlug}-${Date.now()}.${cleanExt}`
}

/** Upload an audio buffer to Supabase Storage via REST and return its public URL. */
export async function uploadAudioToSupabase(
  data: ArrayBuffer | Uint8Array,
  storagePath: string,
  contentType: string
): Promise<string> {
  const { url, serviceKey, bucket } = getSupabaseConfig()
  if (!url || !serviceKey) {
    throw new Error(
      'Supabase Storage belum dikonfigurasi. Tambahkan SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY di .env.'
    )
  }

  const normalizedPath = storagePath.replace(/^\/+/, '')
  const endpoint = `${url}/storage/v1/object/${encodeURIComponent(bucket)}/${normalizedPath}`

  const headers: Record<string, string> = {
    apikey: serviceKey,
    'Content-Type': contentType,
    'x-upsert': 'true',
  }
  if (!serviceKey.startsWith('sb_secret_')) {
    headers.Authorization = `Bearer ${serviceKey}`
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers,
    body: data instanceof Uint8Array ? Buffer.from(data) : Buffer.from(data),
  })

  if (!res.ok) {
    const detail = await res.text().catch(() => res.statusText)
    throw new Error(`Gagal upload ke Supabase Storage (${res.status}): ${detail.slice(0, 200)}`)
  }

  return `${url}/storage/v1/object/public/${encodeURIComponent(bucket)}/${normalizedPath}`
}

/** Generate Japanese speech MP3 via @elevenlabs/elevenlabs-js (only called manually by Admin). */
export async function generateElevenLabsAudio(
  text: string,
  options?: {
    voicePreset?: VoicePreset
    voiceId?: string
    modelId?: string
    voiceSettings?: ElevenLabs.VoiceSettings
  }
): Promise<{ buffer: ArrayBuffer; contentType: string }> {
  const { apiKey, modelId: defaultModel } = getElevenLabsConfig()
  if (!apiKey) {
    throw new Error('ELEVENLABS_API_KEY belum diset di .env.local.')
  }

  const trimmed = text.trim()
  if (!trimmed) {
    throw new Error('Teks untuk suara tidak boleh kosong.')
  }

  const voiceId = resolveElevenLabsVoiceId(options?.voicePreset, options?.voiceId)
  const modelId = (options?.modelId || defaultModel).trim()
  const voiceSettings: ElevenLabs.VoiceSettings = {
    ...DEFAULT_VOICE_SETTINGS,
    ...options?.voiceSettings,
  }

  const client = new ElevenLabsClient()
  const audioStream = await client.textToSpeech.convert(voiceId, {
    text: trimmed,
    modelId,
    voiceSettings,
  })

  return {
    buffer: await new Response(audioStream).arrayBuffer(),
    contentType: 'audio/mpeg',
  }
}
