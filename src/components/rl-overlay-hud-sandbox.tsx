"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Corner = "top-left" | "top-right" | "bottom-left" | "bottom-right";
type ModeKey = "ranked" | "casual" | "tournaments" | "private";
type MenuTab = "dashboard" | "autosave" | "hud";

interface MatchEntry {
  id: number;
  mode: ModeKey;
  label: string;
  won: boolean;
  mmrDelta: number;
}

interface ActiveMatch {
  mode: ModeKey;
  label: string;
  arena: string;
  myScore: number;
  oppScore: number;
}

interface ToastState {
  title: string;
  detail: string;
  accent: "sky" | "emerald" | "amber";
}

const INITIAL_MATCHES: MatchEntry[] = [
  { id: 1, mode: "ranked", label: "Ranked 2v2", won: true, mmrDelta: 9 },
  { id: 2, mode: "ranked", label: "Ranked 2v2", won: true, mmrDelta: 10 },
  { id: 3, mode: "ranked", label: "Ranked 2v2", won: false, mmrDelta: -8 },
  { id: 4, mode: "private", label: "Private Match", won: true, mmrDelta: 0 },
  { id: 5, mode: "casual", label: "Casual 2v2", won: true, mmrDelta: 0 },
];

const CORNER_CLASSES: Record<Corner, string> = {
  "top-left": "top-3.5 left-3.5 items-start",
  "top-right": "top-3.5 right-3.5 items-end",
  "bottom-left": "bottom-11 left-3.5 items-start flex-col-reverse sm:bottom-3.5",
  "bottom-right": "bottom-11 right-3.5 items-end flex-col-reverse sm:bottom-3.5",
};

const CORNER_ORIGINS: Record<Corner, string> = {
  "top-left": "origin-top-left",
  "top-right": "origin-top-right",
  "bottom-left": "origin-bottom-left",
  "bottom-right": "origin-bottom-right",
};

const MODE_LABELS: { key: ModeKey; label: string }[] = [
  { key: "ranked", label: "Ranked" },
  { key: "casual", label: "Casual" },
  { key: "tournaments", label: "Tournaments" },
  { key: "private", label: "Private / Scrims" },
];

export function RlOverlayHudSandbox() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuTab, setMenuTab] = useState<MenuTab>("hud");
  const [corner, setCorner] = useState<Corner>("top-left");
  const [opacityPct, setOpacityPct] = useState(88);
  const [scalePct, setScalePct] = useState(100);
  const [showStatusBadge, setShowStatusBadge] = useState(true);
  const [showSessionHud, setShowSessionHud] = useState(true);
  const [syncMode, setSyncMode] = useState<"quiet" | "after">("quiet");
  const [scrimEnabled, setScrimEnabled] = useState(true);
  const [trackedModes, setTrackedModes] = useState<Record<ModeKey, boolean>>({
    ranked: true,
    casual: false,
    tournaments: false,
    private: true,
  });

  const [matches, setMatches] = useState<MatchEntry[]>(INITIAL_MATCHES);
  const [queuedCount, setQueuedCount] = useState(2);
  const [activeMatch, setActiveMatch] = useState<ActiveMatch | null>({
    mode: "ranked",
    label: "Ranked 2v2",
    arena: "DFH Stadium",
    myScore: 3,
    oppScore: 2,
  });
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nextIdRef = useRef(100);

  const showToast = (next: ToastState) => {
    setToast(next);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 4200);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "F2") {
        e.preventDefault();
        setMenuOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const filteredMatches = matches.filter((m) => trackedModes[m.mode]);
  const wins = filteredMatches.filter((m) => m.won).length;
  const losses = filteredMatches.length - wins;
  const rankedDelta = matches
    .filter((m) => m.mode === "ranked")
    .reduce((acc, m) => acc + m.mmrDelta, 0);
  const currentMmr = 1450 + rankedDelta;

  const toggleMode = (key: ModeKey) => {
    setTrackedModes((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const startMatch = (mode: ModeKey, label: string, arena: string) => {
    setActiveMatch({ mode, label, arena, myScore: 0, oppScore: 0 });
    showToast({
      title: `${label.toUpperCase()} DETECTED`,
      detail: `Tracking live telemetry on ${arena} via TAStatsAPI`,
      accent: "sky",
    });
  };

  const finishMatch = (won: boolean, reason: string) => {
    const current = activeMatch ?? {
      mode: "ranked" as ModeKey,
      label: "Ranked 2v2",
      arena: "Mannfield",
      myScore: won ? 3 : 1,
      oppScore: won ? 1 : 3,
    };
    const finalMy = won
      ? Math.max(current.myScore, current.oppScore + 1)
      : current.myScore;
    const finalOpp = won
      ? current.oppScore
      : Math.max(current.oppScore, current.myScore + 1);
    const delta = current.mode === "ranked" ? (won ? 9 : -8) : 0;

    setMatches((prev) => [
      ...prev,
      {
        id: nextIdRef.current++,
        mode: current.mode,
        label: current.label,
        won,
        mmrDelta: delta,
      },
    ]);
    setQueuedCount((c) => c + 1);
    setActiveMatch(null);
    showToast({
      title: "REPLAY QUEUED FOR SAVE",
      detail: `${current.label} • ${current.arena} (${finalMy}-${finalOpp}) — ${reason}`,
      accent: reason.includes("Alt+F4") ? "amber" : "emerald",
    });
  };

  const hudBg = `rgba(16, 21, 31, ${(opacityPct / 100) * 0.96})`;
  const toastOnLeft = corner === "top-right" || corner === "bottom-right";

  return (
    <div className="w-full">
      {/* Top interactive bar */}
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span className="tracking-wider text-zinc-300 uppercase">
            Interactive HUD Sandbox
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs text-zinc-400">
          <span className="hidden sm:inline">
            Press{" "}
            <kbd className="rounded border border-white/[0.12] bg-[#09090B] px-1.5 py-0.5 font-mono text-[10.5px] text-sky-300">
              F2
            </kbd>{" "}
            or click:
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="cursor-pointer rounded-md border border-sky-400/40 bg-sky-400/10 px-2.5 py-1 font-mono text-[11px] font-medium text-sky-300 transition hover:bg-sky-400/20 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sky-400"
          >
            {menuOpen ? "Close F2 Menu" : "Open F2 Menu"}
          </button>
        </div>
      </div>

      {/* Main 16:9 interactive game viewport */}
      <div className="relative aspect-[16/11] min-h-[340px] w-full overflow-hidden rounded-xl border border-white/[0.09] bg-[#0B1220] shadow-inner shadow-black/60 sm:aspect-video">
        {/* Stylized Rocket League pitch backdrop */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 35%, rgba(56,189,248,0.16), transparent 55%), radial-gradient(circle at 18% 80%, rgba(37,99,235,0.18), transparent 45%), radial-gradient(circle at 82% 80%, rgba(249,115,22,0.15), transparent 45%), linear-gradient(180deg, #0A101D 0%, #0E172A 58%, #0C1A24 100%)",
          }}
        />

        {/* Subtle pitch perspective lines */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
          viewBox="0 0 1200 675"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line x1="0" y1="420" x2="1200" y2="420" stroke="#38BDF8" strokeWidth="1" />
          <ellipse cx="600" cy="520" rx="220" ry="52" fill="none" stroke="#38BDF8" strokeWidth="1.2" />
          <line x1="600" y1="420" x2="600" y2="675" stroke="#38BDF8" strokeWidth="1" />
          <path d="M 180 675 L 360 420 M 1020 675 L 840 420" stroke="#38BDF8" strokeWidth="1" />
        </svg>

        {/* Mock in-game scoreboard at top center */}
        <div className="pointer-events-none absolute top-3.5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-lg border border-white/10 bg-black/50 px-3 py-1 backdrop-blur-sm">
          <span className="font-mono text-sm font-bold text-sky-400">
            {activeMatch ? activeMatch.myScore : 0}
          </span>
          <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-xs font-semibold text-slate-200">
            {activeMatch ? "2:14" : "LOBBY"}
          </span>
          <span className="font-mono text-sm font-bold text-orange-400">
            {activeMatch ? activeMatch.oppScore : 0}
          </span>
        </div>

        {/* Live HUD Pills Container */}
        <div
          className={`pointer-events-none absolute z-10 flex flex-col gap-2 transition-all duration-200 ${CORNER_CLASSES[corner]} ${CORNER_ORIGINS[corner]}`}
          style={{ transform: `scale(${scalePct / 100})` }}
        >
          {showStatusBadge ? (
            <div
              className="rounded-[10px] border px-3 py-2 backdrop-blur-md transition-colors"
              style={{
                backgroundColor: hudBg,
                borderColor: activeMatch
                  ? `rgba(52, 211, 153, ${(opacityPct / 100) * 0.65})`
                  : `rgba(56, 189, 248, ${(opacityPct / 100) * 0.6})`,
              }}
            >
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${
                    activeMatch
                      ? "bg-emerald-400 shadow-[0_0_8px_#34d399]"
                      : "bg-sky-400 shadow-[0_0_8px_#38bdf8]"
                  }`}
                />
                <span className="text-[11.5px] font-bold tracking-wide text-slate-100">
                  {activeMatch
                    ? `${activeMatch.label.toUpperCase()}  •  TRACKING`
                    : "AUTO-REPLAY ARMED"}
                </span>
              </div>
              <div className="mt-0.5 text-[10.5px] text-slate-400">
                {activeMatch
                  ? `Score ${activeMatch.myScore}-${activeMatch.oppScore}  •  F2 for menu`
                  : `${queuedCount} queued  •  F2 for menu`}
              </div>
            </div>
          ) : null}

          {showSessionHud ? (
            <div
              className="rounded-[10px] border px-3 py-2 backdrop-blur-md"
              style={{
                backgroundColor: hudBg,
                borderColor: `rgba(38, 50, 72, ${(opacityPct / 100) * 0.95})`,
              }}
            >
              <div className="flex items-center gap-1.5 text-[11.5px]">
                <span className="text-[10px] font-bold tracking-wider text-slate-400">
                  SESSION
                </span>
                <span className="font-bold text-emerald-400">{wins}W</span>
                <span className="text-slate-500">-</span>
                <span className="font-bold text-rose-400">{losses}L</span>
              </div>
              <div className="mt-0.5 text-[10.5px] text-slate-200">
                Ranked 2v2: {currentMmr}{" "}
                <span
                  className={`font-semibold ${
                    rankedDelta > 0
                      ? "text-emerald-400"
                      : rankedDelta < 0
                        ? "text-rose-400"
                        : "text-slate-400"
                  }`}
                >
                  ({rankedDelta > 0 ? `+${rankedDelta}` : rankedDelta})
                </span>
              </div>
            </div>
          ) : null}
        </div>

        {/* Opposite-Corner Toast Notification */}
        {toast ? (
          <div
            role="status"
            aria-live="polite"
            className={`pointer-events-none absolute top-3.5 z-10 max-w-[260px] rounded-[10px] border px-3 py-2 backdrop-blur-md transition-all ${
              toastOnLeft ? "left-3.5" : "right-3.5"
            }`}
            style={{
              backgroundColor: "rgba(16, 21, 31, 0.94)",
              borderColor:
                toast.accent === "emerald"
                  ? "#34D399"
                  : toast.accent === "amber"
                    ? "#F59E0B"
                    : "#38BDF8",
            }}
          >
            <div className="text-[11px] font-bold tracking-wide text-slate-100">
              {toast.title}
            </div>
            <div className="mt-0.5 text-[10.5px] text-slate-300">
              {toast.detail}
            </div>
          </div>
        ) : null}

        {/* In-Game F2 Midnight Slate Controls Menu Modal */}
        {menuOpen ? (
          <div className="absolute inset-0 z-20 flex items-center justify-center p-2.5 sm:p-5">
            <div className="flex h-[92%] w-full max-w-[580px] overflow-hidden rounded-xl border border-sky-400/35 bg-[#10151F]/96 shadow-2xl shadow-black/80 backdrop-blur-md">
              {/* Left Sidebar */}
              <div className="flex w-[132px] shrink-0 flex-col border-r border-[#263248] bg-[#0C111A] p-2.5 sm:w-[156px] sm:p-3">
                <div className="flex items-center gap-2">
                  <Image
                    src="/images/rl-overlay-icon.png"
                    alt="Deenoh's RL Overlay icon"
                    width={26}
                    height={26}
                    className="h-6 w-6 rounded-md sm:h-7 sm:w-7"
                  />
                  <div className="leading-tight">
                    <div className="text-[9px] font-bold tracking-wider text-sky-400">
                      DEENOH&apos;S
                    </div>
                    <div className="text-[11.5px] font-bold text-slate-100">
                      RL Overlay
                    </div>
                  </div>
                </div>

                <div className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/15 px-2 py-0.5 text-[9.5px] font-semibold text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Connected
                </div>

                <div className="my-2.5 h-px bg-[#263248]" />

                <div className="flex flex-col gap-1">
                  {(
                    [
                      { id: "dashboard", label: "Dashboard" },
                      { id: "autosave", label: "Auto-Save" },
                      { id: "hud", label: "HUD" },
                    ] as const
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setMenuTab(t.id)}
                      className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold transition ${
                        menuTab === t.id
                          ? "border border-sky-400/70 bg-sky-400/15 text-sky-300"
                          : "text-slate-400 hover:bg-slate-800/70 hover:text-slate-200"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                <div className="mt-auto">
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    className="w-full cursor-pointer rounded-lg border border-[#263248] bg-[#1C2536] py-1.5 text-[11px] font-medium text-slate-200 transition hover:border-sky-400/60"
                  >
                    Close (F2)
                  </button>
                </div>
              </div>

              {/* Right Pane */}
              <div className="flex min-w-0 flex-1 flex-col overflow-y-auto p-3 text-left sm:p-3.5">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-100">
                    {menuTab === "dashboard"
                      ? "Dashboard"
                      : menuTab === "autosave"
                        ? "Auto-Save & Scrims"
                        : "HUD & Session Modes"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    className="cursor-pointer rounded px-1.5 text-sm text-slate-400 hover:bg-slate-800 hover:text-white"
                    aria-label="Close overlay menu"
                  >
                    ×
                  </button>
                </div>

                {menuTab === "hud" ? (
                  <div className="space-y-2.5">
                    <div className="rounded-xl border border-[#263248] bg-[#171E2C] p-2.5 sm:p-3">
                      <div className="text-[11px] font-semibold text-slate-200">
                        Corner &amp; Scale
                      </div>
                      <div className="mt-2 grid grid-cols-2 gap-1.5">
                        {(
                          [
                            ["top-left", "Top Left"],
                            ["top-right", "Top Right"],
                            ["bottom-left", "Bottom Left"],
                            ["bottom-right", "Bottom Right"],
                          ] as const
                        ).map(([val, lbl]) => (
                          <button
                            key={val}
                            type="button"
                            onClick={() => setCorner(val)}
                            className={`cursor-pointer rounded-lg border px-2 py-1 text-[11px] font-medium transition ${
                              corner === val
                                ? "border-sky-400 bg-sky-400/15 text-sky-300"
                                : "border-[#263248] bg-[#10151F] text-slate-400 hover:text-slate-200"
                            }`}
                          >
                            {lbl}
                          </button>
                        ))}
                      </div>

                      <div className="mt-2.5 space-y-2 text-[11px] text-slate-300">
                        <label className="flex items-center justify-between gap-2">
                          <span>Opacity</span>
                          <input
                            type="range"
                            min={50}
                            max={100}
                            value={opacityPct}
                            onChange={(e) => setOpacityPct(Number(e.target.value))}
                            className="rl-slider w-24 sm:w-28"
                          />
                          <span className="w-8 text-right font-mono text-sky-300">
                            {opacityPct}%
                          </span>
                        </label>
                        <label className="flex items-center justify-between gap-2">
                          <span>Scale</span>
                          <input
                            type="range"
                            min={70}
                            max={150}
                            value={scalePct}
                            onChange={(e) => setScalePct(Number(e.target.value))}
                            className="rl-slider w-24 sm:w-28"
                          />
                          <span className="w-8 text-right font-mono text-sky-300">
                            {scalePct}%
                          </span>
                        </label>
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#263248] bg-[#171E2C] p-2.5 sm:p-3">
                      <div className="text-[11px] font-semibold text-slate-200">
                        Widgets &amp; Session W-L Modes
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-3 text-[11px] text-slate-300">
                        <label className="flex cursor-pointer items-center gap-1.5">
                          <input
                            type="checkbox"
                            checked={showStatusBadge}
                            onChange={(e) => setShowStatusBadge(e.target.checked)}
                            className="accent-sky-400"
                          />
                          Auto-Replay Pill
                        </label>
                        <label className="flex cursor-pointer items-center gap-1.5">
                          <input
                            type="checkbox"
                            checked={showSessionHud}
                            onChange={(e) => setShowSessionHud(e.target.checked)}
                            className="accent-sky-400"
                          />
                          Session W-L Pill
                        </label>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {MODE_LABELS.map((m) => (
                          <button
                            key={m.key}
                            type="button"
                            onClick={() => toggleMode(m.key)}
                            className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold transition ${
                              trackedModes[m.key]
                                ? "border-sky-400 bg-sky-400/15 text-sky-300"
                                : "border-[#263248] bg-[#10151F] text-slate-400"
                            }`}
                          >
                            {m.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : menuTab === "autosave" ? (
                  <div className="space-y-2.5">
                    <div className="rounded-xl border border-[#263248] bg-[#171E2C] p-3">
                      <div className="text-[11px] font-semibold text-slate-200">
                        Sync Timing
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSyncMode("quiet")}
                          className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${
                            syncMode === "quiet"
                              ? "border-sky-400 bg-sky-400/15 text-sky-300"
                              : "border-[#263248] text-slate-400"
                          }`}
                        >
                          Quiet on Exit (Recommended)
                        </button>
                        <button
                          type="button"
                          onClick={() => setSyncMode("after")}
                          className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${
                            syncMode === "after"
                              ? "border-amber-400 bg-amber-400/15 text-amber-300"
                              : "border-[#263248] text-slate-400"
                          }`}
                        >
                          After Match (20s)
                        </button>
                      </div>
                      <p className="mt-1.5 text-[10.5px] text-slate-400">
                        {syncMode === "quiet"
                          ? "Zero Duplicate Login popups while playing. Live W-L still updates after every match."
                          : "Warning: PsyNet allows one active login per Epic account and prompts reconnect in-game."}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#263248] bg-[#171E2C] p-3">
                      <label className="flex cursor-pointer items-center gap-2 text-[11px] font-semibold text-slate-200">
                        <input
                          type="checkbox"
                          checked={scrimEnabled}
                          onChange={(e) => setScrimEnabled(e.target.checked)}
                          className="accent-sky-400"
                        />
                        Esports / Scrim Mode
                      </label>
                      <p className="mt-1 break-all font-mono text-[10px] text-sky-300/90">
                        TAGame\Scrims\2026-12-10_vs_TeamX\19-45_Mannfield_3-2.replay
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <div className="rounded-xl border border-[#263248] bg-[#171E2C] p-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-slate-200">
                          Epic Account &amp; Replay Sync
                        </span>
                        <span className="rounded-full border border-emerald-400/40 bg-emerald-400/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                          Saved Epic Session
                        </span>
                      </div>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            const synced = queuedCount;
                            setQueuedCount(0);
                            showToast({
                              title:
                                synced > 0
                                  ? "REPLAYS SAVED TO DEMOS"
                                  : "REPLAYS UP TO DATE",
                              detail:
                                synced > 0
                                  ? `Saved ${synced} new replay(s) to DemosEpic (0 duplicates).`
                                  : "No pending matches in queue.",
                              accent: synced > 0 ? "emerald" : "sky",
                            });
                          }}
                          className="cursor-pointer rounded-lg bg-sky-400 px-3 py-1 text-[11px] font-bold text-[#090E18] hover:bg-sky-300"
                        >
                          Sync Now
                        </button>
                        <span className="text-[10.5px] text-slate-400">
                          {queuedCount} match(es) queued
                        </span>
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#263248] bg-[#171E2C] p-3">
                      <div className="text-[11px] font-semibold text-slate-200">
                        Current Session
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-sm font-bold">
                        <span className="text-emerald-400">{wins}W</span>
                        <span className="text-slate-500">—</span>
                        <span className="text-rose-400">{losses}L</span>
                        <span className="text-xs font-normal text-slate-300">
                          Ranked 2v2 {currentMmr} (
                          {rankedDelta >= 0 ? `+${rankedDelta}` : rankedDelta})
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : null}

        {/* Bottom-center interactive hint when menu is closed */}
        {!menuOpen ? (
          <div className="pointer-events-none absolute bottom-3 left-1/2 w-max max-w-[92%] -translate-x-1/2 truncate rounded-full border border-white/10 bg-black/55 px-3 py-1 text-[11px] text-slate-300 backdrop-blur-sm">
            Try it — Press{" "}
            <span className="font-mono font-semibold text-sky-300">F2</span> or
            simulate a match below
          </div>
        ) : null}
      </div>

      {/* Quick Simulation Bar */}
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/[0.07] bg-[#0B0B0D] px-3 py-2">
        <span className="font-mono text-[11px] text-zinc-500">
          Simulate match events:
        </span>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => startMatch("ranked", "Ranked 2v2", "DFH Stadium")}
            className="cursor-pointer rounded-md border border-white/[0.09] bg-[#141418] px-2.5 py-1 text-[11px] font-medium text-zinc-200 transition hover:border-sky-400/50 hover:text-white"
          >
            Start Ranked 2v2
          </button>
          <button
            type="button"
            onClick={() => startMatch("private", "Private Match", "Mannfield")}
            className="cursor-pointer rounded-md border border-white/[0.09] bg-[#141418] px-2.5 py-1 text-[11px] font-medium text-zinc-200 transition hover:border-sky-400/50 hover:text-white"
          >
            Start Private Scrim
          </button>
          <button
            type="button"
            onClick={() => finishMatch(true, "Match finished")}
            className="cursor-pointer rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300 transition hover:bg-emerald-500/20"
          >
            Finish Win
          </button>
          <button
            type="button"
            onClick={() => finishMatch(false, "Left match early")}
            className="cursor-pointer rounded-md border border-rose-500/35 bg-rose-500/10 px-2.5 py-1 text-[11px] font-medium text-rose-300 transition hover:bg-rose-500/20"
          >
            Forfeit / Abandon
          </button>
          <button
            type="button"
            onClick={() => finishMatch(false, "Game closed mid-match (Alt+F4)")}
            className="cursor-pointer rounded-md border border-amber-500/35 bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-300 transition hover:bg-amber-500/20"
          >
            Rage Quit (Alt+F4)
          </button>
        </div>
      </div>
    </div>
  );
}
