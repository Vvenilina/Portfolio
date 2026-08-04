import { useState } from "react";
import { motion } from "motion/react";
import {
  Lightbulb,
  Users2,
  Repeat,
  MessageCircle,
  BookOpen,
  Eye,
  GraduationCap,
} from "lucide-react";
import { Reveal, SectionLabel } from "./Reveal";
import { CTAButton } from "./CTAButton";

type Skill = {
  icon: typeof Lightbulb;
  label: string;
  value: number; // 0 - 100
};

const skills: Skill[] = [
  { icon: Lightbulb, label: "Problem solving", value: 90 },
  { icon: Users2, label: "Teamwork", value: 85 },
  { icon: Repeat, label: "Adaptability", value: 80 },
  { icon: MessageCircle, label: "Communication", value: 88 },
  { icon: BookOpen, label: "Storytelling", value: 82 },
  { icon: Eye, label: "Visual Sense", value: 95 },
];

const education = [
  {
    period: "4 years",
    school:
      'Professional High School of Computer Science and Mathematical Analysis "Prof. Minko Balkanski"',
    specialization: "Computer Graphics",
    tags: [
      "History of Art",
      "Graphic Techniques",
      "Painting",
      "Graphic Design & Advertising",
      "Drawing",
      "Typography",
      "Brand Identity",
    ],
  },
  {
    period: "2 years",
    school: "SoftUni",
    specialization: "UX/UI Design",
    tags: ["UX/UI Design", "UX/UI Fundamentals", "UI Design Advanced", "Design Basics"],
  },
];

// --- radar diagram geometry ---
const SIZE = 300;
const C = SIZE / 2;
const R = 108;

const pointFor = (index: number, fraction: number) => {
  const angle = (-90 + index * (360 / skills.length)) * (Math.PI / 180);
  return {
    x: C + Math.cos(angle) * R * fraction,
    y: C + Math.sin(angle) * R * fraction,
  };
};

function SkillDiagram({
  active,
  setActive,
}: {
  active: number | null;
  setActive: (i: number | null) => void;
}) {
  // outer ring guides
  const rings = [0.33, 0.66, 1];
  // filled polygon following each skill value (or emphasised when one is active)
  const polygon = skills
    .map((s, i) => {
      const frac =
        active === null ? s.value / 100 : active === i ? s.value / 100 : 0.28;
      const p = pointFor(i, frac);
      return `${p.x},${p.y}`;
    })
    .join(" ");

  return (
    <div className="relative mx-auto w-full max-w-[320px]">
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="w-full overflow-visible">
        <defs>
          <linearGradient id="skillFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--brand-primary-soft)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--brand-primary)" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id="skillStroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--brand-primary-soft)" />
            <stop offset="100%" stopColor="var(--brand-primary)" />
          </linearGradient>
        </defs>

        {/* guide rings */}
        {rings.map((r) => (
          <polygon
            key={r}
            points={skills
              .map((_, i) => {
                const p = pointFor(i, r);
                return `${p.x},${p.y}`;
              })
              .join(" ")}
            fill="none"
            stroke="var(--brand-border)"
            strokeWidth={1}
          />
        ))}

        {/* spokes */}
        {skills.map((_, i) => {
          const p = pointFor(i, 1);
          return (
            <line
              key={i}
              x1={C}
              y1={C}
              x2={p.x}
              y2={p.y}
              stroke="var(--brand-border)"
              strokeWidth={1}
            />
          );
        })}

        {/* filled skill polygon */}
        <motion.polygon
          animate={{ points: polygon }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
          points={polygon}
          fill="url(#skillFill)"
          stroke="url(#skillStroke)"
          strokeWidth={2}
          style={{ filter: "drop-shadow(0 0 18px rgba(124,103,217,0.45))" }}
        />

        {/* interactive nodes */}
        {skills.map((s, i) => {
          const p = pointFor(i, s.value / 100);
          const isActive = active === i;
          return (
            <circle
              key={s.label}
              cx={p.x}
              cy={p.y}
              r={isActive ? 7 : 4.5}
              fill={isActive ? "var(--brand-accent)" : "var(--brand-primary-soft)"}
              stroke="var(--brand-bg)"
              strokeWidth={2}
              className="cursor-pointer transition-all duration-300"
              onMouseEnter={() => setActive(i)}
            />
          );
        })}
      </svg>

      {/* labels positioned around the diagram */}
      {skills.map((s, i) => {
        const p = pointFor(i, 1.34);
        const isActive = active === i;
        return (
          <button
            key={s.label}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            style={{
              left: `${(p.x / SIZE) * 100}%`,
              top: `${(p.y / SIZE) * 100}%`,
            }}
            className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] transition-all duration-300 ${
              isActive
                ? "border-[var(--brand-accent)]/60 bg-[var(--brand-accent)]/10 text-[var(--brand-accent)]"
                : "border-[var(--brand-border)] bg-white/[0.03] text-[var(--brand-text-muted)]"
            }`}
          >
            <s.icon style={{ width: 13, height: 13 }} />
            {s.label}
          </button>
        );
      })}
    </div>
  );
}

export function SkillsEducation() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="skills" className="relative px-6 py-16 sm:px-10 sm:py-20">
      {/* Skills & Education kept side by side on the same horizontal level */}
      <div className="mx-auto grid max-w-6xl items-stretch gap-6 lg:grid-cols-2">
        {/* Skills — radial diagram + gradient bars */}
        <div
          className="rounded-3xl border border-[var(--brand-border)] bg-white/[0.02] p-6 sm:p-8"
          onMouseLeave={() => setActive(null)}
        >
          <SectionLabel>Skills</SectionLabel>

          <div className="py-4">
            <SkillDiagram active={active} setActive={setActive} />
          </div>

          {/* premium gradient skill bars (Version 1) */}
          <div className="mt-6 space-y-3.5">
            {skills.map((s, i) => {
              const isActive = active === i;
              return (
                <div
                  key={s.label}
                  onMouseEnter={() => setActive(i)}
                  className="cursor-pointer"
                >
                  <div className="mb-1.5 flex items-center justify-between">
                    <span
                      className={`flex items-center gap-2 text-[13px] transition-colors duration-300 ${
                        isActive ? "text-[var(--brand-text)]" : "text-[var(--brand-text-muted)]"
                      }`}
                    >
                      <s.icon style={{ width: 15, height: 15 }} />
                      {s.label}
                    </span>
                    <span
                      className={`text-[12px] transition-colors duration-300 ${
                        isActive ? "text-[var(--brand-accent)]" : "text-[var(--brand-text-muted)]"
                      }`}
                    >
                      {s.value}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.05]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                      className={`h-full rounded-full bg-gradient-to-r transition-all duration-300 ${
                        isActive
                          ? "from-[var(--brand-accent)] to-[var(--brand-primary-soft)]"
                          : "from-[var(--brand-primary)] to-[var(--brand-primary-soft)]"
                      }`}
                      style={{
                        boxShadow: isActive
                          ? "0 0 16px rgba(224,178,79,0.5)"
                          : "0 0 12px rgba(124,103,217,0.45)",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Education — gold graduation-cap accents (Version 1) */}
        <div
          id="education"
          className="flex flex-col rounded-3xl border border-[var(--brand-border)] bg-white/[0.02] p-6 sm:p-8"
        >
          <SectionLabel>Education</SectionLabel>

          {/* connected timeline — markers, line and entries share one baseline */}
          <div className="relative mt-1">
            {/* single continuous line running through every marker */}
            <div className="absolute left-[17px] top-3 bottom-3 w-px bg-gradient-to-b from-[var(--brand-accent)] via-[var(--brand-accent)]/40 to-[var(--brand-accent)]/10" />

            <div className="flex flex-col gap-7">
              {education.map((e, idx) => (
                <Reveal key={e.school} delay={idx * 0.12}>
                  <div className="group relative pl-14">
                    {/* animated marker aligned to the line */}
                    <motion.span
                      whileHover={{ scale: 1.12 }}
                      className="absolute left-0 top-0.5 z-10 grid h-9 w-9 place-items-center rounded-full border border-[var(--brand-accent)]/40 bg-[var(--brand-bg)] text-[var(--brand-accent)] shadow-[0_0_18px_-4px_rgba(224,178,79,0.7)]"
                    >
                      <span className="absolute inset-0 rounded-full bg-[var(--brand-accent)]/20 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100" />
                      <GraduationCap style={{ width: 16, height: 16 }} />
                    </motion.span>

                    {/* institution + period */}
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-[var(--brand-accent)]/30 bg-[var(--brand-accent)]/10 px-3 py-0.5 text-[11px] uppercase tracking-[0.18em] text-[var(--brand-accent)] transition-colors duration-300 group-hover:bg-[var(--brand-accent)]/20">
                        {e.period}
                      </span>
                      <span className="text-[12px] uppercase tracking-[0.18em] text-[var(--brand-primary-soft)]">
                        {e.specialization}
                      </span>
                    </div>

                    <h3
                      className="text-[16px] leading-snug text-[var(--brand-text)]"
                      style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600 }}
                    >
                      {e.school}
                    </h3>

                    {/* skills / things learned */}
                    <div className="mt-3 flex flex-wrap gap-2">
                      {e.tags.map((t, ti) => (
                        <motion.span
                          key={t}
                          initial={{ opacity: 0, y: 8 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: 0.15 + ti * 0.05, ease: [0.22, 1, 0.36, 1] }}
                          whileHover={{ y: -2 }}
                          className="cursor-default rounded-full border border-[var(--brand-border)] bg-white/[0.02] px-3 py-1 text-[12px] text-[var(--brand-primary-soft)] transition-colors duration-300 hover:border-[var(--brand-primary)]/60 hover:bg-[var(--brand-primary)]/10 hover:text-[var(--brand-text)]"
                        >
                          {t}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* short personal statement, woven into the section and filling remaining space */}
          <Reveal delay={0.15} className="mt-7 flex flex-1 flex-col justify-center">
            <div className="border-t border-[var(--brand-border)] pt-6">
              <p className="text-[14px] leading-relaxed text-[var(--brand-text-muted)]">
                I continue to grow through courses, seminars, and self-learning.
                As a young and ambitious designer, I constantly improve my
                creative and design skills, explore new ideas, and develop my
                ability to create meaningful visual experiences.
              </p>
              <div className="mt-6">
                <CTAButton href="#projects" variant="primary">
                  View My Projects
                </CTAButton>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
