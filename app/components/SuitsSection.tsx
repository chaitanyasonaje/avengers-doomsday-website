"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Tilt3DCard from "./Tilt3DCard";

const CAST = [
  { n: "01", actor: "Robert Downey Jr.", role: "Victor Von Doom / Doctor Doom", note: "A chilling return to the MCU as Latveria's armored sovereign, uniting arcane mastery with cold scientific intellect." },
  { n: "02", actor: "Chris Evans",       role: "Steve Rogers",                  note: "Stepping back into an impossible war across timelines, wielding both shield and Mjolnir when all hope seems lost." },
  { n: "03", actor: "Chris Hemsworth",   role: "Thor Odinson",                  note: "Summoning the full fury of Stormbreaker against a threat that targets every realm simultaneously." },
  { n: "04", actor: "Vanessa Kirby",     role: "Sue Storm / Invisible Woman",   note: "Anchored between her family and collapsing worlds, projecting cosmic barriers against multiversal ruin." },
  { n: "05", actor: "Anthony Mackie",    role: "Sam Wilson / Captain America",  note: "Leading a new Avengers strike team into uncharted incursion zones alongside allies old and new." },
  { n: "06", actor: "James Marsden",     role: "Scott Summers / Cyclops",       note: "Commanding the X-Men on the front lines as mutants and Avengers forge an uneasy alliance." },
];

const CREW = [
  { name: "Anthony & Joe Russo", role: "Directors" },
  { name: "Kevin Feige",         role: "Producer" },
  { name: "Stephen McFeely",     role: "Screenplay" },
  { name: "Alan Silvestri",      role: "Composer" },
];

export default function SuitsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative overflow-hidden" style={{ background: "#040608" }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: "repeating-linear-gradient(135deg, transparent, transparent 80px, rgba(16,185,129,0.01) 81px)" }} />
      <div className="w-full h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(16,185,129,0.25), transparent)" }} />

      <div className="relative z-10 py-28">
        {/* Header */}
        <div className="mb-16" style={{ paddingLeft: "clamp(24px, 5vw, 80px)", paddingRight: "clamp(24px, 5vw, 80px)" }}>
          <div className="flex items-end justify-between flex-wrap gap-6">
            <div>
              <motion.p initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}
                style={{ fontSize: 10, letterSpacing: "0.7em", textTransform: "uppercase", color: "var(--doom)", fontFamily: "sans-serif", marginBottom: 14 }}>
                The Ensemble
              </motion.p>
              <motion.h2 initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.85, delay: 0.08 }}
                style={{ fontSize: "clamp(40px, 6vw, 80px)", fontWeight: 900, fontFamily: "sans-serif", color: "#fff", letterSpacing: "-0.03em", lineHeight: 0.92 }}>
                Who<br /><span className="doom-gradient">Assembles.</span>
              </motion.h2>
            </div>
          </div>
        </div>

        {/* Horizontal cast cards */}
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
          {CAST.map((c, i) => (
            <motion.div
              key={c.actor}
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.08 * i }}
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
                {c.n}
              </div>

              <h3 style={{ fontSize: "clamp(22px, 2.8vw, 34px)", fontWeight: 900, fontFamily: "sans-serif", color: "#fff", letterSpacing: "-0.02em", lineHeight: 1, marginBottom: 10 }}>
                {c.actor}
              </h3>

              <p style={{ fontSize: 9, letterSpacing: "0.35em", textTransform: "uppercase", color: "rgba(16,185,129,0.55)", fontFamily: "sans-serif", marginBottom: 24 }}>
                {c.role}
              </p>

              <p style={{ fontSize: 12, color: "rgba(240,242,240,0.34)", fontFamily: "sans-serif", lineHeight: 1.85 }}>
                {c.note}
              </p>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>

        {/* Scroll hint */}
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 1, delay: 0.5 }}
          className="flex items-center gap-3 mt-6"
          style={{ paddingLeft: "clamp(24px, 5vw, 80px)" }}>
          <div style={{ height: 1, width: 40, background: "rgba(16,185,129,0.35)" }} />
          <span style={{ fontSize: 9, letterSpacing: "0.45em", textTransform: "uppercase", color: "rgba(240,242,240,0.22)", fontFamily: "sans-serif" }}>
            Scroll to explore
          </span>
        </motion.div>

        {/* Crew */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 pt-16"
          style={{
            borderTop: "1px solid rgba(16,185,129,0.1)",
            paddingLeft: "clamp(24px, 5vw, 80px)",
            paddingRight: "clamp(24px, 5vw, 80px)",
          }}>
          <p style={{ fontSize: 9, letterSpacing: "0.7em", textTransform: "uppercase", color: "rgba(16,185,129,0.45)", fontFamily: "sans-serif", marginBottom: 20, textAlign: "center" }}>
            The Crew
          </p>
          <div className="flex flex-wrap justify-center gap-x-16 gap-y-8">
            {CREW.map(cr => (
              <div key={cr.name} className="text-center">
                <div style={{ fontSize: 14, fontWeight: 600, color: "rgba(240,242,240,0.75)", fontFamily: "sans-serif" }}>{cr.name}</div>
                <div style={{ fontSize: 9, letterSpacing: "0.35em", textTransform: "uppercase", color: "rgba(16,185,129,0.4)", fontFamily: "sans-serif", marginTop: 5 }}>{cr.role}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="w-full h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(16,185,129,0.22), transparent)" }} />
    </section>
  );
}
