"use client";

import { useEffect, useState } from "react";

/** True once `waiting` has stayed true for `afterMs`: time to explain a long wait. */
export function useTakingAWhile(waiting: boolean, afterMs = 7000): boolean {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    if (!waiting) return;
    const id = window.setTimeout(() => setSlow(true), afterMs);
    return () => {
      window.clearTimeout(id);
      setSlow(false);
    };
  }, [waiting, afterMs]);
  return slow;
}
