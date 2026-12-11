import Image from "next/image";
import type { ProjectPreviewVariant } from "@/data/portfolio";

interface ProjectPreviewProps {
  title: string;
  previewImage?: string;
  variant: ProjectPreviewVariant;
  size?: "card" | "detail";
}

function RlOverlaySchematic() {
  return (
    <svg
      viewBox="0 0 460 250"
      className="h-full w-full"
      fill="none"
      aria-hidden="true"
    >
      {/* Outer window frame */}
      <rect
        x="14"
        y="14"
        width="432"
        height="222"
        rx="9"
        fill="#0B0B0E"
        stroke="#27272A"
      />
      <line x1="14" y1="42" x2="446" y2="42" stroke="#1F1F23" />

      {/* Window dots & header */}
      <circle cx="29" cy="28" r="2.5" fill="#3F3F46" />
      <circle cx="39" cy="28" r="2.5" fill="#3F3F46" />
      <circle cx="49" cy="28" r="2.5" fill="#3F3F46" />
      <text x="64" y="31" fill="#A1A1AA" fontSize="9" fontFamily="monospace">
        deenohs-overlay · 5-crate Rust workspace
      </text>

      {/* Live status pill */}
      <rect
        x="348"
        y="20"
        width="86"
        height="16"
        rx="4"
        fill="#10B981"
        fillOpacity="0.12"
        stroke="#10B981"
        strokeOpacity="0.4"
      />
      <circle cx="358" cy="28" r="2.5" fill="#10B981" />
      <text x="366" y="31" fill="#6EE7B7" fontSize="7.5" fontFamily="monospace">
        0% IDLE CPU
      </text>

      {/* Column labels */}
      <text x="28" y="61" fill="#52525B" fontSize="7.5" fontFamily="monospace">
        UNTOUCHED GAME
      </text>
      <text x="176" y="61" fill="#71717A" fontSize="7.5" fontFamily="monospace">
        EXTERNAL RUST CORE
      </text>
      <text x="330" y="61" fill="#52525B" fontSize="7.5" fontFamily="monospace">
        HUD &amp; SYNC
      </text>

      {/* Left column: Game inputs */}
      <rect x="28" y="70" width="112" height="34" rx="5" fill="#111113" stroke="#27272A" />
      <text x="38" y="84" fill="#E4E4E7" fontSize="8.5" fontFamily="monospace">
        TAStatsAPI
      </text>
      <text x="38" y="96" fill="#71717A" fontSize="7.2" fontFamily="monospace">
        127.0.0.1:49123
      </text>

      <rect x="28" y="112" width="112" height="34" rx="5" fill="#111113" stroke="#27272A" />
      <text x="38" y="126" fill="#E4E4E7" fontSize="8.5" fontFamily="monospace">
        Game HWND
      </text>
      <text x="38" y="138" fill="#71717A" fontSize="7.2" fontFamily="monospace">
        SetWinEventHook
      </text>

      <rect x="28" y="154" width="112" height="34" rx="5" fill="#111113" stroke="#27272A" />
      <text x="38" y="168" fill="#E4E4E7" fontSize="8.5" fontFamily="monospace">
        Launch*.log
      </text>
      <text x="38" y="180" fill="#71717A" fontSize="7.2" fontFamily="monospace">
        UTF-16LE CRC-32
      </text>

      {/* Connectors Left -> Center */}
      <path d="M140 87H168" stroke="#52525B" strokeDasharray="2.5 2.5" />
      <path d="M164 84L169 87L164 90" stroke="#71717A" />
      <path d="M140 129H168" stroke="#52525B" strokeDasharray="2.5 2.5" />
      <path d="M164 126L169 129L164 132" stroke="#71717A" />
      <path d="M140 171H168" stroke="#52525B" strokeDasharray="2.5 2.5" />
      <path d="M164 168L169 171L164 174" stroke="#71717A" />

      {/* Center column: Rust Workspace container */}
      <rect
        x="170"
        y="68"
        width="124"
        height="122"
        rx="6"
        fill="#141418"
        stroke="#52525B"
      />
      <rect x="178" y="76" width="108" height="28" rx="4" fill="#0B0B0E" stroke="#3F3F46" />
      <text x="186" y="88" fill="#FAFAFA" fontSize="8" fontFamily="monospace">
        rl-stats · TCP
      </text>
      <text x="186" y="99" fill="#71717A" fontSize="7" fontFamily="monospace">
        JsonStreamSplitter
      </text>

      <rect x="178" y="111" width="108" height="28" rx="4" fill="#0B0B0E" stroke="#3F3F46" />
      <text x="186" y="123" fill="#FAFAFA" fontSize="8" fontFamily="monospace">
        rl-win32 · Hooks
      </text>
      <text x="186" y="134" fill="#71717A" fontSize="7" fontFamily="monospace">
        WS_EX_NOACTIVATE
      </text>

      <rect x="178" y="146" width="108" height="36" rx="4" fill="#0B0B0E" stroke="#3F3F46" />
      <text x="186" y="159" fill="#FAFAFA" fontSize="8" fontFamily="monospace">
        rl-core + psynet
      </text>
      <text x="186" y="171" fill="#A1A1AA" fontSize="7" fontFamily="monospace">
        Session W-L · HMAC
      </text>

      {/* Connectors Center -> Right */}
      <path d="M294 102H324" stroke="#52525B" strokeDasharray="2.5 2.5" />
      <path d="M320 99L325 102L320 105" stroke="#71717A" />
      <path d="M294 156H324" stroke="#52525B" strokeDasharray="2.5 2.5" />
      <path d="M320 153L325 156L320 159" stroke="#71717A" />

      {/* Right column: Outputs */}
      <rect x="326" y="76" width="106" height="50" rx="5" fill="#111113" stroke="#3F3F46" />
      <text x="336" y="92" fill="#FAFAFA" fontSize="8.5" fontFamily="monospace">
        egui HUD
      </text>
      <text x="336" y="105" fill="#A1A1AA" fontSize="7.2" fontFamily="monospace">
        W-L · MMR · F2
      </text>
      <text x="336" y="117" fill="#6EE7B7" fontSize="7" fontFamily="monospace">
        Event-Driven
      </text>

      <rect x="326" y="136" width="106" height="52" rx="5" fill="#111113" stroke="#3F3F46" />
      <text x="336" y="152" fill="#FAFAFA" fontSize="8.5" fontFamily="monospace">
        PsyNet WSS
      </text>
      <text x="336" y="165" fill="#A1A1AA" fontSize="7.2" fontFamily="monospace">
        .part → .replay
      </text>
      <text x="336" y="177" fill="#71717A" fontSize="7" fontFamily="monospace">
        Scrims + Demos
      </text>

      {/* Bottom footer bar */}
      <line x1="28" y1="204" x2="432" y2="204" stroke="#1F1F23" />
      <text x="28" y="221" fill="#A1A1AA" fontSize="7.8" fontFamily="monospace">
        EAC-SAFE · ZERO DLL INJECTION · ATOMIC DISK WRITES
      </text>
      <text x="348" y="221" fill="#71717A" fontSize="7.8" fontFamily="monospace">
        WINDOWS 10/11
      </text>
    </svg>
  );
}

function PennyWiseSchematic() {
  return (
    <svg
      viewBox="0 0 460 250"
      className="h-full w-full"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="14"
        y="14"
        width="432"
        height="222"
        rx="9"
        fill="#0B0B0E"
        stroke="#27272A"
      />
      <line x1="14" y1="42" x2="446" y2="42" stroke="#1F1F23" />

      <circle cx="29" cy="28" r="2.5" fill="#3F3F46" />
      <circle cx="39" cy="28" r="2.5" fill="#3F3F46" />
      <circle cx="49" cy="28" r="2.5" fill="#3F3F46" />
      <text x="64" y="31" fill="#A1A1AA" fontSize="9" fontFamily="monospace">
        pennywise · mobile finance + AI pipeline
      </text>

      <rect
        x="348"
        y="20"
        width="86"
        height="16"
        rx="4"
        fill="#F59E0B"
        fillOpacity="0.12"
        stroke="#F59E0B"
        strokeOpacity="0.4"
      />
      <circle cx="358" cy="28" r="2.5" fill="#F59E0B" />
      <text x="366" y="31" fill="#FCD34D" fontSize="7.5" fontFamily="monospace">
        IN PROGRESS
      </text>

      {/* Pipeline stages */}
      <text x="28" y="62" fill="#52525B" fontSize="7.5" fontFamily="monospace">
        BANK DATA
      </text>
      <text x="176" y="62" fill="#71717A" fontSize="7.5" fontFamily="monospace">
        BACKEND &amp; AI
      </text>
      <text x="330" y="62" fill="#52525B" fontSize="7.5" fontFamily="monospace">
        MOBILE APP
      </text>

      {/* Left: Plaid */}
      <rect x="28" y="74" width="112" height="52" rx="5" fill="#111113" stroke="#27272A" />
      <text x="38" y="92" fill="#FAFAFA" fontSize="8.5" fontFamily="monospace">
        Plaid API
      </text>
      <text x="38" y="106" fill="#A1A1AA" fontSize="7.2" fontFamily="monospace">
        Account &amp; Tx Sync
      </text>
      <text x="38" y="118" fill="#71717A" fontSize="7" fontFamily="monospace">
        Categorized Feed
      </text>

      <rect x="28" y="136" width="112" height="50" rx="5" fill="#111113" stroke="#27272A" />
      <text x="38" y="154" fill="#E4E4E7" fontSize="8.5" fontFamily="monospace">
        Budget Rules
      </text>
      <text x="38" y="168" fill="#71717A" fontSize="7.2" fontFamily="monospace">
        Monthly Caps
      </text>
      <text x="38" y="179" fill="#71717A" fontSize="7" fontFamily="monospace">
        Spending Targets
      </text>

      {/* Arrows Left -> Center */}
      <path d="M140 100H168" stroke="#52525B" strokeDasharray="2.5 2.5" />
      <path d="M164 97L169 100L164 103" stroke="#71717A" />
      <path d="M140 161H168" stroke="#52525B" strokeDasharray="2.5 2.5" />
      <path d="M164 158L169 161L164 164" stroke="#71717A" />

      {/* Center: Supabase + OpenRouter */}
      <rect x="170" y="70" width="124" height="120" rx="6" fill="#141418" stroke="#52525B" />
      <rect x="178" y="79" width="108" height="46" rx="4" fill="#0B0B0E" stroke="#3F3F46" />
      <text x="186" y="95" fill="#FAFAFA" fontSize="8.2" fontFamily="monospace">
        Supabase
      </text>
      <text x="186" y="107" fill="#A1A1AA" fontSize="7.2" fontFamily="monospace">
        Postgres · Auth
      </text>
      <text x="186" y="118" fill="#71717A" fontSize="7" fontFamily="monospace">
        Row-Level Security
      </text>

      <rect x="178" y="134" width="108" height="47" rx="4" fill="#0B0B0E" stroke="#3F3F46" />
      <text x="186" y="150" fill="#FAFAFA" fontSize="8.2" fontFamily="monospace">
        OpenRouter AI
      </text>
      <text x="186" y="162" fill="#A1A1AA" fontSize="7.2" fontFamily="monospace">
        Monthly Summaries
      </text>
      <text x="186" y="173" fill="#6EE7B7" fontSize="7" fontFamily="monospace">
        Structured Insights
      </text>

      {/* Arrows Center -> Right */}
      <path d="M294 102H324" stroke="#52525B" strokeDasharray="2.5 2.5" />
      <path d="M320 99L325 102L320 105" stroke="#71717A" />
      <path d="M294 157H324" stroke="#52525B" strokeDasharray="2.5 2.5" />
      <path d="M320 154L325 157L320 160" stroke="#71717A" />

      {/* Right: Expo / React Native */}
      <rect x="326" y="74" width="106" height="112" rx="6" fill="#111113" stroke="#3F3F46" />
      <text x="336" y="92" fill="#FAFAFA" fontSize="8.5" fontFamily="monospace">
        React Native
      </text>
      <text x="336" y="104" fill="#71717A" fontSize="7.2" fontFamily="monospace">
        Expo · iOS/Android
      </text>
      <line x1="336" y1="114" x2="422" y2="114" stroke="#27272A" />
      <rect x="336" y="122" width="86" height="14" rx="3" fill="#18181B" stroke="#27272A" />
      <text x="342" y="132" fill="#D4D4D8" fontSize="7" fontFamily="monospace">
        Budgets &amp; Alerts
      </text>
      <rect x="336" y="142" width="86" height="14" rx="3" fill="#18181B" stroke="#27272A" />
      <text x="342" y="152" fill="#D4D4D8" fontSize="7" fontFamily="monospace">
        Cashflow Trends
      </text>
      <rect x="336" y="162" width="86" height="14" rx="3" fill="#10B981" fillOpacity="0.12" stroke="#10B981" strokeOpacity="0.35" />
      <text x="342" y="172" fill="#6EE7B7" fontSize="7" fontFamily="monospace">
        AI Digest Card
      </text>

      <line x1="28" y1="204" x2="432" y2="204" stroke="#1F1F23" />
      <text x="28" y="221" fill="#A1A1AA" fontSize="7.8" fontFamily="monospace">
        PLAID · SUPABASE · OPENROUTER · COLLABORATIVE BUILD
      </text>
      <text x="352" y="221" fill="#71717A" fontSize="7.8" fontFamily="monospace">
        PRIVATE REPO
      </text>
    </svg>
  );
}

function SystemsSchematic() {
  return (
    <svg viewBox="0 0 460 250" className="h-full w-full" fill="none" aria-hidden="true">
      <rect x="14" y="14" width="432" height="222" rx="9" fill="#0B0B0E" stroke="#27272A" />
      <line x1="14" y1="42" x2="446" y2="42" stroke="#1F1F23" />
      <text x="28" y="31" fill="#A1A1AA" fontSize="9" fontFamily="monospace">
        systems://pipeline · event-driven runtime
      </text>
      <rect x="44" y="92" width="102" height="54" rx="6" fill="#111113" stroke="#3F3F46" />
      <text x="58" y="116" fill="#FAFAFA" fontSize="9" fontFamily="monospace">Ingest</text>
      <text x="58" y="131" fill="#71717A" fontSize="7.5" fontFamily="monospace">TCP / Stream</text>
      <path d="M146 119H178" stroke="#52525B" strokeDasharray="3 3" />
      <rect x="179" y="92" width="102" height="54" rx="6" fill="#18181B" stroke="#71717A" />
      <text x="193" y="116" fill="#FAFAFA" fontSize="9" fontFamily="monospace">Engine</text>
      <text x="193" y="131" fill="#A1A1AA" fontSize="7.5" fontFamily="monospace">Async Worker</text>
      <path d="M281 119H313" stroke="#52525B" strokeDasharray="3 3" />
      <rect x="314" y="92" width="102" height="54" rx="6" fill="#111113" stroke="#3F3F46" />
      <text x="328" y="116" fill="#FAFAFA" fontSize="9" fontFamily="monospace">Store</text>
      <text x="328" y="131" fill="#34D399" fontSize="7.5" fontFamily="monospace">Atomic Sync</text>
    </svg>
  );
}

function WebSchematic() {
  return (
    <svg viewBox="0 0 460 250" className="h-full w-full" fill="none" aria-hidden="true">
      <rect x="14" y="14" width="432" height="222" rx="9" fill="#0B0B0E" stroke="#27272A" />
      <line x1="14" y1="42" x2="446" y2="42" stroke="#1F1F23" />
      <circle cx="29" cy="28" r="2.5" fill="#3F3F46" />
      <circle cx="39" cy="28" r="2.5" fill="#3F3F46" />
      <circle cx="49" cy="28" r="2.5" fill="#3F3F46" />
      <rect x="32" y="60" width="396" height="54" rx="6" fill="#111113" stroke="#27272A" />
      <rect x="32" y="128" width="190" height="86" rx="6" fill="#111113" stroke="#27272A" />
      <rect x="238" y="128" width="190" height="86" rx="6" fill="#111113" stroke="#3F3F46" />
    </svg>
  );
}

function ApiSchematic() {
  return (
    <svg viewBox="0 0 460 250" className="h-full w-full" fill="none" aria-hidden="true">
      <rect x="14" y="14" width="432" height="222" rx="9" fill="#0B0B0E" stroke="#27272A" />
      <line x1="14" y1="42" x2="446" y2="42" stroke="#1F1F23" />
      <text x="28" y="31" fill="#A1A1AA" fontSize="9" fontFamily="monospace">
        api://service · typed contract &amp; persistence
      </text>
      <rect x="32" y="64" width="396" height="28" rx="4" fill="#18181B" stroke="#27272A" />
      <text x="44" y="82" fill="#E4E4E7" fontSize="8.5" fontFamily="monospace">
        POST /api/v1/events  →  200 OK
      </text>
      <rect x="32" y="104" width="396" height="28" rx="4" fill="#111113" stroke="#27272A" />
      <text x="44" y="122" fill="#A1A1AA" fontSize="8.5" fontFamily="monospace">
        GET  /api/v1/status  →  p95 18ms
      </text>
      <rect x="32" y="144" width="396" height="62" rx="4" fill="#111113" stroke="#27272A" />
      <text x="44" y="168" fill="#71717A" fontSize="8" fontFamily="monospace">
        SCHEMA VALIDATED · SQL PERSISTENCE
      </text>
      <text x="44" y="186" fill="#34D399" fontSize="8" fontFamily="monospace">
        STATUS: HEALTHY
      </text>
    </svg>
  );
}

const SCHEMATICS: Record<ProjectPreviewVariant, () => React.ReactElement> = {
  "rl-overlay": RlOverlaySchematic,
  pennywise: PennyWiseSchematic,
  systems: SystemsSchematic,
  web: WebSchematic,
  api: ApiSchematic,
};

export function ProjectPreview({
  title,
  previewImage,
  variant,
  size = "card",
}: ProjectPreviewProps) {
  const Schematic = SCHEMATICS[variant];

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-white/[0.07] bg-[#0B0B0D] bg-obsidian-grid">
      {previewImage ? (
        <Image
          src={previewImage}
          alt={`${title} interface preview`}
          fill
          sizes={
            size === "detail"
              ? "(max-width: 840px) 100vw, 780px"
              : "(max-width: 768px) 100vw, 440px"
          }
          className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center p-1.5 transition-transform duration-300 group-hover:scale-[1.015]">
          <Schematic />
        </div>
      )}
    </div>
  );
}
