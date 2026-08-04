import { motion } from "motion/react";
import { CTAButton } from "./CTAButton";

const ease = [0.22, 1, 0.36, 1] as const;

// staggered line reveal — "I am" -> "Venelina" -> "Designer"
const line = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.3 + i * 0.32, ease },
  }),
};

// per-letter reveal for the big words — elegant, and avoids the clip-text
// rendering artifact that a blur filter caused on the "g" of "Designer".
function AnimatedWord({
  text,
  base,
  className = "",
  style,
}: {
  text: string;
  base: number; // sequence start delay (in seconds)
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span className={className} style={style}>
      {text.split("").map((ch, i) => (
        <motion.span
          key={`${ch}-${i}`}
          initial={{ opacity: 0, y: "0.4em", rotate: 6 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.6, delay: base + i * 0.05, ease }}
          className="inline-block"
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-28 pb-16 sm:px-10"
    >
      <div className="pointer-events-none absolute -right-20 top-1/4 h-[520px] w-[520px] rounded-full bg-[var(--brand-primary)] opacity-20 blur-[150px]" />
      <div className="pointer-events-none absolute -left-32 bottom-10 h-[360px] w-[360px] rounded-full bg-[var(--brand-accent)] opacity-[0.1] blur-[150px]" />

      <div className="relative mx-auto w-full max-w-5xl">
        {/* Unique arrangement from the original sketch: words are offset, not simply stacked */}
        <div className="relative">
          <p
            className="mb-1 ml-1 text-[22px] text-[var(--brand-text-muted)]"
            style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic" }}
          >
            <motion.span custom={0} variants={line} initial="hidden" animate="show" className="inline-block">
              I am
            </motion.span>
          </p>

          <motion.h1
            className="tracking-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, lineHeight: 1 }}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2.2 }}
          >
            {/* "Venelina" — indented to the left, upper tier */}
            <AnimatedWord
              text="Venilina"
              base={0.6}
              className="block text-[var(--brand-text)]"
              style={{ fontSize: "clamp(2.75rem, 9vw, 5.5rem)" }}
            />
            {/* "Designer" — pushed to the right and larger, mirroring the sketch's diagonal flow */}
            <AnimatedWord
              text="Designer"
              base={1.15}
              className="block bg-gradient-to-r from-[var(--brand-primary-soft)] to-[var(--brand-primary)] bg-clip-text pl-[12vw] text-transparent sm:pl-[18vw]"
              style={{
                fontSize: "clamp(3.5rem, 13vw, 9rem)",
                lineHeight: 1.2,
                paddingBottom: "0.15em",
              }}
            />
          </motion.h1>
        </div>

        {/* personal motto, exactly as written in the wireframe */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5, ease }}
          className="mt-10 max-w-2xl text-[var(--brand-text)]"
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontStyle: "italic",
            fontSize: "clamp(1.25rem, 2.4vw, 1.75rem)",
            lineHeight: 1.5,
          }}
        >
          I believe design is a beautiful form of art where there are no limits
          to interpretation every creation reflects the way we see and
          experience the world.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.75, ease }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <CTAButton href="#projects" variant="primary">
            My Projects
          </CTAButton>
          <CTAButton href="#about" variant="ghost">
            About Me
          </CTAButton>
        </motion.div>
      </div>
    </section>
  );
}
