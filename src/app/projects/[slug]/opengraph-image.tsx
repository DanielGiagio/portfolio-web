import { ImageResponse } from "next/og";
import { getCaseStudyProjects, getProjectBySlug, portfolio } from "@/data/portfolio";

export const alt = "Project Case Study";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export function generateStaticParams() {
  return getCaseStudyProjects().map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const { profile, site } = portfolio;
  const displayDomain = site.url.replace(/^https?:\/\//, "");

  const title = project?.title ?? profile.name;
  const tagline = project?.tagline ?? profile.headline;
  const category = project ? `${project.category} · ${project.year}` : profile.role;
  const metrics = project?.metrics.slice(0, 3) ?? [];
  const stack = project?.stack.slice(0, 5) ?? [];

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
            "radial-gradient(circle at 50% 0%, rgba(255,255,255,0.065) 0%, rgba(9,9,11,0) 60%)",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "8px",
                border: "1px solid #27272A",
                backgroundColor: "#111113",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "15px",
                fontWeight: 600,
              }}
            >
              {profile.monogram}
            </div>
            <span style={{ fontSize: "18px", color: "#D4D4D8" }}>
              {profile.name}
            </span>
          </div>

          <div
            style={{
              borderRadius: "999px",
              border: "1px solid #27272A",
              backgroundColor: "#111113",
              padding: "6px 16px",
              fontSize: "15px",
              color: "#A1A1AA",
            }}
          >
            CASE STUDY
          </div>
        </div>

        {/* Project title & metrics */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "18px",
              color: "#71717A",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            {category}
          </div>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.35,
              color: "#A1A1AA",
              maxWidth: "960px",
            }}
          >
            {tagline}
          </div>

          {metrics.length > 0 ? (
            <div style={{ display: "flex", gap: "16px", marginTop: "8px" }}>
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                    borderRadius: "10px",
                    border: "1px solid #27272A",
                    backgroundColor: "#111113",
                    padding: "14px 22px",
                    minWidth: "210px",
                  }}
                >
                  <span style={{ fontSize: "14px", color: "#71717A" }}>
                    {metric.label}
                  </span>
                  <span
                    style={{
                      fontSize: "26px",
                      fontWeight: 600,
                      color: "#FAFAFA",
                    }}
                  >
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #27272A",
            paddingTop: "20px",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", gap: "10px" }}>
            {stack.map((tech) => (
              <div
                key={tech}
                style={{
                  borderRadius: "6px",
                  border: "1px solid #27272A",
                  backgroundColor: "#111113",
                  padding: "6px 12px",
                  fontSize: "15px",
                  color: "#D4D4D8",
                }}
              >
                {tech}
              </div>
            ))}
          </div>
          <span style={{ fontSize: "16px", color: "#71717A" }}>
            {displayDomain}/projects/{slug}
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
