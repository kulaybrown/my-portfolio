import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { projects } from "../../data/data";

// Pick which projects appear in the hero (by name, in display order).
const FEATURED = [
  "Affiliate World Conferences",
  "D'USSE",
  "CreatorConf",
  "Affiliate World Americas",
  "Aspen Street Lodge",
];

// Short, punchy one-liners for the hero (the full descriptions stay in the Projects section).
const TAGLINES = {
  "Affiliate World Conferences": "Global conference platform, built pixel-perfect in React",
  "D'USSE": "Luxury cognac brand site, custom WordPress theme",
  CreatorConf: "Creator conference landing, built from scratch in Next.js",
  "Affiliate World Americas": "Scaled event pages and modular components",
  "Aspen Street Lodge": "Boutique lodge site, full-stack WordPress build",
};

const featured = FEATURED.map((name) => projects.find((p) => p.name === name)).filter(
  (p) => p && p.img
);

const INTERVAL = 5000;

function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

export default function HeroShowcase() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const reduceMotion = useRef(false);

  useEffect(() => {
    reduceMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion.current) setPlaying(false);
  }, []);

  const go = useCallback((next) => {
    setIndex((i) => (next + featured.length) % featured.length);
    setProgressKey((k) => k + 1);
  }, []);

  const running = playing && !hovered;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => go(index + 1), INTERVAL);
    return () => clearTimeout(t);
  }, [running, index, progressKey, go]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") go(index + 1);
    if (e.key === "ArrowLeft") go(index - 1);
  };

  if (!featured.length) return null;
  const current = featured[index];
  const host = hostOf(current.url);

  return (
    <div className="relative w-full">
      {/* Ambient glow (kept from the original hero) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-12%] z-0 rounded-[60%_40%_55%_45%/50%_60%_40%_55%] bg-[conic-gradient(from_180deg_at_50%_60%,#6d28d9_0deg,#2563eb_90deg,#db2777_200deg,#7c3aed_300deg,#6d28d9_360deg)] opacity-30 blur-[40px] [html[data-theme='dark']_&]:opacity-50"
      />

      {/* Stacked "deck" cards behind the main window for depth */}
      <div
        aria-hidden="true"
        className="absolute inset-x-6 -bottom-3 top-3 z-0 rounded-2xl border border-[var(--line)] bg-[var(--surface)] opacity-70 rotate-[2.5deg] shadow-lg"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-3 -bottom-1.5 top-1.5 z-0 rounded-2xl border border-[var(--line)] bg-[var(--surface)] opacity-90 rotate-[1.2deg]"
      />

      <section
        aria-roledescription="carousel"
        aria-label="Featured projects"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className="relative z-10 rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow-lg)] overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        {/* Browser top bar */}
        <div className="flex items-center gap-3 px-4 py-3 bg-[var(--surface2)] border-b border-[var(--line)]">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-3 h-3 rounded-full bg-red-400/80" />
            <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
            <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
          </div>
          <div className="flex-1 min-w-0 flex items-center gap-2 px-3 py-1 rounded-md bg-[var(--bg)] border border-[var(--line)] text-[11px] text-[var(--text2)]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
            <span className="truncate">{host || "private build"}</span>
          </div>
          <span className="shrink-0 text-[11px] font-mono text-[var(--text2)] tabular-nums">
            {String(index + 1).padStart(2, "0")}
            <span className="opacity-50"> / {String(featured.length).padStart(2, "0")}</span>
          </span>
        </div>

        {/* Slides */}
        <div className="relative aspect-[600/324] bg-black overflow-hidden group">
          {featured.map((p, i) => (
            <img
              key={p.name}
              src={p.img}
              alt={`${p.name} website shown on desktop and mobile`}
              loading={i === 0 ? "eager" : "lazy"}
              aria-hidden={i !== index}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                i === index ? "opacity-100 scale-100" : "opacity-0 scale-[1.04]"
              }`}
            />
          ))}

          {/* "Featured Work" label */}
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-white text-[10px] font-semibold uppercase tracking-wider">
            <span className="relative flex h-1.5 w-1.5">
              <span className={`absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 ${running ? "animate-ping" : ""}`} />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
            </span>
            Featured Work
          </span>

          {/* Prev / next on hover */}
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous project"
            className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white backdrop-blur-md opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity hover:bg-black/70"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next project"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white backdrop-blur-md opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity hover:bg-black/70"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Progress bar */}
          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/15">
            <div
              key={`${index}-${progressKey}`}
              className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-sky-400 origin-left"
              style={{
                animation: `heroShowcaseProgress ${INTERVAL}ms linear forwards`,
                animationPlayState: running ? "running" : "paused",
              }}
            />
          </div>
        </div>

        {/* Project info */}
        <div className="p-5 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div key={current.name} className="min-w-0 animate-[heroShowcaseIn_500ms_ease-out]">
              <h3 className="text-lg font-bold text-[var(--text)] leading-tight">
                {current.name}
              </h3>
              <p className="mt-1 text-sm text-[var(--text2)] leading-snug">
                {TAGLINES[current.name] || current.description}
              </p>
            </div>
            {current.url && (
              <a
                href={current.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors"
              >
                Visit
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {current.tech.map((t) => (
              <span
                key={t}
                className="px-2 py-1 rounded-md border border-[var(--line)] bg-[var(--surface2)] text-[var(--text)] text-[11px] font-medium"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Thumbnail rail */}
          <div className="flex items-center gap-2 pt-4 border-t border-[var(--line)]">
            <div className="flex-1 grid grid-cols-5 gap-2" role="tablist" aria-label="Choose a project">
              {featured.map((p, i) => (
                <button
                  key={p.name}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={p.name}
                  onClick={() => go(i)}
                  className={`relative aspect-[16/10] rounded-md overflow-hidden border-2 transition-all ${
                    i === index
                      ? "border-blue-500 shadow-md shadow-blue-500/25"
                      : "border-transparent opacity-55 hover:opacity-100"
                  }`}
                >
                  <img src={p.img} alt="" className="w-full h-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPlaying((v) => !v)}
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              className="shrink-0 p-2 rounded-md border border-[var(--line)] text-[var(--text2)] hover:text-[var(--text)] hover:border-blue-500 transition-colors"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes heroShowcaseProgress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes heroShowcaseIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) {
          [style*="heroShowcaseProgress"] { animation: none !important; }
        }
      `}</style>
    </div>
  );
}