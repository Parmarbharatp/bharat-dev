import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Bharat Parmar, Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const photo = await readFile(join(process.cwd(), "public/images/bharat-parmar.png"), "base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#ffffff", color: "#0c111b", position: "relative" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", paddingLeft: 72, width: 700 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 112, lineHeight: 1, letterSpacing: -4 }}><span>Bharat</span><span>Parmar</span></div>
          <div style={{ fontSize: 38, marginTop: 28, color: "#59616f" }}>Full Stack Developer</div>
        </div>
        <div style={{ display: "flex", position: "absolute", right: 0, bottom: 0, width: 520, height: 630, background: "#c3e0ec" }} />
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={`data:image/png;base64,${photo}`} width={516} height={590} style={{ position: "absolute", right: 2, bottom: 0 }} />
      </div>
    ),
    size,
  );
}
