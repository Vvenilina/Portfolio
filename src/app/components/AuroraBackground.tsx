import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

// Interactive aurora gradient background: soft blurred liquid blobs that flow on
// their own, gently drift toward the cursor, and blend over the dark base.
export function AuroraBackground() {
  const ref = useRef<HTMLDivElement>(null);

  // normalized pointer position (-0.5 .. 0.5), smoothed with a spring
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 40, damping: 20, mass: 1 });
  const sy = useSpring(py, { stiffness: 40, damping: 20, mass: 1 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      px.set(e.clientX / window.innerWidth - 0.5);
      py.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [px, py]);

  // each blob follows the cursor by a different amount for parallax depth
  const b1x = useTransform(sx, (v) => v * 90);
  const b1y = useTransform(sy, (v) => v * 90);
  const b2x = useTransform(sx, (v) => v * -60);
  const b2y = useTransform(sy, (v) => v * -60);
  const b3x = useTransform(sx, (v) => v * 45);
  const b3y = useTransform(sy, (v) => v * 45);
  const goldX = useTransform(sx, (v) => v * -30);
  const goldY = useTransform(sy, (v) => v * -30);

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[var(--brand-bg)]"
    >
      {/* main flowing purple blob */}
      <motion.div
        style={{ x: b1x, y: b1y }}
        animate={{
          scale: [1, 1.18, 0.95, 1],
          rotate: [0, 25, -15, 0],
        }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[8%] top-[10%] h-[55vw] w-[55vw] rounded-full opacity-70 blur-[130px]"
      >
        <div className="h-full w-full rounded-full bg-[radial-gradient(circle,#7C67D9_0%,rgba(124,103,217,0.35)_55%,transparent_72%)]" />
      </motion.div>

      {/* softer violet blob */}
      <motion.div
        style={{ x: b2x, y: b2y }}
        animate={{
          scale: [1, 0.9, 1.15, 1],
          rotate: [0, -20, 18, 0],
        }}
        transition={{ duration: 32, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[5%] top-[28%] h-[48vw] w-[48vw] rounded-full opacity-60 blur-[140px]"
      >
        <div className="h-full w-full rounded-full bg-[radial-gradient(circle,#9A88E6_0%,rgba(120,86,200,0.3)_55%,transparent_72%)]" />
      </motion.div>

      {/* deep indigo/violet blob anchoring the bottom */}
      <motion.div
        style={{ x: b3x, y: b3y }}
        animate={{
          scale: [1, 1.12, 0.92, 1],
          rotate: [0, 15, -22, 0],
        }}
        transition={{ duration: 38, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-10%] left-[25%] h-[52vw] w-[52vw] rounded-full opacity-55 blur-[150px]"
      >
        <div className="h-full w-full rounded-full bg-[radial-gradient(circle,#6a54c4_0%,rgba(90,70,170,0.28)_55%,transparent_72%)]" />
      </motion.div>

      {/* subtle golden highlight — used sparingly as a warm glow */}
      <motion.div
        style={{ x: goldX, y: goldY }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.14, 0.22, 0.14],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[38%] top-[38%] h-[30vw] w-[30vw] rounded-full blur-[150px]"
      >
        <div className="h-full w-full rounded-full bg-[radial-gradient(circle,#E0B24F_0%,rgba(224,178,79,0.25)_50%,transparent_70%)]" />
      </motion.div>

      {/* glass-like atmosphere: faint sheen + dot-grid texture from the reference */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(245,242,255,0.05),transparent_55%)]" />
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(245,242,255,0.10) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />
      {/* keep the dark base readable so content stays in focus */}
      <div className="absolute inset-0 bg-[var(--brand-bg)]/35" />
    </div>
  );
}
