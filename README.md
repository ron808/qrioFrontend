# qrioFrontend

Next.js frontend for Qrio, the AI quiz game: solo "Lone Wolf" play, real-time multiplayer rooms, accounts and local stats.

The backend lives in [qrioBackend](../qrioBackend), next to this folder. To run both, go there and run:

```bash
npm run dev:all
```

Then open http://localhost:3000.

To run only the frontend against a backend that's already running:

```bash
npm install
npm run dev
```

During development the frontend calls the backend on the same host it was loaded from, at port 8081 (`NEXT_PUBLIC_API_PORT` changes the port). So `localhost:3000` talks to `localhost:8081`, and a phone opening `192.168.x.x:3000` talks to `192.168.x.x:8081`. Production builds use `NEXT_PUBLIC_API_URL`, or the Render backend if it isn't set ([lib/api.ts](lib/api.ts)).

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on 0.0.0.0:3000 |
| `npm run build` / `npm start` | Production build / serve it |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |

## Feature switches

New features ship switched off on the live site, so each can be checked and turned on (or back off) without new code ([lib/flags.ts](lib/flags.ts)). To turn one on, set its variable to `on` in Vercel (Project → Settings → Environment Variables) and redeploy. Locally they're all on.

| Variable | What it turns on |
| --- | --- |
| `NEXT_PUBLIC_FLAG_DAILY` | **Qrio Daily** at `/daily`: one hand-written paper a day, the same for everyone, with a day streak and a "Qrio Daily #N" share caption. The papers are in [lib/daily.ts](lib/daily.ts); read them before switching this on, and add new ones to the end of the list (they repeat when they run out). |
| `NEXT_PUBLIC_FLAG_OBJECT` | **"Object!"** under a missed answer: flags the question to the server (which logs it and stores it in its `flags` table). In solo the question stops counting; in rooms it's on the results screen and scores never change. |

## Design system

The look is "a quiz on paper that marks itself". Keep new screens inside it:

- **Colour.** Paper, ink and one highlighter yellow (`--hl`, with dark text on it), all defined as tokens in [app/globals.css](app/globals.css). Dark mode (`.dark`) is true black paper with white ink; shadows there are dark grey, since nothing is darker than black. Yellow means the main action or what you picked. Green and red only ever mean right and wrong. Use the token utilities (`bg-card`, `text-ink-muted`, `bg-hl`, `text-good` …), not raw hex or Tailwind palette colours.
- **Type.** `font-heading` (heavy Nunito) for headings and all numbers, `font-hand` (Caveat) for short handwritten notes, `font-marker` (Permanent Marker) only for the logo and one-word verdicts. Never set digits in the marker font: its "1" reads as a slash.
- **Logo.** The sticker Q: a bold Q on a tilted highlighter sticker with a hard shadow, next to the marker wordmark. Its shape lives once in [lib/logo.ts](lib/logo.ts) and draws the `<Logo>`, the share picture, the page-transition cover, the iPhone icon and the link preview. [app/icon.svg](app/icon.svg) (the browser tab icon) is a written-out copy, so change both together.
- **Surfaces.** `sketch-card` and `sketch-inset` give the 2px ink outline and hard offset shadow. Buttons are `sketch-btn-accent` (the one main action), `sketch-btn-dark` or `sketch-btn-light`. They live in the `components` layer, so Tailwind utilities on the same element win.
- **Marks.** [Marks.tsx](app/components/Marks.tsx) has the marker loop, highlighter, underline and arrow. [GameUI.tsx](app/components/GameUI.tsx) adds the rubber `Stamp`. They mark something (an answer, a score, the one word that matters); they aren't decoration.
- **Shared pieces.** Game screens use [GameUI.tsx](app/components/GameUI.tsx) (option rows, timer, progress, question sheet, verdict bar). Set-up forms use [QuizSettings.tsx](app/components/QuizSettings.tsx), and dialogs use [Modal.tsx](app/components/Modal.tsx).
- **Motion.** One easing curve (`EASE` in [lib/motion.ts](lib/motion.ts), `--ease` in CSS), short durations. Hover effects are for mouse pointers only, and touch gets the press state.
- **The dotted paper.** [DotField.tsx](app/components/DotField.tsx) draws the background dots on a canvas. They drift; scrolling glitches them like a dropped signal (hard shake, torn bands, a red/cyan split), scaled to scroll speed; they calm down while the page changes under the bubble cover ([PageTransition.tsx](app/components/PageTransition.tsx)); and tapping the bare paper sends a ripple. Call `pulseDots()` / `pulseFrom(el)` from [lib/pulse.ts](lib/pulse.ts) for a ripple (green for right; red with the glitch shake for wrong). With reduced motion the plain CSS dots stay.
- **Personality.** Every question carries commentary from the backend (`explanation`, `fact`, `quip_right`, `quip_wrong`, `option_notes`), shown in the verdict bar and under the struck-out option. All other copy with a voice (headlines, stamps, titles, teacher's comments, loading lines) lives in [lib/fun.ts](lib/fun.ts). Tease the question, never the player.
- **Sound.** [lib/sound.ts](lib/sound.ts) synthesizes the effects (no audio files) and owns the mute switch (`SoundToggle`). Keep sounds short and quiet. The audio engine sleeps two seconds after the last sound and whenever the tab is hidden.
- **Battery.** No always-running loops: the dots redraw 15 times a second when only the drift moves, the page-change cover only runs while it's showing, and nothing polls. Check idle CPU in Chrome's Performance panel before and after any visual change.
- **Accessibility.** Answer buttons say their letter, text and verdict to screen readers; [GameUI.tsx](app/components/GameUI.tsx)'s `Announcer` reads out each verdict; dialogs ([Modal.tsx](app/components/Modal.tsx)) take focus, keep it, and give it back; 1–4 / A–D / S work in solo and in rooms.
- **Layout.** Check every screen at 320px wide. Responsive grids need a `grid-cols-1` base, or a wide input can push the page sideways.
