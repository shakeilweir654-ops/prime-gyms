import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/content/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const emblemData = await readFile(
    join(process.cwd(), "public/brand/emblem-silver.png")
  );
  const emblemSrc = `data:image/png;base64,${emblemData.toString("base64")}`;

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
          background: "#0a0a0b",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 35%, rgba(201,204,209,0.14), transparent 60%)",
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={emblemSrc} width={200} height={177} alt="" style={{ marginBottom: 36 }} />
        <div
          style={{
            display: "flex",
            fontSize: 66,
            fontWeight: 700,
            letterSpacing: 8,
            color: "#f2f3f5",
          }}
        >
          PRIME FITNESS
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 20,
            fontSize: 26,
            letterSpacing: 6,
            color: "#8a8f98",
            textTransform: "uppercase",
          }}
        >
          {site.brand.tagline}
        </div>
      </div>
    ),
    { ...size }
  );
}
