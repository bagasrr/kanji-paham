"use client";

import { useEffect } from "react";
import { claimGuestAttempts } from "@/lib/quiz-history";

/** Mounted once in the root layout: re-owns guest quiz attempts after the user logs in. */
export function GuestAttemptClaim() {
  useEffect(() => {
    void claimGuestAttempts();
  }, []);
  return null;
}
