import { useEffect, useState, useRef, useCallback } from "react";
import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import DesktopPrototype from "../../imports/DesktopPrototype1440900-1/index";

const DESIGN_WIDTH = 1440;
const NAV_HEIGHT = 56;

// ─── Section heights (px) from Figma ──────────────────────────────────────────
// Section / Hero: 1100 · Overview: 980 · Concept anatomy: 1100 · Process: 1050
// Final mark: 1100 · Applications: 1950 · Visual system: 1100
// Validation & Outcome: 1650 · Learnings: 850 · Footer: 250
const DESIGN_HEIGHT =
  1100 + 980 + 1100 + 1050 + 1100 + 1950 + 1100 + 1650 + 850 + 250; // 11130

// ─── Nav items → section data-names ──────────────────────────────────────────
const NAV_ITEMS = [
  { key: "overview",     label: "Overview",     dataName: "Section / Overview" },
  { key: "concept",      label: "Concept",      dataName: "Section / Concept anatomy" },
  { key: "process",      label: "Process",      dataName: "Section / Process" },
  { key: "applications", label: "Applications", dataName: "Section / Applications" },
  { key: "outcome",      label: "Outcome",      dataName: "Section / Validation & Outcome" },
] as const;

type NavKey = (typeof NAV_ITEMS)[number]["key"];

// Built-in design nav data-name → our key
const DESIGN_NAV_MAP: Record<string, NavKey> = {
  "Nav / Overview":     "overview",
  "Nav / Concept":      "concept",
  "Nav / Process":      "process",
  "Nav / Applications": "applications",
  "Nav / Outcome":      "outcome",
};

export default function IAmETGames() {
  const [scale, setScale] = useState(() => window.innerWidth / DESIGN_WIDTH);
  const [activeKey, setActiveKey] = useState<NavKey | "">("");
  const wrapperRef = useRef<HTMLDivElement>(null);

  // ── Resize ────────────────────────────────────────────────────────────────
  useEffect(() => {
    window.scrollTo({ top: 0 });
    const onResize = () => setScale(window.innerWidth / DESIGN_WIDTH);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // ── Scroll-spy ───────────────────────────────────────────────────────────
  useEffect(() => {
    const onScroll = () => {
      if (!wrapperRef.current) return;
      const threshold = window.scrollY + NAV_HEIGHT + 80;
      for (const item of [...NAV_ITEMS].reverse()) {
        const el = wrapperRef.current.querySelector(
          `[data-name="${item.dataName}"]`,
        ) as HTMLElement | null;
        if (el && NAV_HEIGHT + el.offsetTop * scale <= threshold) {
          setActiveKey(item.key);
          return;
        }
      }
      setActiveKey("");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [scale]);

  // ── Scroll to section by data-name ───────────────────────────────────────
  const scrollToSection = useCallback(
    (dataName: string) => {
      const el = wrapperRef.current?.querySelector(
        `[data-name="${dataName}"]`,
      ) as HTMLElement | null;
      if (!el) return;
      window.scrollTo({ top: NAV_HEIGHT + el.offsetTop * scale, behavior: "smooth" });
    },
    [scale],
  );

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // ── Event delegation — intercept design's built-in buttons ────────────────
  const handleDesignClick = useCallback(
    (e: React.MouseEvent) => {
      const t = e.target as Element;

      // "Back to top" button in the footer
      if (t.closest('[data-name="Button / Back to top"]')) {
        e.preventDefault();
        scrollToTop();
        return;
      }

      // Built-in nav buttons (NavigationSticky)
      for (const [navDataName, key] of Object.entries(DESIGN_NAV_MAP)) {
        if (t.closest(`[data-name="${navDataName}"]`)) {
          const item = NAV_ITEMS.find(n => n.key === key);
          if (item) scrollToSection(item.dataName);
          return;
        }
      }

      // "Explore the games" CTA — already an <a target="_blank"> in the design;
      // allow the browser's default so the external PDF opens naturally.
    },
    [scrollToSection, scrollToTop],
  );

  return (
    <>
      {/* ── Fixed overlay nav ──────────────────────────────────────────────── */}
      <nav
        aria-label="Case study navigation"
        style={{
          position: "fixed",
          inset: "0 0 auto 0",
          zIndex: 9999,
          height: NAV_HEIGHT,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 28px",
          background: "rgba(248,245,239,0.97)",
          borderBottom: "1px solid rgba(231,224,212,0.85)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
        }}
      >
        {/* Back link */}
        <Link
          to="/#projects"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 7,
            color: "#1d2630",
            textDecoration: "none",
            fontSize: 12,
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 600,
            letterSpacing: "0.04em",
            opacity: 0.65,
            transition: "opacity 0.2s",
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "0.65"; }}
        >
          <ArrowLeft size={13} />
          Back to Projects
        </Link>

        {/* Centre label */}
        <span
          aria-hidden
          style={{
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
            color: "#1d2630",
            fontSize: 10,
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            letterSpacing: "1.32px",
            textTransform: "uppercase",
            userSelect: "none",
          }}
        >
          PORTFOLIO / PROCREATE
        </span>

        {/* Section nav */}
        <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
          {NAV_ITEMS.map(({ key, label, dataName }) => {
            const isActive = activeKey === key;
            return (
              <button
                key={key}
                onClick={() => scrollToSection(dataName)}
                aria-current={isActive ? "true" : undefined}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "5px 0",
                  color: isActive ? "#1d2630" : "#1d2630cc",
                  fontSize: 12,
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: isActive ? 600 : 500,
                  letterSpacing: "0.02em",
                  borderBottom: isActive ? `1.5px solid #e8b638` : "1.5px solid transparent",
                  transition: "color 0.18s, border-color 0.18s",
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#1d2630"; }}
                onMouseLeave={e => {
                  if (activeKey !== key)
                    (e.currentTarget as HTMLElement).style.color = "#1d2630cc";
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Spacer below fixed nav */}
      <div style={{ height: NAV_HEIGHT }} />

      {/* ── Scaled design container ────────────────────────────────────────── */}
      <div
        style={{
          width: "100%",
          height: DESIGN_HEIGHT * scale,
          overflow: "hidden",
        }}
      >
        <div
          ref={wrapperRef}
          onClick={handleDesignClick}
          style={{
            width: DESIGN_WIDTH,
            height: DESIGN_HEIGHT,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            position: "relative",
          }}
        >
          <DesktopPrototype />
        </div>
      </div>
    </>
  );
}
