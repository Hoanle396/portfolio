import { ImageResponse } from "next/og";
import { profile, site } from "@/data/profile";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const CURSORS = [
  { name: "Linh", color: "#f472b6", x: 860, y: 150 },
  { name: "Khoa", color: "#22d3ee", x: 980, y: 400 },
  { name: "Chi", color: "#a78bfa", x: 690, y: 250 },
];

function Pointer({ color }: { color: string }) {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24">
      <path d="M3.5 2 L20 11 L12.4 12.8 L8.8 20 Z" fill={color} stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "#ededef",
          background: "radial-gradient(50% 60% at 20% 0%, rgba(155,140,255,0.28), transparent 70%), radial-gradient(40% 50% at 85% 10%, rgba(56,189,248,0.18), transparent 70%), #08080a",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30 }}>
          <svg width="56" height="56" viewBox="0 0 32 32">
            <rect x="0.5" y="0.5" width="31" height="31" rx="9" fill="#141418" stroke="#2a2a30" />
            <path d="M10 8.5v15M10 16h9M19 8.5v8.5" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" fill="none" />
            <path d="M19.2 19.2 27 23.4l-3.7.9-1.8 3.5Z" fill="#9b8cff" stroke="#fff" strokeWidth="1.1" strokeLinejoin="round" />
          </svg>
          {new URL(site.url).host}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>{profile.displayName}</div>
          <div style={{ marginTop: 20, fontSize: 40, color: "#8a8a94" }}>
            {`${profile.role} · ${profile.companyRole} at ${profile.company}`}
          </div>
        </div>

        {CURSORS.map((c) => (
          <div key={c.name} style={{ position: "absolute", left: c.x, top: c.y, display: "flex", flexDirection: "column" }}>
            <Pointer color={c.color} />
            <div style={{ marginLeft: 22, marginTop: -6, padding: "4px 12px", borderRadius: 8, background: c.color, color: "#08080a", fontSize: 20, fontWeight: 700 }}>
              {c.name}
            </div>
          </div>
        ))}
      </div>
    ),
    size,
  );
}
