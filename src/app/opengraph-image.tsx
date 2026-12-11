import { ImageResponse } from "next/og";
import { portfolio } from "@/data/portfolio";

export const alt = portfolio.site.title;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const { profile, site, skillGroups } = portfolio;
  const featuredSkills: string[] = [];
  const primaryGroups = skillGroups.slice(0, 4);
  for (let i = 0; featuredSkills.length < 6 && i < 2; i++) {
    for (const group of primaryGroups) {
      const item = group.items[i];
      if (item && featuredSkills.length < 6) {
        featuredSkills.push(item.replace(/\s*\([^)]*\)$/, ""));
      }
    }
  }
  const displayDomain = site.url.replace(/^https?:\/\//, "");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090B",
          color: "#FAFAFA",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          backgroundImage:
            "radial-gradient(circle at 50% 0%, rgba(255,255,255,0.07) 0%, rgba(9,9,11,0) 60%)",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "8px",
                border: "1px solid #27272A",
                backgroundColor: "#111113",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "16px",
                fontWeight: 600,
                color: "#FAFAFA",
              }}
            >
              {profile.monogram}
            </div>
            <span style={{ fontSize: "18px", color: "#A1A1AA" }}>
              {displayDomain}
            </span>
          </div>

          {profile.availability.active ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                borderRadius: "999px",
                border: "1px solid #27272A",
                backgroundColor: "#111113",
                padding: "8px 18px",
                fontSize: "16px",
                color: "#E4E4E7",
              }}
            >
              <div
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "999px",
                  backgroundColor: "#10B981",
                }}
              />
              <span>{profile.availability.label}</span>
            </div>
          ) : null}
        </div>

        {/* Main title block */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: "20px",
              color: "#71717A",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            {profile.role}
          </div>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#FAFAFA",
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              fontSize: "28px",
              lineHeight: 1.35,
              color: "#A1A1AA",
              maxWidth: "920px",
            }}
          >
            {profile.headline}
          </div>
        </div>

        {/* Bottom skills strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #27272A",
            paddingTop: "24px",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {featuredSkills.map((skill) => (
              <div
                key={skill}
                style={{
                  borderRadius: "6px",
                  border: "1px solid #27272A",
                  backgroundColor: "#111113",
                  padding: "6px 14px",
                  fontSize: "16px",
                  color: "#D4D4D8",
                }}
              >
                {skill}
              </div>
            ))}
          </div>
          <div style={{ fontSize: "16px", color: "#71717A" }}>
            {profile.location}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
