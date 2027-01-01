import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
export const alt =
  "Albert Zhang — Software Engineer. Backend, full-stack, and applied AI.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function Image() {
  const font = await readFile(
    join(
      process.cwd(),
      "node_modules/next/dist/compiled/@vercel/og/noto-sans-v27-latin-regular.ttf",
    ),
  );
  return new ImageResponse(
    <div
      style={{
        background: "#ffffff",
        color: "#202124",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "70px 80px",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", fontSize: 26, letterSpacing: 3 }}>
        ALBERT ZHANG / SOFTWARE ENGINEER
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 92,
          lineHeight: 1.05,
          flexDirection: "column",
        }}
      >
        <span>Albert Zhang</span>
        <span style={{ color: "#1967d2" }}>Software engineer.</span>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 25,
          justifyContent: "space-between",
        }}
      >
        <span>Backend · Full-stack · Applied AI</span>
        <span>albertzhang.dev</span>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        {
          name: "Noto Sans",
          data: new Uint8Array(font).buffer,
          style: "normal",
          weight: 400,
        },
      ],
    },
  );
}
