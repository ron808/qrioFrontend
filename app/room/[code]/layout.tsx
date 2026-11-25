import type { Metadata } from "next";

/** Room codes only use these characters (see the backend's room manager). */
export const roomCodeOf = (raw: string) => raw.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);

/** What a pasted room link says in a chat app: an invitation with the code. */
export async function generateMetadata({ params }: { params: Promise<{ code: string }> }): Promise<Metadata> {
  const code = roomCodeOf((await params).code);
  const title = `Join room ${code} on Qrio`;
  const description = "Pick a name and jump in: a live quiz with friends, freshly written on any topic.";
  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default function RoomLayout({ children }: { children: React.ReactNode }) {
  return children;
}
