import { useEffect, useState } from "react";
import { motion } from "motion/react";

const links = [
  { label: "About me", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contacts", href: "#contacts" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={`flex w-full max-w-5xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-6 ${
          scrolled
            ? "border border-[var(--brand-border)] bg-[rgba(24,20,33,0.72)] shadow-[0_8px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl"
            : "border border-transparent bg-transparent"
        }`}
      >
        <a href="#top" className="group flex items-center gap-2">
          <span
            className="bg-gradient-to-r from-[var(--brand-primary-soft)] to-[var(--brand-primary)] bg-clip-text text-[22px] tracking-tight text-transparent"
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}
          >
            V
          </span>
        </a>

        <ul className="hidden items-center gap-1 sm:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative rounded-full px-4 py-2 text-[14px] text-[var(--brand-text-muted)] transition-colors duration-300 hover:text-[var(--brand-text)]"
              >
                {l.label}
                <span className="pointer-events-none absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-gradient-to-r from-[var(--brand-primary-soft)] to-[var(--brand-accent)] transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contacts"
          className="rounded-full border border-[var(--brand-border)] bg-white/[0.03] px-4 py-2 text-[13px] text-[var(--brand-text)] transition-all duration-300 hover:border-[var(--brand-primary)] hover:bg-[var(--brand-primary)]/10"
        >
          Let's talk
        </a>
      </nav>
    </motion.header>
  );
}
