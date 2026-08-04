import { motion } from "motion/react";
import { MapPin, Cake, Sparkles, Palette, Dumbbell, Users, Rocket } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Reveal, SectionLabel } from "./Reveal";
import portrait from "@/imports/6ed51d43-f48a-481b-812c-4ad7167100f2.jpg";

const ease = [0.22, 1, 0.36, 1] as const;

const facts = [
  { icon: MapPin, label: "Based in", value: "Stara Zagora, Bulgaria" },
  { icon: Cake, label: "Age", value: "18 years old" },
];

const hobbies = [
  { icon: Palette, label: "Graphic Design" },
  { icon: Dumbbell, label: "Fitness" },
  { icon: Users, label: "Spending time with friends" },
  { icon: Rocket, label: "Youth trainings & projects" },
];

export function About() {
  return (
    <section id="about" className="relative px-6 py-24 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center">
          <SectionLabel>About Me</SectionLabel>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          {/* portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="group relative mx-auto w-full max-w-[360px]"
          >
            {/* soft organic glow behind the photo */}
            <div
              className="absolute -inset-6 bg-gradient-to-br from-[var(--brand-primary)]/45 to-[var(--brand-accent)]/15 opacity-70 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
              style={{ borderRadius: "63% 37% 54% 46% / 55% 48% 52% 45%" }}
            />
            <div className="absolute -inset-3 rounded-[2.2rem] border border-dashed border-[var(--brand-primary-soft)]/25" />

            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-[var(--brand-border)] shadow-[0_30px_80px_-24px_rgba(124,103,217,0.65)]">
              <ImageWithFallback
                src={portrait}
                alt="Portrait of Venelina"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--brand-bg)]/60 via-transparent to-transparent" />
              {/* name plate */}
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between">
                <div>
                  <h3
                    className="text-[24px] leading-none text-white"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600 }}
                  >Venilina</h3>
                  <p
                    className="text-[var(--brand-accent)]"
                    style={{ fontFamily: "'Caveat', cursive", fontSize: "1.6rem", lineHeight: 1.1 }}
                  >
                    (Veni)
                  </p>
                </div>
                <Sparkles className="h-5 w-5 text-[var(--brand-accent)]" />
              </div>
            </div>
          </motion.div>

          {/* content */}
          <div className="flex flex-col">
            <Reveal>
              <p
                className="max-w-xl text-[var(--brand-text)]"
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontStyle: "italic",
                  fontSize: "clamp(1.35rem, 2.4vw, 1.9rem)",
                  lineHeight: 1.45,
                }}
              >
                I&rsquo;m a young designer who is very ambitious and ready to work
                and grow in this field.
              </p>
            </Reveal>

            {/* quick facts */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {facts.map((f, i) => (
                <Reveal key={f.label} delay={i * 0.08}>
                  <div className="flex items-center gap-3 rounded-2xl border border-[var(--brand-border)] bg-white/[0.02] px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--brand-primary)]/50">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--brand-primary)]/15 text-[var(--brand-primary-soft)]">
                      <f.icon className="h-[18px] w-[18px]" />
                    </span>
                    <span>
                      <span className="block text-[11px] uppercase tracking-[0.22em] text-[var(--brand-text-muted)]">
                        {f.label}
                      </span>
                      <span className="text-[15px] text-[var(--brand-text)]">{f.value}</span>
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* hobbies */}
            <div className="mt-8">
              <Reveal>
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-px w-8 bg-[var(--brand-accent)]" />
                  <span className="text-[13px] uppercase tracking-[0.3em] text-[var(--brand-accent)]">
                    My hobbies
                  </span>
                </div>
              </Reveal>
              <div className="flex flex-wrap gap-3">
                {hobbies.map((h, i) => (
                  <motion.span
                    key={h.label}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 + i * 0.06, ease }}
                    whileHover={{ y: -2 }}
                    className="flex items-center gap-2 rounded-full border border-[var(--brand-border)] bg-white/[0.02] px-4 py-2 text-[14px] text-[var(--brand-text)] transition-colors duration-300 hover:border-[var(--brand-primary)]/60 hover:bg-[var(--brand-primary)]/10"
                  >
                    <h.icon className="h-4 w-4 text-[var(--brand-primary-soft)]" />
                    {h.label}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
