/**
 * Client-safe helpers for recording quiz history (see `QuizAttempt` / `QuizAnswer` in prisma/schema.prisma).
 * Anonymous users are tracked by a random `guestId` kept in localStorage; it is claimed by the user
 * account (attempts re-owned) as soon as they log in.
 */

export const GUEST_ID_STORAGE_KEY = "kanjipaham-guest-id";

export type QuizSource = "KANJI_SUBLEVEL" | "JLPT_SIM" | "VOCAB_EXAM" | "DOKKAI" | "KANA_EXAM";

export interface QuizAnswerRecord {
  itemKey: string;
  category?: string;
  prompt: string;
  selectedText?: string;
  correctText: string;
  selectedIndex?: number;
  correctIndex: number;
  isCorrect: boolean;
  timeMs?: number;
  /** Optional explanation shown in the recap only (not persisted). */
  explanation?: string;
}

export interface QuizAttemptPayload {
  source: QuizSource;
  mode?: string;
  level?: number;
  subLevel?: number;
  refId?: string;
  startedAtMs?: number;
  durationMs?: number;
  answers: QuizAnswerRecord[];
}

function getOrCreateGuestId(): string | null {
  try {
    let id = localStorage.getItem(GUEST_ID_STORAGE_KEY);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(GUEST_ID_STORAGE_KEY, id);
    }
    return id;
  } catch {
    return null;
  }
}

/** Fire-and-forget: never throws and never blocks the quiz UI. */
export function saveQuizAttempt(payload: QuizAttemptPayload): void {
  if (payload.answers.length === 0) return;
  const guestId = getOrCreateGuestId();
  const { startedAtMs, ...restPayload } = payload;
  const durationMs =
    restPayload.durationMs ?? (startedAtMs && startedAtMs > 0 ? Date.now() - startedAtMs : undefined);
  // Explanations are for the recap UI only; do not send them to the server.
  const answers = payload.answers.map((a) => {
    const rest = { ...a };
    delete rest.explanation;
    return rest;
  });
  void fetch("/api/quiz/attempts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...restPayload, durationMs, answers, guestId }),
    keepalive: true,
  }).catch(() => {});
}

/** If this browser has a guest id and the user is logged in, re-own the guest attempts. */
export async function claimGuestAttempts(): Promise<void> {
  let guestId: string | null = null;
  try {
    guestId = localStorage.getItem(GUEST_ID_STORAGE_KEY);
  } catch {
    return;
  }
  if (!guestId) return;
  try {
    const res = await fetch("/api/quiz/attempts/claim", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ guestId }),
    });
    if (!res.ok) return;
    const data = (await res.json()) as { loggedIn?: boolean };
    if (data.loggedIn) localStorage.removeItem(GUEST_ID_STORAGE_KEY);
  } catch {
    // ignore network/storage errors; retried on next page load
  }
}
