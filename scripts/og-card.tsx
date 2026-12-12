import React from "react";

interface Card {
  title: string;
  path: string;
  portrait: string;
  date?: string;
  tags: string[];
}

// Satori renders these at 1200×630. Keep the title legible in a small link preview.
export function SiteTerminalCard({ title, path, date, tags, portrait }: Card) {
  const accent = "#1c54cc";
  const size = title.length < 26 ? 76 : title.length < 60 ? 64 : 48;
  return (
    <div style={{
      width: 1200, height: 630, padding: "58px 72px",
      display: "flex", flexDirection: "column", background: "#fafbfc",
      fontFamily: "JetBrains Mono", color: "#131f32", fontSize: 24,
    }}>
      <div style={{ display: "flex", alignItems: "center", color: accent }}>
        <span style={{ color: "#178054", marginRight: 16 }}>$</span>
        {path === "~/" ? "whoami" : "cat " + path}
        <div style={{ background: accent, height: 27, width: 12, marginLeft: 8 }} />
        <span style={{ marginLeft: "auto", color: "#55657a", fontSize: 21 }}>{date}</span>
      </div>
      <div style={{ display: "flex", flexGrow: 1, flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontSize: size, lineHeight: 1.12, letterSpacing: "-0.045em", fontWeight: 700 }}>
          {title}
        </div>
        {tags.length > 0 && (
          <div style={{ color: accent, marginTop: 26, fontSize: 21 }}>
            {tags.slice(0, 3).map(tag => "#" + tag).join("   ")}
          </div>
        )}
      </div>
      <div style={{ display: "flex", alignItems: "center", paddingTop: 25, borderTop: "2px solid #d7dfe9" }}>
        <img src={portrait} width={72} height={72} style={{ objectFit: "cover", borderRadius: 36 }} />
        <span style={{ marginLeft: 20, fontWeight: 700 }}>Koen van der Borght</span>
        <span style={{ marginLeft: "auto", color: accent }}>koenvdborght.nl</span>
      </div>
    </div>
  );
}
