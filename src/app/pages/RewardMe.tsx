import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router";
import { ArrowLeft, ExternalLink } from "lucide-react";
import DesktopFullCaseStudyEditable from "../../imports/DesktopFullCaseStudyEditable-1/index";

// ─── Design constants ─────────────────────────────────────────────────────────
const DESIGN_WIDTH = 1440;

// Section heights from Figma import:
// Hero 1100 + Overview 900 + Brand strategy 760 + Creative process 1350
// + Logo evolution 900 + Identity system 1000 + Packaging system 1450
// + Applications 1850 + Outcome 880 + Footer 100 = 10290
const DESIGN_HEIGHT = 10290;

const FIGMA_DESIGN_URL =
  "https://www.figma.com/design/Skpow604u1Uv6v2d0ukKIJ/Reward-Me-%E2%80%94-Dog-Treats-Brand-Identity-Case-Study?node-id=0-1";

// Cumulative section start positions within the 1440-wide design
const SECTIONS = {
  top: 0,
  overview: 1100,        // Section / Overview
  process: 2760,         // Section / Creative process  (1100+900+760)
  identity: 5010,        // Section / Identity system   (+1350+900)
  packaging: 6010,       // Section / Packaging system  (+1000)
  applications: 7460,    // Section / Applications      (+1450)
  outcome: 9310,         // Section / Outcome           (+1850)
};

// Nav links (absolute coordinates within the full design)
// All nav buttons live inside SectionHero (top=0), at top=34
const NAV_OVERLAYS = [
  { key: "overview",     section: "overview"     as keyof typeof SECTIONS, left: 780,  top: 34, w: 88,  h: 40 },
  { key: "process",      section: "process"      as keyof typeof SECTIONS, left: 888,  top: 34, w: 78,  h: 40 },
  { key: "identity",     section: "identity"     as keyof typeof SECTIONS, left: 986,  top: 34, w: 76,  h: 40 },
  { key: "packaging",    section: "packaging"    as keyof typeof SECTIONS, left: 1082, top: 34, w: 96,  h: 40 },
  { key: "applications", section: "applications" as keyof typeof SECTIONS, left: 1198, top: 34, w: 118, h: 40 },
];

// Hero CTA buttons (inside SectionHero, absolute top=703)
const BUTTON_OVERLAYS = [
  { key: "explore",   section: "process"   as keyof typeof SECTIONS, left: 75,  top: 703, w: 214, h: 54 },
  { key: "packaging", section: "packaging" as keyof typeof SECTIONS, left: 309, top: 703, w: 218, h: 54 },
];

// "Back to beginning" – inside SectionOutcome (starts at 9310), at top=716, left=1090
const BACK_TO_TOP = { left: 1090, top: 9310 + 716, w: 238, h: 56 };

const NAV_HEIGHT = 48;

export default function RewardMe() {
  const [scale, setScale] = useState(() => window.innerWidth / DESIGN_WIDTH);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    const onResize = () => setScale(window.innerWidth / DESIGN_WIDTH);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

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
      {/* ── Sticky overlay nav bar ────────────────────────────────── */}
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
          background: "rgba(14,10,19,0.92)",
          borderBottom: "1px solid rgba(141,113,161,0.18)",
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
            color: "#bda9cf",
            textDecoration: "none",
            fontSize: 13,
            fontFamily: "'DM Sans', sans-serif",
            letterSpacing: "0.02em",
            transition: "color 0.2s",
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#fef8f3"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "#bda9cf"; }}
        >
          <ArrowLeft size={14} />
          Back to Projects
        </Link>

        <span
          style={{
            color: "#bda9cf",
            fontSize: 10,
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            letterSpacing: "1.3px",
            textTransform: "uppercase",
          }}
        >
          PORTFOLIO / PROJECT 03
        </span>

        <a
          href={FIGMA_DESIGN_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            color: "#f5dc67",
            textDecoration: "none",
            fontSize: 11,
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            letterSpacing: "0.06em",
            border: "1px solid rgba(245,220,103,0.55)",
            borderRadius: 20,
            padding: "5px 14px",
            transition: "background 0.2s",
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(245,220,103,0.12)"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
        >
          View in Figma
          <ExternalLink size={11} />
        </a>
      </div>

      {/* Spacer so content starts below the nav bar */}
      <div style={{ height: NAV_HEIGHT }} />

      {/* ── Scaled design container ────────────────────────────────── */}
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
          {/* ── Actual Figma design (read-only import) ────────────── */}
          <DesktopFullCaseStudyEditable />

          {/* ── Transparent click interceptors ────────────────────── */}

          {/* Nav links (Overview / Process / Identity / Packaging / Applications) */}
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

          {/* "Back to beginning" button in Outcome section */}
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
