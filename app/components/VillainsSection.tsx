"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Tilt3DCard from "./Tilt3DCard";

const THREATS = [
  { n: "01", name: "Doctor Doom",      threat: "OMEGA",    level: 100, color: "#10b981", desc: "Victor Von Doom commands both Latverian hyper-tech and dark arcane arts, uniting collapsing realities under one iron fist." },
  { n: "02", name: "Sentinel Prime",   threat: "EXTREME",  level: 94,  color: "#22c55e", desc: "Colossal mutant-hunting automatons upgraded with emerald reactor cores, marching beside Doom across the ruins." },
  { n: "03", name: "Incursion Wave",   threat: "CRITICAL", level: 98,  color: "#f59e0b", desc: "Two Earths colliding at the edge of time. Within hours, one or both universes face irreversible erasure." },
  { n: "04", name: "Latverian Guard",  threat: "HIGH",     level: 82,  color: "#38bdf8", desc: "Armored Doombots and elite sorcery battalions deployed through green dimensional rifts in coordinated strikes." },
  { n: "05", name: "Void Collapse",    threat: "CRITICAL", level: 90,  color: "#a855f7", desc: "Reality anchors destabilize as Doom drains energy from the Multiverse's central nexus." },
  { n: "06", name: "Rogue Variants",   threat: "HIGH",     level: 78,  color: "#ef4444", desc: "Displaced champions and fractured timelines forced to fight for survival in a war with no neutral ground." },
];

export default function VillainsSection() {
  const ref = useRef(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="relative overflow-hidden" style={{ background: "#040608" }}>
      <div className="w-full h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(16,185,129,0.28), transparent)" }} />

      <div className="relative z-10 py-28">
        {/* Header */}
        <div className="px-6 md:px-12 max-w-7xl mx-auto mb-16">
          <div className="flex items-end justify-between flex-wrap gap-6">
            <div>
              <motion.p initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}
                style={{ fontSize: 10, letterSpacing: "0.7em", textTransform: "uppercase", color: "var(--doom)", fontFamily: "sans-serif", marginBottom: 14 }}>
                The Threat Matrix
              </motion.p>
              <motion.h2 initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.85, delay: 0.08 }}
                style={{ fontSize: "clamp(40px, 6vw, 80px)", fontWeight: 900, fontFamily: "sans-serif", color: "#fff", letterSpacing: "-0.03em", lineHeight: 0.92 }}>
                Every<br />World<br /><span className="doom-gradient">Burns.</span>
              </motion.h2>
            </div>
            <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.3 }}
              style={{ maxWidth: 300, fontSize: 12, lineHeight: 1.9, color: "rgba(240,242,240,0.32)", fontFamily: "sans-serif" }}>
              Six existential forces converging on December 17, 2026. One sovereign stands above them all.
            </motion.p>
          </div>
        </div>

        {/* Horizontal scroll cards */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-6"
          style={{
            paddingLeft: "clamp(24px, 5vw, 80px)",
            paddingRight: "clamp(24px, 5vw, 80px)",
            scrollSnapType: "x mandatory",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {THREATS.map((v, i) => (
            <motion.div
              key={v.name}
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.07 * i }}
              className="flex-shrink-0"
              style={{ scrollSnapAlign: "start", width: "clamp(280px, 30vw, 380px)" }}
            >
              <Tilt3DCard
                className="group h-full"
                accent={v.color}
                style={{
                  border: "1px solid rgba(255,255,255,0.07)",
                  background: "rgba(255,255,255,0.025)",
                  padding: "36px 32px",
                  position: "relative",
                  overflow: "hidden",
                  cursor: "default",
                }}
              >
              <div className="absolute inset-x-0 top-0 h-0.5 transition-opacity duration-500"
                style={{ background: v.color, opacity: 0.55 }} />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(ellipse 80% 60% at 50% 0%, ${v.color}14 0%, transparent 70%)` }} />

              <div style={{ fontSize: 10, fontWeight: 700, fontFamily: "sans-serif", letterSpacing: "0.25em", color: "rgba(255,255,255,0.16)", marginBottom: 28 }}>
                {v.n}
              </div>

              <h3 style={{ fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 900, fontFamily: "sans-serif", color: "#fff", letterSpacing: "-0.02em", lineHeight: 1, marginBottom: 16 }}>
                {v.name}
              </h3>

              <p style={{ fontSize: 12, color: "rgba(240,242,240,0.34)", fontFamily: "sans-serif", lineHeight: 1.85, marginBottom: 36, minHeight: 80 }}>
                {v.desc}
              </p>

              <div style={{ marginTop: "auto" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.4em", textTransform: "uppercase", color: v.color, fontFamily: "sans-serif" }}>
                    {v.threat}
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "sans-serif", color: "rgba(255,255,255,0.28)", letterSpacing: "0.05em" }}>
                    {v.level}<span style={{ fontSize: 9, color: "rgba(255,255,255,0.14)" }}>/100</span>
                  </span>
                </div>
                <div style={{ width: "100%", height: 2, background: "rgba(255,255,255,0.07)" }}>
                  <motion.div
                    initial={{ width: 0 }} animate={inView ? { width: `${v.level}%` } : {}}
                    transition={{ duration: 1.2, delay: 0.2 + 0.07 * i, ease: "easeOut" }}
                    style={{ height: "100%", background: v.color, boxShadow: `0 0 8px ${v.color}80` }}
                  />
                </div>
              </div>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 1, delay: 0.6 }}
          className="flex items-center gap-3 px-6 md:px-12 mt-6"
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
