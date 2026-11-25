import { clearAuth, getUser } from "./auth";
import { parkStats } from "./stats";

const NOTE_KEY = "qrio_signed_out";

/**
 * The server stopped accepting this login: it expired, or the free server
 * restarted and forgot its accounts. Sign out on this device too, and set the
 * player's stats aside under their email so they come back if they sign in or
 * register again with it.
 */
export function endSession() {
  const user = getUser();
  if (user) parkStats(user.id, user.email);
  clearAuth();
  try { sessionStorage.setItem(NOTE_KEY, "1"); } catch { /* storage unavailable */ }
}

/** True once after endSession, so the sign-in page can say what happened. */
export function takeSignedOutNote(): boolean {
  try {
    const had = sessionStorage.getItem(NOTE_KEY) !== null;
    sessionStorage.removeItem(NOTE_KEY);
    return had;
  } catch {
    return false;
  }
}
