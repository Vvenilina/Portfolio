import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router";
import { ArrowLeft, ExternalLink } from "lucide-react";
import DesktopFullCaseStudyEditable from "../../imports/DesktopFullCaseStudyEditable/index";

// ─── Design constants (matches Figma frame exactly) ───────────────────────────
const DESIGN_WIDTH = 1440;
const DESIGN_HEIGHT = 12132; // footer top 12040 + footer height 92

const PROTOTYPE_URL =
  "https://www.figma.com/proto/hNNrrWKX9n0HPmWfhObQBx/Cuba-%E2%80%94-Close-and-Far-Away-%7C-Canva-Case-Study?node-id=0-1&t=Xf6AeGYv1cydB9aT-1";

// Absolute top positions (px) of each section within the 1440-wide design
const SECTIONS = {
  top: 0,
  overview: 1120,   // 01 · The Brief
  story: 1980,      // 02 · Narrative Architecture
  process: 2840,    // 03 · The Making
  slides: 3660,     // 04 · Presentation Mockups → first deck slide
  geography: 4740,  // 05 · Chapter One
  ecology: 6240,    // 06 · Chapter Two
  tourism: 7740,    // 07 · Chapter Three
  closing: 9240,    // 08 · Closing
  system: 10060,    // 09 · Visual System
  outcome: 11060,   // 10 · Outcome
};

// Nav links are inside Navigation (absolute left 130, top 36 within SectionHero)
// Each NavLink has its own left / top relative to Navigation
const NAV_OVERLAYS = [
  { key: "overview", section: "overview" as keyof typeof SECTIONS, left: 130 + 700, top: 36 + 8, w: 72, h: 36 },
  { key: "story",    section: "story"    as keyof typeof SECTIONS, left: 130 + 790, top: 36 + 8, w: 72, h: 36 },
  { key: "slides",   section: "slides"   as keyof typeof SECTIONS, left: 130 + 858, top: 36 + 8, w: 72, h: 36 },
  { key: "system",   section: "system"   as keyof typeof SECTIONS, left: 130 + 930, top: 36 + 8, w: 72, h: 36 },
  { key: "outcome",  section: "outcome"  as keyof typeof SECTIONS, left: 130 + 1010, top: 36 + 8, w: 72, h: 36 },
];

// Hero CTAs – HeroCopy at left 130, top 190; buttons within HeroCopy at top 398
const BUTTON_OVERLAYS = [
  { key: "explore", section: "slides"  as keyof typeof SECTIONS, left: 130 + 0,   top: 190 + 398, w: 206, h: 50 },
  { key: "process", section: "process" as keyof typeof SECTIONS, left: 130 + 220, top: 190 + 398, w: 185, h: 50 },
];

// Story chapter tiles – SectionStory top 1980; tiles at top 492 within
const CHAPTER_OVERLAYS = [
  { key: "ch1", section: "geography" as keyof typeof SECTIONS, left: 130, top: 1980 + 492, w: 382, h: 254 },
  { key: "ch2", section: "ecology"   as keyof typeof SECTIONS, left: 528, top: 1980 + 492, w: 382, h: 254 },
  { key: "ch3", section: "tourism"   as keyof typeof SECTIONS, left: 926, top: 1980 + 492, w: 382, h: 254 },
];

// "Back to the beginning" – SectionOutcome top 11060; button at left 130, top 822 within
const BACK_TO_TOP = { left: 130, top: 11060 + 822, w: 220, h: 50 };

const NAV_HEIGHT = 48;

export default function CubaCaseStudy() {
  const [scale, setScale] = useState(() => window.innerWidth / DESIGN_WIDTH);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    const onResize = () => setScale(window.innerWidth / DESIGN_WIDTH);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Scroll so the target design-px offset sits just below the sticky nav
  const scrollToSection = useCallback(
    (key: keyof typeof SECTIONS) => {
      const designTop = SECTIONS[key];
      window.scrollTo({
        top: NAV_HEIGHT + designTop * scale,
        behavior: "smooth",
      });
    },
    [scale],
  );

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      {/* ── Sticky overlay nav bar ──────────────────────────────── */}
      <div
        style={{
          position: "fixed",
          inset: "0 0 auto 0",
          zIndex: 9999,
          height: NAV_HEIGHT,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 24px",
          background: "rgba(24,20,33,0.92)",
          borderBottom: "1px solid rgba(245,242,255,0.1)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
        }}
      >
        <Link
          to="/#projects"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            color: "#BDB5D0",
            textDecoration: "none",
            fontSize: 13,
            fontFamily: "'DM Sans', sans-serif",
            letterSpacing: "0.02em",
            transition: "color 0.2s",
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#F5F2FF"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "#BDB5D0"; }}
        >
          <ArrowLeft size={14} />
          Back to Projects
        </Link>

        <span
          style={{
            color: "#BDB5D0",
            fontSize: 10,
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            letterSpacing: "1.3px",
            textTransform: "uppercase",
          }}
        >
          PORTFOLIO / PROJECT 02
        </span>

        <a
          href={PROTOTYPE_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            color: "#E0B24F",
            textDecoration: "none",
            fontSize: 11,
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            letterSpacing: "0.06em",
            border: "1px solid rgba(224,178,79,0.55)",
            borderRadius: 20,
            padding: "5px 14px",
            transition: "background 0.2s",
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(224,178,79,0.12)"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
        >
          View prototype
          <ExternalLink size={11} />
        </a>
      </div>

      {/* Spacer so content starts below the nav bar */}
      <div style={{ height: NAV_HEIGHT }} />

      {/* ── Scaled design container ──────────────────────────────── */}
      {/*
        The inner div is exactly DESIGN_WIDTH × DESIGN_HEIGHT px — matching
        the Figma frame dimensions — scaled to fill the viewport width.
        The outer div drives the document scroll height correctly.
      */}
      <div
        style={{
          width: "100%",
          height: DESIGN_HEIGHT * scale,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: DESIGN_WIDTH,
            height: DESIGN_HEIGHT,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            position: "relative",
          }}
        >
          {/* ── Actual Figma design (read-only import) ──────────── */}
          <DesktopFullCaseStudyEditable />

          {/* ── Transparent click interceptors ──────────────────── */}

          {/* Nav links (Overview / Story / Slides / System / Outcome) */}
          {NAV_OVERLAYS.map(o => (
            <div
              key={o.key}
              onClick={() => scrollToSection(o.section)}
              style={{
                position: "absolute",
                left: o.left,
                top: o.top,
                width: o.w,
                height: o.h,
                cursor: "pointer",
                zIndex: 200,
              }}
            />
          ))}

          {/* Hero CTA buttons */}
          {BUTTON_OVERLAYS.map(o => (
            <div
              key={o.key}
              onClick={() => scrollToSection(o.section)}
              style={{
                position: "absolute",
                left: o.left,
                top: o.top,
                width: o.w,
                height: o.h,
                cursor: "pointer",
                zIndex: 200,
              }}
            />
          ))}

          {/* Story chapter tiles */}
          {CHAPTER_OVERLAYS.map(o => (
            <div
              key={o.key}
              onClick={() => scrollToSection(o.section)}
              style={{
                position: "absolute",
                left: o.left,
                top: o.top,
                width: o.w,
                height: o.h,
                cursor: "pointer",
                zIndex: 200,
              }}
            />
          ))}

          {/* "Back to the beginning" button in Outcome section */}
          <div
            onClick={scrollToTop}
            style={{
              position: "absolute",
              left: BACK_TO_TOP.left,
              top: BACK_TO_TOP.top,
              width: BACK_TO_TOP.w,
              height: BACK_TO_TOP.h,
              cursor: "pointer",
              zIndex: 200,
            }}
          />
        </div>
      </div>
    </>
  );
}
