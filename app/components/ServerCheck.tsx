"use client";

import { useEffect } from "react";
import { useRouter } from "@/lib/navigation";
import { api, getServerInfo } from "@/lib/api";
import { getAuthToken, isLoggedIn, saveAuth } from "@/lib/auth";

const CHECKED_KEY = "qrio_session_checked";

/**
 * Once per tab, on whatever page someone lands: wake the free server early
 * (it sleeps when nobody's around and takes about 30 s to start), and check
 * a saved login still works. If the server has forgotten it, sign out with a
 * note saying why, instead of looking signed in until something fails.
 */
export default function ServerCheck() {
  const router = useRouter();

  useEffect(() => {
    void getServerInfo();
    const token = getAuthToken();
    if (!token) return;
    try { if (sessionStorage.getItem(CHECKED_KEY)) return; } catch { /* storage unavailable */ }

    api.me()
      .then(({ user }) => {
        try { sessionStorage.setItem(CHECKED_KEY, "1"); } catch { /* storage unavailable */ }
        // Keep the saved name and email current, unless someone signed in meanwhile.
        if (getAuthToken() === token) saveAuth(token, user);
      })
      .catch(() => {
        // Still signed in means a network hiccup, not a dead login: check next visit.
        if (isLoggedIn()) return;
        const path = window.location.pathname;
        if (path !== "/login" && path !== "/forgot-password") router.replace("/login?reason=signed_out");
      });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return null;
}
