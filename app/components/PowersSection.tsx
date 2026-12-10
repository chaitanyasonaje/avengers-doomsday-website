"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Tilt3DCard from "./Tilt3DCard";

const POWERS = [
  { n: "01", title: "Latverian Sorcery",  stat: "OMEGA",  statLabel: "Arcane Output",     desc: "Eldritch emerald energy channeled through ancient sigils and forbidden multiversal grimoires mastered in secret." },
  { n: "02", title: "Titanium Armor",     stat: "99.9%",  statLabel: "Impact Shielding",  desc: "Forged from vibranium-laced alloy with molecular force-fields capable of withstanding Asgardian lightning." },
  { n: "03", title: "Sentinel Legion",    stat: "10,000+", statLabel: "Deployed Units",   desc: "Autonomous towering war-machines retrofitted with emerald targeting cores to hunt anomalies across worlds." },
  { n: "04", title: "Stormbreaker",       stat: "BIFROST", statLabel: "Realm Breach",     desc: "Thor's enchanted uru axe channels dimensional lightning powerful enough to tear through Doom's vanguard." },
  { n: "05", title: "Quantum Barriers",   stat: "MAX",    statLabel: "Containment Field", desc: "Sue Storm bends light and invisible cosmic energy into shields strong enough to hold back collapsing realities." },
  { n: "06", title: "Optic Extinction",   stat: "1.2GW",  statLabel: "Concussive Force",  desc: "Cyclops unleashes unrestrained crimson optic blasts when the last line of defense faces annihilation." },
];

export default function PowersSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="relative overflow-hidden" style={{ background: "#040608" }}>
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: "repeating-linear-gradient(135deg, transparent, transparent 60px, rgba(16,185,129,0.015) 61px)",
      }} />
      <div className="w-full h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(16,185,129,0.3), transparent)" }} />

      <div className="relative z-10 py-28">
        {/* Header */}
        <div className="px-6 md:px-12 max-w-7xl mx-auto mb-16" style={{ paddingLeft: "clamp(24px, 5vw, 80px)" }}>
          <div className="flex items-end justify-between flex-wrap gap-6">
            <div>
              <motion.p initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}
                style={{ fontSize: 10, letterSpacing: "0.7em", textTransform: "uppercase", color: "var(--doom)", fontFamily: "sans-serif", marginBottom: 14 }}>
                The Arsenal
              </motion.p>
              <motion.h2 initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.85, delay: 0.08 }}
                style={{ fontSize: "clamp(40px, 6vw, 80px)", fontWeight: 900, fontFamily: "sans-serif", color: "#fff", letterSpacing: "-0.03em", lineHeight: 0.92 }}>
                Doom's<br /><span className="doom-gradient">Dominion.</span>
              </motion.h2>
            </div>
            <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.3 }}
              style={{ maxWidth: 320, fontSize: 13, lineHeight: 1.85, color: "rgba(240,242,240,0.35)", fontFamily: "sans-serif" }}>
              Magic, armor, and orbital war-machines converge on a single battlefield where every power is pushed past its limit.
            </motion.p>
          </div>
        </div>

        {/* Horizontal scroll cards */}
        <div
          className="flex gap-4 overflow-x-auto pb-6"
          style={{
            paddingLeft: "clamp(24px, 5vw, 80px)",
            paddingRight: "clamp(24px, 5vw, 80px)",
            scrollSnapType: "x mandatory",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {POWERS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.07 * i }}
              className="flex-shrink-0"
              style={{ scrollSnapAlign: "start", width: "clamp(260px, 28vw, 360px)" }}
            >
              <Tilt3DCard
                className="group h-full"
                accent="#10b981"
                style={{
                  border: "1px solid rgba(255,255,255,0.07)",
                  background: "rgba(255,255,255,0.025)",
                  padding: "36px 32px",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
              <div className="absolute inset-x-0 top-0 h-0.5"
                style={{ background: "linear-gradient(90deg, var(--doom), transparent)", opacity: 0.55 }} />

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(16,185,129,0.09) 0%, transparent 70%)" }} />

              <div style={{ fontSize: 10, fontWeight: 700, fontFamily: "sans-serif", letterSpacing: "0.25em", color: "rgba(16,185,129,0.35)", marginBottom: 28 }}>
                {p.n}
              </div>

              <h3 style={{ fontSize: "clamp(20px, 2.5vw, 28px)", fontWeight: 900, fontFamily: "sans-serif", color: "#fff", letterSpacing: "-0.01em", lineHeight: 1.1, marginBottom: 16 }}>
                {p.title}
              </h3>

              <p style={{ fontSize: 12, color: "rgba(240,242,240,0.34)", fontFamily: "sans-serif", lineHeight: 1.85, marginBottom: 40, minHeight: 80 }}>
                {p.desc}
              </p>

              <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 20 }}>
                <div className="doom-gradient" style={{ fontSize: "clamp(28px, 3.6vw, 42px)", fontWeight: 900, fontFamily: "sans-serif", letterSpacing: "-0.03em", lineHeight: 1 }}>
                  {p.stat}
                </div>
                <div style={{ fontSize: 9, letterSpacing: "0.4em", textTransform: "uppercase", color: "rgba(240,242,240,0.22)", fontFamily: "sans-serif", marginTop: 6 }}>
                  {p.statLabel}
                </div>
              </div>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>

        {/* Scroll hint */}
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 1, delay: 0.6 }}
          className="flex items-center gap-3 mt-6"
          style={{ paddingLeft: "clamp(24px, 5vw, 80px)" }}>
          <div style={{ height: 1, width: 40, background: "rgba(16,185,129,0.35)" }} />
          <span style={{ fontSize: 9, letterSpacing: "0.45em", textTransform: "uppercase", color: "rgba(240,242,240,0.22)", fontFamily: "sans-serif" }}>
            Scroll to explore
          </span>
        </motion.div>
      </div>

      <div className="w-full h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(16,185,129,0.22), transparent)" }} />
    </section>
  );
}
