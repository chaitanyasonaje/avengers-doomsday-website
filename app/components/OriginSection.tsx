"use client";
import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const ACTS = [
  { label: "ACT I",   title: "The Incursion",    desc: "Across fractured timelines, reality begins to tear. Heroes from separate universes find their worlds converging toward a single point of impact." },
  { label: "ACT II",  title: "Rise of Latveria", desc: "From the emerald smoke emerges Victor Von Doom: armed with unmatched sorcery, iron will, and an army of Sentinels." },
  { label: "ACT III", title: "Doomsday",         desc: "Avengers, X-Men, and the Fantastic Four must stand together on one battlefield before Doom reshapes existence itself." },
];

const STATS = [
  { val: "17.12", label: "December 2026" },
  { val: "IMAX",  label: "Infinity Vision" },
  { val: "MCU",   label: "Multiverse Saga" },
];

export default function OriginSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section id="story" ref={ref} className="relative overflow-hidden" style={{ background: "#040608", minHeight: "100vh" }}>

      {/* Parallax emerald orb */}
      <motion.div style={{ y: bgY }} className="absolute pointer-events-none"
        aria-hidden
        initial={false}>
        <div style={{
          position: "absolute",
          top: "10vh", left: "-20vw",
          width: "70vw", height: "70vw",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(16,185,129,0.12) 0%, rgba(16,185,129,0.04) 40%, transparent 70%)",
          filter: "blur(80px)",
        }} />
      </motion.div>

      {/* Diagonal slash accent */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div style={{
          position: "absolute",
          top: 0, right: "38%",
          width: 1, height: "100%",
          background: "linear-gradient(180deg, transparent 0%, rgba(16,185,129,0.16) 30%, rgba(16,185,129,0.16) 70%, transparent 100%)",
        }} />
        <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.04 }} preserveAspectRatio="xMidYMid slice">
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={i}
              x1={`${-20 + i * 18}%`} y1="0"
              x2={`${20 + i * 18}%`} y2="100%"
              stroke="#10b981" strokeWidth="1" />
          ))}
        </svg>
      </div>

      <div className="w-full h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(16,185,129,0.3), transparent)" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-28 lg:py-36">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-20 items-start">

          {/* LEFT */}
          <div className="relative">

            {/* Label */}
            <motion.p initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}
              style={{ fontSize: 10, letterSpacing: "0.7em", textTransform: "uppercase", color: "rgba(16,185,129,0.65)", fontFamily: "sans-serif", marginBottom: 28 }}>
              The Final Reckoning
            </motion.p>

            {/* Giant title */}
            <div style={{ overflow: "hidden", marginBottom: 48 }}>
              {["ONE", "DOOM", "DAY."].map((word, i) => (
                <motion.div key={word}
                  initial={{ y: "110%", opacity: 0 }}
                  animate={inView ? { y: "0%", opacity: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
                  style={{ overflow: "hidden" }}>
                  <span style={{
                    display: "block",
                    fontSize: "clamp(64px, 10vw, 130px)",
                    fontWeight: 900,
                    fontFamily: "sans-serif",
                    letterSpacing: "-0.03em",
                    lineHeight: 0.88,
                    color: word === "DOOM" ? "var(--doom)" : "#fff",
                    textShadow: word === "DOOM"
                      ? "0 0 80px rgba(16,185,129,0.5)"
                      : "0 4px 40px rgba(0,0,0,0.6)",
                  }}>
                    {word}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Body copy */}
            <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.4 }}
              style={{ fontSize: 14, lineHeight: 1.95, color: "rgba(240,242,240,0.55)", maxWidth: 440, marginBottom: 20 }}>
              Every sacrifice, every branched timeline, and every battle across the Multiverse
              has led to this hour. Behind an iron mask forged in Latveria stands a genius who
              believes only absolute rule can save reality from collapse.
            </motion.p>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.5 }}
              style={{ fontSize: 14, lineHeight: 1.95, color: "rgba(240,242,240,0.32)", maxWidth: 440, marginBottom: 56 }}>
              Avengers: Doomsday unites Earth's Mightiest Heroes, mutants, and cosmic explorers
              against the greatest threat they have ever faced.
            </motion.p>

            {/* Stats row */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.6 }}
              style={{ display: "flex", gap: 0, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
              {STATS.map((s, i) => (
                <div key={s.label} style={{
                  flex: 1, padding: "24px 0",
                  borderRight: i < STATS.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                  paddingLeft: i > 0 ? 28 : 0,
                }}>
                  <div className="doom-gradient" style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, fontFamily: "sans-serif", letterSpacing: "-0.03em", lineHeight: 1 }}>
                    {s.val}
                  </div>
                  <div style={{ fontSize: 9, letterSpacing: "0.4em", textTransform: "uppercase", color: "rgba(240,242,240,0.22)", fontFamily: "sans-serif", marginTop: 8 }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: Act timeline */}
          <div className="relative mt-16 lg:mt-24">
            <motion.div
              initial={{ scaleY: 0 }} animate={inView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.3, ease: "easeInOut" }}
              style={{
                position: "absolute", left: 0, top: 0, bottom: 0,
                width: 1,
                background: "linear-gradient(180deg, transparent, rgba(16,185,129,0.6) 20%, rgba(16,185,129,0.6) 80%, transparent)",
                transformOrigin: "top",
              }} />

            <div className="pl-10 flex flex-col gap-0">
              {ACTS.map((act, i) => (
                <motion.div key={act.label}
                  initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.3 + 0.15 * i }}
                  className="group relative"
                  style={{ paddingBottom: i < ACTS.length - 1 ? 48 : 0 }}>

                  <div style={{
                    position: "absolute", left: -40, top: 6,
                    width: 14, height: 14,
                    borderRadius: "50%",
                    border: "1px solid var(--doom)",
                    background: "#040608",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "box-shadow 0.3s",
                  }}
                    className="group-hover:shadow-[0_0_12px_rgba(16,185,129,0.75)]">
                    <div style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--doom)" }} />
                  </div>

                  <p style={{ fontSize: 9, letterSpacing: "0.5em", textTransform: "uppercase", color: "rgba(16,185,129,0.55)", fontFamily: "sans-serif", marginBottom: 10 }}>
                    {act.label}
                  </p>

                  <h4 style={{ fontSize: "clamp(20px, 2.5vw, 30px)", fontWeight: 700, fontFamily: "sans-serif", color: "#fff", letterSpacing: "-0.01em", marginBottom: 12, lineHeight: 1.1 }}
                    className="group-hover:text-emerald-400 transition-colors duration-300">
                    {act.title}
                  </h4>

                  <p style={{ fontSize: 13, lineHeight: 1.85, color: "rgba(240,242,240,0.4)", maxWidth: 400 }}>
                    {act.desc}
                  </p>

                  {i < ACTS.length - 1 && (
                    <div style={{
                      position: "absolute", left: -33, top: 20,
                      width: 1, height: "calc(100% - 20px)",
                      background: "rgba(16,185,129,0.16)",
                    }} />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="w-full h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(16,185,129,0.22), transparent)" }} />
    </section>
  );
}
