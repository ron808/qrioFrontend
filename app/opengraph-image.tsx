import { ImageResponse } from "next/og";
import { markSvg } from "@/lib/logo";
import { dottedPaper, ogFonts } from "@/lib/og";

/**
 * The picture a shared link shows (WhatsApp, iMessage, Slack, X): the logo
 * on dotted paper with the tagline. It's drawn once, at build time.
 */

export const alt = "Qrio: quiz yourself on anything";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TAGLINE = "quiz yourself on anything";
export default async function OpenGraphImage() {
  const fonts = await ogFonts([
    { name: "Permanent Marker", family: "Permanent+Marker", text: "Qrio" },
    { name: "Caveat", family: "Caveat:wght@700", text: TAGLINE, weight: 700 },
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#f1eee6",
          color: "#1b1a17",
        }}
      >
        <img src={dottedPaper(1200, 630)} width={1200} height={630} alt="" style={{ position: "absolute", top: 0, left: 0 }} />
        <div style={{ display: "flex", alignItems: "center", gap: 44 }}>
          <img src={`data:image/svg+xml;base64,${btoa(markSvg())}`} width={250} height={250} alt="" />
          <div style={{ display: "flex", fontFamily: "Permanent Marker", fontSize: 210, lineHeight: 1 }}>Qrio</div>
        </div>
        <div style={{ display: "flex", marginTop: 34, fontFamily: "Caveat", fontWeight: 700, fontSize: 76, color: "#4a4740" }}>
          {TAGLINE}
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
