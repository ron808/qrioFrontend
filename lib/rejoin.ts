/**
 * The pass a room hands each player, kept so a dropped phone gets its seat,
 * score and (for the host) the host role back. Keyed by name too, so two tabs
 * playing as different people don't clobber each other.
 */
const key = (room: string, name: string) => `qrio_rejoin_${room}_${name.toLowerCase()}`;

export function readRejoinToken(room: string, name: string): string | null {
  try { return localStorage.getItem(key(room, name)); } catch { return null; }
}

export function saveRejoinToken(room: string, name: string, token: string) {
  try { localStorage.setItem(key(room, name), token); } catch { /* storage unavailable */ }
}

export function clearRejoinToken(room: string, name: string) {
  try { localStorage.removeItem(key(room, name)); } catch { /* storage unavailable */ }
}
