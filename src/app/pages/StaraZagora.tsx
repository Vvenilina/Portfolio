import { useEffect, useState, useRef, useCallback } from "react";
import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import DesktopPrototype from "../../imports/DesktopPrototype1440900/index";

const DESIGN_WIDTH = 1440;
const NAV_HEIGHT = 56; // height of our fixed overlay nav, in viewport px

// ─── Section map ─────────────────────────────────────────────────────────────
// Maps nav labels to their Figma data-name section targets
const NAV_ITEMS = [
  { key: "overview", label: "Overview", dataName: "Section / Overview" },
  { key: "process",  label: "Process",  dataName: "Section / Process" },
  { key: "concepts", label: "Concepts", dataName: "Section / Concepts overview" },
  { key: "system",   label: "System",   dataName: "Section / Identity system" },
  { key: "outcome",  label: "Outcome",  dataName: "Section / Outcome" },
] as const;

type NavKey = (typeof NAV_ITEMS)[number]["key"];

// ─── Concept card → section mapping ─────────────────────────────────────────
const CONCEPT_MAP: Array<{ trigger: string; destination: string }> = [
  { trigger: "Concept index / 01 — Embrace", destination: "Section / Concept 01 — Embrace" },
  { trigger: "CTA / Explore Embrace",        destination: "Section / Concept 01 — Embrace" },
  { trigger: "Concept index / 02 — Bloom",   destination: "Section / Concept 02 — Bloom" },
  { trigger: "CTA / Explore Bloom",          destination: "Section / Concept 02 — Bloom" },
  { trigger: "Concept index / 03 — Landmark",destination: "Section / Concept 03 — Landmark" },
  { trigger: "CTA / Explore Landmark",       destination: "Section / Concept 03 — Landmark" },
];

// Built-in nav button data-name → NAV_ITEMS key
const DESIGN_NAV_MAP: Record<string, NavKey> = {
  "Nav / Overview": "overview",
  "Nav / Process":  "process",
  "Nav / Concepts": "concepts",
  "Nav / System":   "system",
  "Nav / Outcome":  "outcome",
};

export default function StaraZagora() {
  const [scale, setScale] = useState(() => window.innerWidth / DESIGN_WIDTH);
  const [designHeight, setDesignHeight] = useState(14000);
  const [activeKey, setActiveKey] = useState<NavKey | "">("");
  const wrapperRef = useRef<HTMLDivElement>(null);

  // ── Resize handler ──────────────────────────────────────────────────────
  useEffect(() => {
    window.scrollTo({ top: 0 });
    const onResize = () => setScale(window.innerWidth / DESIGN_WIDTH);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // ── Measure actual rendered height of the flex-col design ───────────────
  useEffect(() => {
    if (!wrapperRef.current) return;
    const getInner = () =>
      wrapperRef.current?.querySelector(
        '[data-name="Desktop / Full Case Study — Editable"]',
      ) as HTMLElement | null;

    const measure = () => {
      const inner = getInner();
      if (inner) setDesignHeight(inner.offsetHeight);
    };

    const timer = setTimeout(measure, 60);
    const ro = new ResizeObserver(measure);
    const inner = getInner();
    if (inner) ro.observe(inner);
    return () => { clearTimeout(timer); ro.disconnect(); };
  }, []);

  // ── Scroll-spy: track which section is currently in view ───────────────
  useEffect(() => {
    const onScroll = () => {
      if (!wrapperRef.current) return;
      // Work from bottom to top — first match wins
      const reversed = [...NAV_ITEMS].reverse();
      const threshold = window.scrollY + NAV_HEIGHT + 80;
      for (const item of reversed) {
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

  // ── Scroll to a section by its data-name ────────────────────────────────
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

  // ── Scroll to top ────────────────────────────────────────────────────────
  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // ── Event delegation — intercepts all built-in design button clicks ─────
  const handleDesignClick = useCallback(
    (e: React.MouseEvent) => {
      const t = e.target as Element;

      // Back to top
      if (t.closest('[data-name="Footer / Back to top"]')) {
        e.preventDefault();
        scrollToTop();
        return;
      }

      // Built-in nav buttons (NavigationSticky inside DesktopPrototype)
      for (const [navDataName, key] of Object.entries(DESIGN_NAV_MAP)) {
        if (t.closest(`[data-name="${navDataName}"]`)) {
          const item = NAV_ITEMS.find(n => n.key === key);
          if (item) scrollToSection(item.dataName);
          return;
        }
      }

      // "Explore concept" cards & CTAs → each scrolls to its own direction
      for (const { trigger, destination } of CONCEPT_MAP) {
        if (t.closest(`[data-name="${trigger}"]`)) {
          e.preventDefault();
          scrollToSection(destination);
          return;
        }
      }
    },
    [scrollToSection, scrollToTop],
  );

  return (
    <>
      {/* ── Fixed overlay nav ────────────────────────────────────────────── */}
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
          background: "rgba(248,245,238,0.97)",
          borderBottom: "1px solid rgba(231,224,212,0.85)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
        }}
      >
        {/* Back to portfolio */}
        <Link
          to="/#projects"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 7,
            color: "#4B9D75",
            textDecoration: "none",
            fontSize: 12,
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 600,
            letterSpacing: "0.04em",
            transition: "color 0.2s",
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#123f29"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "#4B9D75"; }}
        >
          <ArrowLeft size={13} />
          Back to Projects
        </Link>

        {/* Portfolio / project label */}
        <span
          aria-hidden
          style={{
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
            color: "#123f29",
            fontSize: 10,
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            letterSpacing: "1.32px",
            textTransform: "uppercase",
            userSelect: "none",
          }}
        >
          PORTFOLIO / PROJECT 01
        </span>

        {/* Section nav links */}
        <div
          role="list"
          style={{ display: "flex", alignItems: "center", gap: 26 }}
        >
          {NAV_ITEMS.map(({ key, label, dataName }) => {
            const isActive = activeKey === key;
            return (
              <button
                key={key}
                role="listitem"
                onClick={() => scrollToSection(dataName)}
                aria-current={isActive ? "true" : undefined}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "5px 0",
                  color: isActive ? "#123f29" : "#2b3631",
                  fontSize: 12,
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: isActive ? 600 : 500,
                  letterSpacing: "0.02em",
                  borderBottom: isActive ? "1.5px solid #123f29" : "1.5px solid transparent",
                  transition: "color 0.18s, border-color 0.18s",
                }}
                onMouseEnter={e => {
                  if (!isActive) (e.currentTarget as HTMLElement).style.color = "#123f29";
                }}
                onMouseLeave={e => {
                  if (!isActive) (e.currentTarget as HTMLElement).style.color = "#2b3631";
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

      {/* ── Scaled design container ──────────────────────────────────────── */}
      <div
        style={{
          width: "100%",
          height: designHeight * scale,
          overflow: "hidden",
        }}
      >
        <div
          ref={wrapperRef}
          onClick={handleDesignClick}
          style={{
            width: DESIGN_WIDTH,
            height: designHeight,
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
