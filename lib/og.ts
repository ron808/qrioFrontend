/**
 * Shared pieces for generated pictures (link previews).
 *
 * Fonts: Google Fonts serves a single
 * file when asked for exactly the characters needed; each one is fetched once
 * per server instance. If Google can't be reached, the picture still draws in
 * the default font.
 */

const cache = new Map<string, Promise<ArrayBuffer>>();

function load(family: string, text: string): Promise<ArrayBuffer> {
  const key = `${family}|${text}`;
  let font = cache.get(key);
  if (!font) {
    font = (async () => {
      const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}`)).text();
      const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
      if (!url) throw new Error(`No font file for ${family}`);
      return (await fetch(url)).arrayBuffer();
    })();
    font.catch(() => cache.delete(key)); // try again next time
    cache.set(key, font);
  }
  return font;
}

type Weight = 400 | 700 | 900;

export async function ogFonts(wanted: Array<{ name: string; family: string; text: string; weight?: Weight }>) {
  try {
    return await Promise.all(wanted.map(async ({ name, family, text, weight }) => ({
      name,
      data: await load(family, text),
      ...(weight ? { weight } : {}),
    })));
  } catch {
    return [];
  }
}

/** The app's dotted paper as a picture to lay under everything else. */
export function dottedPaper(width: number, height: number): string {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">` +
    `<pattern id="d" width="36" height="36" patternUnits="userSpaceOnUse"><circle cx="20" cy="20" r="2.4" fill="#d6d1c5"/></pattern>` +
    `<rect width="${width}" height="${height}" fill="url(#d)"/></svg>`;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}
