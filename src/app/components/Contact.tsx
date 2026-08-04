import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Reveal, SectionLabel } from "./Reveal";
import wavingPhoto from "@/imports/6ed51d43-f48a-481b-812c-4ad7167100f2.jpg";

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "venelina282008@icloud.com",
    href: "mailto:venelina282008@icloud.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+359 887 030 526",
    href: "tel:+359887030526",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Contact() {
  return (
    <section id="contacts" className="relative overflow-hidden px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center">
          <SectionLabel>Contacts</SectionLabel>
        </div>

        {/* big closing statement — the finale */}
        <div className="mb-16 text-center">
          <Reveal>
            <h2
              className="mx-auto max-w-[16ch]"
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontStyle: "italic",
                fontSize: "clamp(2.75rem, 8vw, 6rem)",
                lineHeight: 1.02,
                background:
                  "linear-gradient(120deg, var(--brand-text) 0%, var(--brand-primary-soft) 45%, var(--brand-accent) 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Thanks for your time
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p
              className="mt-3 uppercase text-[var(--brand-accent)]"
              style={{
                fontSize: "clamp(0.9rem, 1.6vw, 1.1rem)",
                letterSpacing: "0.3em",
                lineHeight: 1.2,
              }}
            >
              see you soon
            </p>
          </Reveal>
        </div>

        {/* asymmetric composition: floating photo + contact panel */}
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20">
          {/* static photo with rotating ring behind */}
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease }}
            style={{ rotate: 0 }}
            className="group relative mx-auto w-full max-w-[400px]"
          >
            {/* layered organic glow */}
            <div
              className="absolute -inset-8 bg-gradient-to-br from-[var(--brand-primary)]/50 via-[var(--brand-primary-soft)]/30 to-[var(--brand-accent)]/20 opacity-80 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
              style={{ borderRadius: "62% 38% 46% 54% / 55% 52% 48% 45%" }}
            />
            {/* dashed rotating ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-5 rounded-[2.4rem] border border-dashed border-[var(--brand-primary-soft)]/25"
            />

            <div className="relative aspect-square w-full overflow-hidden rounded-[2rem] border border-[var(--brand-border)] shadow-[0_40px_100px_-30px_rgba(124,103,217,0.8)]">
              <ImageWithFallback
                src={wavingPhoto}
                alt="Venelina waving hello with a smile"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--brand-bg)]/55 via-transparent to-transparent" />
            </div>
          </motion.div>

          {/* contact panel */}
          <div className="flex flex-col">
            <Reveal>
              <p
                className="max-w-md text-[var(--brand-text-muted)]"
                style={{ fontSize: "clamp(1.05rem, 1.6vw, 1.2rem)", lineHeight: 1.6 }}
              >
                Let&rsquo;s create something beautiful together.
              </p>
            </Reveal>

            <div className="mt-9 flex flex-col gap-4">
              {contacts.map((c, idx) => (
                <Reveal key={c.value} delay={0.12 + idx * 0.1}>
                  <a
                    href={c.href}
                    className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-[var(--brand-border)] bg-white/[0.02] px-5 py-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand-primary)]/50"
                  >
                    {/* sweep highlight on hover */}
                    <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[var(--brand-primary)]/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                    <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[var(--brand-primary)]/15 text-[var(--brand-primary-soft)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[var(--brand-primary)] group-hover:text-white">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <span className="relative min-w-0">
                      <span className="block text-[11px] uppercase tracking-[0.24em] text-[var(--brand-text-muted)]">
                        {c.label}
                      </span>
                      <span className="block truncate text-[17px] text-[var(--brand-text)] transition-colors group-hover:text-[var(--brand-primary-soft)]">
                        {c.value}
                      </span>
                    </span>
                    <ArrowUpRight className="relative ml-auto h-5 w-5 shrink-0 text-[var(--brand-text-muted)] transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[var(--brand-accent)]" />
                  </a>
                  </Reveal>
                ))}
              </div>
          </div>
        </div>
      </div>
    </section>
  );
}
