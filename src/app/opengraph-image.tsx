import { ImageResponse } from "next/og";

import { company } from "@/lib/data/company";

export const alt = `${company.legalName}, free healthcare recruitment across the UK, Ireland and New Zealand`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Default social share card, generated at build time.
 *
 * Uses only system-safe font stacks and plain CSS so the image renders in the
 * edge runtime without shipping a font file.
 */
export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #0a1628 0%, #162c4d 55%, #0f2140 100%)",
          padding: "72px 80px",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* brand row */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: 18,
              background: "#c9a227",
              color: "#0a1628",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 38,
              fontWeight: 700,
            }}
          >
            B
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ color: "#ffffff", fontSize: 30, fontWeight: 600 }}>
              Britwington
            </div>
            <div
              style={{
                color: "#7d9bc4",
                fontSize: 15,
                letterSpacing: 4,
                textTransform: "uppercase",
                fontFamily: "Helvetica, Arial, sans-serif",
              }}
            >
              Consultancy UK
            </div>
          </div>
        </div>

        {/* headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              color: "#e8c766",
              fontSize: 20,
              letterSpacing: 5,
              textTransform: "uppercase",
              fontFamily: "Helvetica, Arial, sans-serif",
            }}
          >
            United Kingdom · Ireland · New Zealand
          </div>

          <div
            style={{
              color: "#ffffff",
              fontSize: 62,
              lineHeight: 1.12,
              maxWidth: 900,
              letterSpacing: -1.5,
            }}
          >
            Free healthcare recruitment in the UK, Ireland and New Zealand
          </div>
        </div>

        {/* footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: 28,
            fontFamily: "Helvetica, Arial, sans-serif",
          }}
        >
          <div style={{ color: "#adc1dd", fontSize: 22 }}>
            NHS Employers Ethical Recruiters List · No candidate fees
          </div>
          <div style={{ color: "#7d9bc4", fontSize: 20 }}>britwington.com</div>
        </div>
      </div>
    ),
    size
  );
}
