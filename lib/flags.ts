/**
 * Switches for new features, so each can go live (or be turned off) without
 * new code. On the live site a feature stays off until its variable is set to
 * "on" in Vercel (Project → Settings → Environment Variables) and the site is
 * redeployed. Locally they're all on, so you can try them.
 *
 * Next.js copies NEXT_PUBLIC_ variables into the page when it's built, which
 * is why each one is spelled out in full below.
 */
const on = (value: string | undefined) => value === "on" || (value === undefined && process.env.NODE_ENV !== "production");

export const FLAGS = {
  /** "Object!" under a missed answer: flags the question; in solo it stops counting. */
  object: on(process.env.NEXT_PUBLIC_FLAG_OBJECT),
  /** Qrio Daily: one hand-checked paper a day, the same for everyone. */
  daily: on(process.env.NEXT_PUBLIC_FLAG_DAILY),
};
