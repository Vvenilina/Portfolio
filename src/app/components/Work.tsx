import { useState } from "react";
import type { ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { SectionLabel } from "./Reveal";
import cubaCoverImg from "../../imports/DesktopFullCaseStudyEditable/0effacd72401608f4743bbe745a61df83bb8c639.png";
import rewardMeCoverImg from "../../imports/DesktopFullCaseStudyEditable-1/8f64633e1d9da1af77e64f2685492f50882694a2.png";
import staraZagoraCoverImg from "../../imports/DesktopPrototype1440900/f5bbe9763d3974933fc78645e1f7c20741de6faf.png";
import iAmETGamesCoverImg from "../../imports/DesktopPrototype1440900-1/0c0a215899a4e3f64c03a6a626c4e6720116d595.png";

type SoftwareKey =
  | "fresco"
  | "illustrator"
  | "photoshop"
  | "procreate"
  | "canva"
  | "lightroom"
  | "figma";

// Official application icons provided as image assets.
import frescoIcon from "../../imports/image-1.png";
import illustratorIcon from "../../imports/image-2.png";
import photoshopIcon from "../../imports/image-3.png";
import procreateIcon from "../../imports/image-4.png";
import figmaIcon from "../../imports/image-6.png";
import canvaIcon from "../../imports/2626920428929_ded71cede30218d21d45_512.png";
import lightroomIcon from "../../imports/adobe-lightroom-cc-icon-app-logo-editable-transparent-background-premium-social-media-design-for-digital-download-free-png.png";

// each icon fills its badge tile, matching the Figma badge style.
// some assets ship with transparent padding — `zoom` scales them up so the
// logo reaches the tile edges like the others.
function SoftwareIcon({ src, name, zoom = 1 }: { src: string; name: string; zoom?: number }) {
  return (
    <ImageWithFallback
      src={src}
      alt={`${name} logo`}
      className="h-full w-full object-cover"
      style={{ transform: `scale(${zoom})` }}
    />
  );
}

// exact software row from the wireframe, in the same order
const software: {
  key: SoftwareKey;
  name: string;
  mark: string;
  gradient: string;
  icon?: ReactNode;
}[] = [
  { key: "fresco", name: "Fresco", mark: "Fr", gradient: "from-[#ff5c8a] to-[#f9a825]", icon: <SoftwareIcon src={frescoIcon} name="Fresco" /> },
  { key: "illustrator", name: "Illustrator", mark: "Ai", gradient: "from-[#ff9a00] to-[#8b3a00]", icon: <SoftwareIcon src={illustratorIcon} name="Illustrator" /> },
  { key: "photoshop", name: "Photoshop", mark: "Ps", gradient: "from-[#31a8ff] to-[#001e36]", icon: <SoftwareIcon src={photoshopIcon} name="Photoshop" /> },
  { key: "procreate", name: "Procreate", mark: "Pr", gradient: "from-[#ff6b6b] to-[#ffd93d]", icon: <SoftwareIcon src={procreateIcon} name="Procreate" /> },
  { key: "canva", name: "Canva", mark: "Cv", gradient: "from-[#00c4cc] to-[#7d2ae8]", icon: <SoftwareIcon src={canvaIcon} name="Canva" /> },
  { key: "lightroom", name: "Lightroom", mark: "Lr", gradient: "from-[#4fc3f7] to-[#0d1b4c]", icon: <SoftwareIcon src={lightroomIcon} name="Lightroom" zoom={1.85} /> },
  { key: "figma", name: "Figma", mark: "Fig", gradient: "from-[#2c2c2c] to-[#0d0d0d]", icon: <SoftwareIcon src={figmaIcon} name="Figma" zoom={1.3} /> },
];

const projects: {
  id: string;
  software: SoftwareKey;
  img: string | typeof cubaCoverImg;
  title?: string;
  category?: string;
  slug?: string;
}[] = [
  { id: "p1", software: "fresco", img: "https://images.unsplash.com/photo-1655834648155-f7a98ff3c49d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" },
  {
    id: "p2",
    software: "illustrator",
    img: staraZagoraCoverImg,
    title: "Stara Zagora 2032",
    category: "Brand Identity",
    slug: "/projects/stara-zagora-2032",
  },
  {
    id: "p3",
    software: "photoshop",
    img: rewardMeCoverImg,
    title: "Reward Me",
    category: "Brand Identity",
    slug: "/projects/reward-me",
  },
  {
    id: "p4",
    software: "procreate",
    img: iAmETGamesCoverImg,
    title: "IMET Games",
    category: "Logo Design",
    slug: "/projects/i-am-et-games",
  },
  {
    id: "p5",
    software: "canva",
    img: cubaCoverImg,
    title: "Cuba: Near and Far",
    category: "Canva Case Study",
    slug: "/projects/cuba-near-and-far",
  },
  { id: "p6", software: "lightroom", img: "https://images.unsplash.com/photo-1559310589-2673bfe16970?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" },
  { id: "p7", software: "figma", img: "https://images.unsplash.com/photo-1541462608143-67571c6738dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" },
];

const nameOf = (k: SoftwareKey) => software.find((s) => s.key === k)!.name;
const iconOf = (k: SoftwareKey) => software.find((s) => s.key === k)!.icon;
const markOf = (k: SoftwareKey) => software.find((s) => s.key === k)!.mark;

export function Work() {
  const [active, setActive] = useState<SoftwareKey | null>(null);
  const [hovered, setHovered] = useState<SoftwareKey | null>(null);

  const filtered = active ? projects.filter((p) => p.software === active) : projects;

  return (
    <section id="projects" className="relative px-6 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <SectionLabel>Projects</SectionLabel>
          <p className="-mt-6 mb-10 max-w-xl text-[15px] text-[var(--brand-text-muted)]">
            Pick a program I work with to explore the projects I created with it.
          </p>
        </div>

        {/* Software selector — centred and connected directly to the projects below */}
        <div
          className="mx-auto mb-14 flex max-w-4xl flex-wrap justify-center gap-6 sm:gap-9"
          onMouseLeave={() => setHovered(null)}
        >
          {software.map((s) => {
            const isActive = active === s.key;
            const dimmed = hovered !== null && hovered !== s.key;
            return (
              <motion.button
                key={s.key}
                onMouseEnter={() => setHovered(s.key)}
                onClick={() => setActive(isActive ? null : s.key)}
                animate={{
                  scale: hovered === s.key ? 1.18 : dimmed ? 0.9 : 1,
                  opacity: dimmed ? 0.5 : 1,
                  y: isActive ? -4 : 0,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex shrink-0 flex-col items-center gap-2.5"
                aria-pressed={isActive}
              >
                <span
                  className={`grid h-[72px] w-[72px] place-items-center overflow-hidden rounded-2xl text-[20px] font-bold text-white shadow-lg transition-shadow duration-300 ${
                    s.icon ? "" : `bg-gradient-to-br ${s.gradient}`
                  } ${
                    isActive
                      ? "ring-2 ring-[var(--brand-accent)] ring-offset-2 ring-offset-[var(--brand-bg)]"
                      : "ring-1 ring-white/10"
                  }`}
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {s.icon ?? s.mark}
                </span>
                <span
                  className={`whitespace-nowrap text-[12px] transition-colors duration-300 ${
                    isActive ? "text-[var(--brand-accent)]" : "text-[var(--brand-text-muted)]"
                  }`}
                >
                  {s.name}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* active filter pill sits between the selector and the results, tying them together */}
        <div className="mb-8 flex justify-center">
          <AnimatePresence mode="wait">
            {active ? (
              <motion.button
                key="clear"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                onClick={() => setActive(null)}
                className="rounded-full border border-[var(--brand-accent)]/50 bg-[var(--brand-accent)]/10 px-4 py-1.5 text-[13px] text-[var(--brand-accent)] transition-colors hover:bg-[var(--brand-accent)]/20"
              >
                Showing {nameOf(active)} projects · Clear ✕
              </motion.button>
            ) : (
              <motion.span
                key="all"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-[13px] uppercase tracking-[0.25em] text-[var(--brand-text-muted)]"
              >
                All Work
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, idx) => {
              // center the last card when it sits alone in the final row
              const loneOnLg = idx === filtered.length - 1 && filtered.length % 3 === 1;
              return (
              <motion.article
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative overflow-hidden rounded-2xl border border-[var(--brand-border)] bg-white/[0.02] transition-colors duration-500 hover:border-[var(--brand-primary)]/50 ${
                  loneOnLg ? "lg:col-start-2" : ""
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <ImageWithFallback
                    src={p.img}
                    alt="Project preview"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--brand-bg)] via-transparent to-transparent opacity-70" />
                  <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-[rgba(24,20,33,0.7)] py-1 pl-1.5 pr-3 text-[12px] text-[var(--brand-accent)] backdrop-blur-sm">
                    <span className="grid h-5 w-5 place-items-center overflow-hidden rounded-md [&_svg]:h-4 [&_svg]:w-4">
                      {iconOf(p.software) ?? (
                        <span className="text-[9px] font-bold text-white">
                          {markOf(p.software)}
                        </span>
                      )}
                    </span>
                    {nameOf(p.software)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 p-5">
                  <div className="min-w-0">
                    {p.category && (
                      <p className="mb-0.5 text-[11px] uppercase tracking-[0.22em] text-[var(--brand-accent)]">
                        {p.category}
                      </p>
                    )}
                    <h3
                      className="text-[18px] text-[var(--brand-text)]"
                      style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 500 }}
                    >
                      {p.title ?? "Name of project"}
                    </h3>
                  </div>
                  {p.slug ? (
                    <Link
                      to={p.slug}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--brand-primary)]/60 px-4 py-1.5 text-[13px] italic text-[var(--brand-primary-soft)] transition-all duration-300 group-hover:bg-[var(--brand-primary)] group-hover:text-white"
                    >
                      Dive in
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  ) : (
                    <a
                      href="#"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--brand-primary)]/60 px-4 py-1.5 text-[13px] italic text-[var(--brand-primary-soft)] transition-all duration-300 group-hover:bg-[var(--brand-primary)] group-hover:text-white"
                    >
                      Dive in
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
