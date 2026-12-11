/**
 * Single source of truth for Daniel Giagio's portfolio.
 *
 * How to grow this portfolio as you ship more work:
 * 1. Add new projects to `portfolio.projects`. Standard cards automatically flow into a
 *    responsive 2-column grid once there are 2+ non-interactive projects.
 * 2. When an "in-progress" project ships, set `status: "shipped"`, add `liveUrl`/`repoUrl`,
 *    and add `caseStudy` to automatically generate `/projects/[slug]`, its OG card, and sitemap entry.
 * 3. When you land a co-op, internship, or SWE role, add entries to `portfolio.experience`
 *    and the Experience Timeline section will appear automatically above Education.
 * 4. Replace `public/resume.pdf` anytime you export a new version of your resume.
 */

export type ProjectPreviewVariant =
  | "rl-overlay"
  | "pennywise"
  | "systems"
  | "web"
  | "api";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface TechnicalDecision {
  title: string;
  rationale: string;
}

export interface ProjectCaseStudy {
  problem: string;
  architecture: string;
  architectureHighlights: string[];
  decisions: TechnicalDecision[];
  outcomes: string[];
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  year: string;
  role: string;
  category: string;
  status?: "shipped" | "in-progress";
  summary: string;
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  /** Optional path to a static image in `/public/images/...`. Falls back to a monochrome obsidian SVG schematic. */
  previewImage?: string;
  previewVariant: ProjectPreviewVariant;
  /** Optional embedded live interactive preview rendered inside the home page card. */
  interactiveDemo?: "rl-overlay";
  metrics: ProjectMetric[];
  /** Present for projects that have a dedicated `/projects/[slug]` deep-dive page. */
  caseStudy?: ProjectCaseStudy;
}

export interface AiPillar {
  index: string;
  title: string;
  description: string;
  tags: string[];
}

export interface ExperienceItem {
  company: string;
  companyUrl?: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  institution: string;
  institutionUrl?: string;
  program: string;
  credential: string;
  period: string;
  location: string;
  coursework: string[];
}

export interface CredentialGroup {
  label: string;
  items: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface PortfolioData {
  site: {
    url: string;
    title: string;
    description: string;
    lastUpdated: string;
    copyrightYear: string;
  };
  profile: {
    name: string;
    monogram: string;
    role: string;
    headline: string;
    summary: string;
    location: string;
    availability: {
      active: boolean;
      label: string;
      detail: string;
    };
    email: string;
    resumePath: string;
    socials: {
      github: string;
      linkedin: string;
    };
  };
  projects: Project[];
  aiPillars: AiPillar[];
  /** Add internships, co-ops, or SWE roles here to automatically render the Experience Timeline. */
  experience: ExperienceItem[];
  education: EducationItem[];
  credentials: CredentialGroup[];
  skillGroups: SkillGroup[];
}

function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }
  return "https://danielgiagio.vercel.app";
}

export const portfolio: PortfolioData = {
  site: {
    url: resolveSiteUrl(),
    title: "Daniel Giagio — Systems, Full-Stack & Applied AI Developer",
    description:
      "Computer Programming & Analysis student at Seneca Polytechnic building native Rust systems software, full-stack web & mobile apps, and applied AI pipelines (local SLMs, RAG, and structured tool calling).",
    lastUpdated: "2026-12-11",
    copyrightYear: "2026",
  },
  profile: {
    name: "Daniel Giagio",
    monogram: "DG",
    role: "Software Engineering Student · Systems, Full-Stack & AI",
    headline:
      "Building native systems software, full-stack apps, and applied AI tools.",
    summary:
      "Computer Programming & Analysis student at Seneca Polytechnic (Class of 2027) based in Toronto. I work across Rust, TypeScript, Python, and C++ — shipping event-driven desktop systems, cross-platform mobile & web products, and practical AI engineering pipelines.",
    location: "Toronto, Canada · Remote & Hybrid",
    availability: {
      active: true,
      label: "Open to SWE Internships & Co-op",
      detail: "2026/2027 Co-op, Internship & New-Grad Software Engineering",
    },
    email: "daniel@giagio.com",
    resumePath: "/resume.pdf",
    socials: {
      github: "https://github.com/DanielGiagio",
      linkedin: "https://www.linkedin.com/in/danielgiagio/",
    },
  },
  projects: [
    {
      slug: "rl-overlay",
      title: "Deenoh's RL Overlay",
      tagline:
        "EAC-safe, 0% idle-CPU external Rocket League overlay, automatic replay saver, and live session HUD built natively in Rust.",
      year: "2026",
      role: "Creator & Sole Developer",
      category: "Systems · Desktop & Full-Stack",
      status: "shipped",
      summary:
        "Strictly external 5-crate Rust Windows application using Win32 event hooks, localhost TCP telemetry framing, and authenticated PsyNet WebSocket replay syncing — paired with an interactive Next.js web showcase.",
      stack: [
        "Rust",
        "TypeScript",
        "Next.js",
        "Tokio",
        "Win32 API",
        "egui / eframe",
        "Tailwind CSS",
        "WebSockets / TCP",
        "GitHub Actions",
        "Vercel",
      ],
      liveUrl: "https://deenohs-rl-overlay.vercel.app",
      liveLabel: "Live Demo & Video",
      repoUrl: "https://github.com/DanielGiagio/rl-overlay",
      previewVariant: "rl-overlay",
      interactiveDemo: "rl-overlay",
      metrics: [
        { label: "Idle CPU / GPU", value: "0%" },
        { label: "Rust Workspace", value: "5 Crates" },
        { label: "Anti-Cheat Safety", value: "100% External" },
      ],
      caseStudy: {
        problem:
          "Existing Rocket League utilities typically rely on DLL injection or memory hooking—risking Easy Anti-Cheat (EAC) conflicts in competitive play—or wrap Chromium/Electron overlays that hurt frame pacing. Meanwhile, manual replay saving misses matches after forfeits, early leaves, or Alt+F4 exits.",
        architecture:
          "Deenoh's RL Overlay runs strictly out-of-process as a modular 5-crate Rust workspace (`rl-core`, `rl-win32`, `rl-stats`, `rl-psynet`, and `deenohs-overlay`) with zero DLL injection, zero DirectX hooks, and zero process memory reads. A companion Next.js showcase hosted on Vercel provides a 1080p demo video, interactive browser HUD sandbox, and GitHub Release binary downloads.",
        architectureHighlights: [
          "`rl-core`: Pure domain state, playlist classifier, `SessionTracker`, mode filters, and crash-safe atomic `settings.json` persistence with zero Win32, UI, or network dependencies.",
          "`rl-win32`: Out-of-context `SetWinEventHook` window tracking, global hotkeys with rollback, native tray icon, `WS_EX_LAYERED`/`WS_EX_NOACTIVATE` click-through control, single-instance mutex, and `ShellExecuteW` launchers.",
          "`rl-stats`: Async Tokio TCP client for `TAStatsAPI` (`127.0.0.1:49123`) with a 2 MB-capped streaming `JsonStreamSplitter` handling arbitrary chunk boundaries and double-encoded payloads.",
          "`rl-psynet`: Epic EOS device-code OAuth, UTF-16LE `Launch*.log` CRC-32 `BuildID` discovery, HMAC-SHA256 signed PsyNet RPC + `wss://*.psynet.gg` replay syncing, and atomic `.part -> .replay` + Esports Scrim Mode organization.",
          "`web/`: Companion Next.js + TypeScript + Tailwind showcase deployed on Vercel featuring an interactive F2 overlay simulator and looping 1080p gameplay demo.",
        ],
        decisions: [
          {
            title: "Direct Win32 WS_EX_LAYERED / WS_EX_NOACTIVATE style control",
            rationale:
              "Toggling passthrough via `winit`'s cached flags strips `WS_EX_LAYERED` or causes white flashes. Manipulating `GWL_EXSTYLE` directly while preserving `WS_EX_NOACTIVATE` lets players click, drag, and adjust the in-game F2 controls without stealing foreground focus or muting game audio.",
          },
          {
            title: "0% idle CPU via OS hooks instead of render/polling loops",
            rationale:
              "Eliminated tight `GetWindowRect` polling and continuous frames. `SetWinEventHook` pushes window movement and focus changes directly, triggering `egui::Context::request_repaint()` only when Win32, TCP telemetry, or PsyNet events arrive.",
          },
          {
            title: "Patch-resilient PsyNet client with Quiet-on-Exit syncing",
            rationale:
              "Parses UTF-8/UTF-16LE `Launch*.log` (including OneDrive Documents redirection) to derive `BuildID` automatically across game patches, and syncs queued replays cleanly on game exit to avoid PsyNet's single-session 'Duplicate Login' interruption.",
          },
          {
            title: "Defense-in-depth shell, network, and filesystem hardening",
            rationale:
              "Zero `cmd.exe` spawning via strict `ShellExecuteW` URL allowlisting (`epicgames.com`), enforced `wss://*.psynet.gg` transport validation, 16 MB download streaming caps, path-traversal/reserved Windows device name sanitization (`CON`, `NUL`, `COM1`), and atomic `.part` file renames.",
          },
        ],
        outcomes: [
          "Shipped standalone Windows executable (`Deenohs_Overlay.exe`) via automated GitHub Actions Release CI with zero external runtime dependencies.",
          "Deployed an interactive browser sandbox and 1080p demo showcase on Vercel (`deenohs-rl-overlay.vercel.app`) allowing visitors to test HUD corner anchoring, opacity/scale sliders, and match simulations live.",
          "Verified across all 5 crates with `cargo fmt --check`, `cargo clippy --workspace --all-targets -- -D warnings`, and unit tests covering stream framing, UTF-16LE parsing, CRC-32 BuildID, security validators, and atomic replay storage.",
        ],
      },
    },
    {
      slug: "pennywise",
      title: "PennyWise",
      tagline:
        "Cross-platform AI personal finance app with Plaid bank syncing, budgeting workflows, and OpenRouter spending summaries.",
      year: "2026",
      role: "Creator & Collaborator Lead",
      category: "Full-Stack Mobile · Applied AI",
      status: "in-progress",
      summary:
        "Collaborative full-stack mobile product combining Plaid bank integration, structured budgeting workflows, Supabase auth & relational storage, and AI-generated monthly spending summaries via OpenRouter.",
      stack: [
        "React Native",
        "Expo",
        "TypeScript",
        "Supabase",
        "Plaid",
        "OpenRouter",
        "SQL",
      ],
      previewVariant: "pennywise",
      metrics: [
        { label: "Platform", value: "iOS & Android" },
        { label: "Bank Data", value: "Plaid Sync" },
        { label: "AI Insights", value: "OpenRouter" },
      ],
    },
  ],
  aiPillars: [
    {
      index: "01",
      title: "Local & On-Device SLMs",
      description:
        "Running and tuning local Small Language Models with Ollama and quantization to trade off inference latency, VRAM/memory budgets, and data privacy.",
      tags: ["Ollama", "Quantization", "Local SLMs"],
    },
    {
      index: "02",
      title: "RAG & Retrieval Pipelines",
      description:
        "Building retrieval-augmented generation workflows using ChromaDB, semantic vector search, and reranking to ground model answers in accurate domain context.",
      tags: ["ChromaDB", "Vector Search", "Reranking"],
    },
    {
      index: "03",
      title: "Tool Calling & Structured Outputs",
      description:
        "Designing dependable LLM application boundaries with function/tool calling, Zod schema-validated structured outputs, and multi-model routing via OpenRouter.",
      tags: ["Tool Calling", "Zod", "OpenRouter"],
    },
  ],
  experience: [],
  education: [
    {
      institution: "Seneca Polytechnic",
      institutionUrl: "https://www.senecapolytechnic.ca",
      program: "Computer Programming & Analysis",
      credential: "Advanced Diploma (3-Year Co-op Program)",
      period: "2023 — 2027 (Expected)",
      location: "Toronto, ON",
      coursework: [
        "Web Programming for Apps & Services",
        "Object-Oriented Programming (C++)",
        "Advanced Database Services",
        "IT Project Management",
        "Business Communication",
      ],
    },
  ],
  credentials: [
    {
      label: "Languages",
      items: ["English (Fluent)", "Brazilian Portuguese (Fluent)"],
    },
    {
      label: "Certifications",
      items: ["AODA Training Certification — OSG (2025)"],
    },
  ],
  skillGroups: [
    {
      category: "AI Engineering",
      items: [
        "Local SLMs (Ollama)",
        "Quantization",
        "RAG Pipelines",
        "ChromaDB",
        "Vector Search & Reranking",
        "LLM Tool Calling",
        "Structured Outputs (Zod)",
        "OpenRouter",
      ],
    },
    {
      category: "Languages",
      items: [
        "Rust",
        "TypeScript",
        "Python",
        "C++",
        "SQL",
        "JavaScript",
        "Swift",
        "Kotlin",
      ],
    },
    {
      category: "Web & Mobile",
      items: [
        "React",
        "Next.js",
        "React Native",
        "Expo",
        "Tailwind CSS",
        "egui / eframe",
      ],
    },
    {
      category: "Backend & Cloud",
      items: [
        "Supabase",
        "AWS",
        "Docker",
        "Tokio (Async Rust)",
        "Win32 API",
        "TCP & WebSockets",
        "REST & OAuth",
      ],
    },
    {
      category: "Tooling & Testing",
      items: ["Git", "GitHub Actions", "Vercel", "Hurl", "Cargo & Clippy"],
    },
  ],
};

export function getCaseStudyProjects(): Project[] {
  return portfolio.projects.filter((project) => Boolean(project.caseStudy));
}

export function getProjectBySlug(slug: string): Project | undefined {
  return portfolio.projects.find(
    (project) => project.slug === slug && Boolean(project.caseStudy)
  );
}

export function getAdjacentProjects(slug: string): {
  previous: Project | null;
  next: Project | null;
} {
  const caseStudies = getCaseStudyProjects();
  const index = caseStudies.findIndex((project) => project.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? caseStudies[index - 1] : null,
    next: index < caseStudies.length - 1 ? caseStudies[index + 1] : null,
  };
}
