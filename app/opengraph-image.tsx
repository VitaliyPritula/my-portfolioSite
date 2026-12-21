import { ImageResponse } from "next/og";
import { siteName } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${siteName}: сайти та вебзастосунки`;

// Default share image for links. Generated at build time, no binary file to maintain.
const OpenGraphImage = () =>
  new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: 80,
          background: "linear-gradient(135deg, #fafaf8 0%, #eaeefc 100%)",
          color: "#14151a",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#2447d6", fontWeight: 600 }}>
          {`${siteName} · фронтенд-розробник`}
        </div>
        <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.1, maxWidth: 1000 }}>
          Сайти та вебзастосунки, які працюють на ваш бізнес
        </div>
        <div style={{ fontSize: 30, color: "#62666f" }}>React · Next.js · TypeScript</div>
      </div>
    ),
    { ...size },
  );

export default OpenGraphImage;
