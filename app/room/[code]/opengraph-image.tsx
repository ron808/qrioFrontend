import { ImageResponse } from "next/og";
import { markSvg } from "@/lib/logo";
import { dottedPaper, ogFonts } from "@/lib/og";
import { roomCodeOf } from "./layout";

/**
 * The picture a pasted room link shows: the code on Qrio's paper, the way the
 * lobby shows it. Nothing about the room is looked up, so a sleeping server
 * never slows a preview down and no player's name is shown.
 */

export const alt = "An invitation to a Qrio quiz room";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Every character a room code can use, so one font file covers every code.
const CODE_CHARACTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const INVITE = "join my quiz room";

export default async function RoomImage({ params }: { params: Promise<{ code: string }> }) {
  const code = roomCodeOf((await params).code);
  const fonts = await ogFonts([
    { name: "Permanent Marker", family: "Permanent+Marker", text: "Qrio" },
    { name: "Caveat", family: "Caveat:wght@700", text: INVITE, weight: 700 },
    { name: "Nunito", family: "Nunito:wght@900", text: CODE_CHARACTERS, weight: 900 },
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#f1eee6", color: "#1b1a17" }}>
        <img src={dottedPaper(1200, 630)} width={1200} height={630} alt="" style={{ position: "absolute", top: 0, left: 0 }} />
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <img src={`data:image/svg+xml;base64,${btoa(markSvg())}`} width={110} height={110} alt="" />
          <div style={{ display: "flex", fontFamily: "Permanent Marker", fontSize: 96, lineHeight: 1 }}>Qrio</div>
        </div>
        <div style={{ display: "flex", marginTop: 26, fontFamily: "Caveat", fontWeight: 700, fontSize: 64, color: "#4a4740" }}>{INVITE}</div>
        <div style={{ display: "flex", gap: 16, marginTop: 30 }}>
          {code.split("").map((ch, i) => (
            <div
              key={i}
              style={{
                width: 112, height: 132, display: "flex", alignItems: "center", justifyContent: "center",
                borderRadius: 22, border: "5px solid #1b1a17", background: "#fffdf8", boxShadow: "8px 8px 0 #1b1a17",
                fontFamily: "Nunito", fontWeight: 900, fontSize: 84,
              }}
            >
              {ch}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
