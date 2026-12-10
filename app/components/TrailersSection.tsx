"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const CHAPTERS = [
  { label: "01", title: "Full Official Trailer",     time: 0,     stamp: "00:00", desc: "Complete 1080p theatrical preview from start to finish." },
  { label: "02", title: "Thor & Stormbreaker",       time: 95,    stamp: "01:35", desc: "Lightning tears the sky as Thor enters the incursion." },
  { label: "03", title: "Doom's Emerald Arrival",    time: 131,   stamp: "02:11", desc: "Victor Von Doom unleashes Latverian sorcery and Sentinels." },
  { label: "04", title: "Avengers & X-Men Assemble", time: 156,   stamp: "02:36", desc: "Heroes unite across worlds before the Doomsday clock strikes." },
];

export default function TrailersSection() {
  const ref = useRef(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  function jumpTo(idx: number, seconds: number) {
    setActiveIdx(idx);
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = seconds;
    v.play().catch(() => {});
  }

  return (
    <section id="trailers" ref={ref} className="relative overflow-hidden" style={{ background: "#040608" }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: "repeating-linear-gradient(135deg, transparent, transparent 80px, rgba(16,185,129,0.01) 81px)" }} />
      <div className="w-full h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(16,185,129,0.3), transparent)" }} />

      <div className="relative z-10 max-w-7xl mx-auto" style={{ padding: "clamp(40px, 7vw, 112px) clamp(16px, 4vw, 48px)" }}>

        {/* Header */}
        <div style={{ marginBottom: "clamp(24px, 5vw, 56px)" }}>
          <motion.p initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}
            style={{ fontSize: 10, letterSpacing: "0.5em", textTransform: "uppercase", color: "var(--doom)", fontFamily: "sans-serif", marginBottom: 10 }}>
            Marvel Studios
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.85, delay: 0.08 }}
            style={{ fontSize: "clamp(32px, 6vw, 80px)", fontWeight: 900, fontFamily: "sans-serif", color: "#fff", letterSpacing: "-0.03em", lineHeight: 0.92 }}>
            Watch the<br /><span className="doom-gradient">Trailer.</span>
          </motion.h2>
        </div>

        {/* Main 1080p Trailer + Chapter Jump Rail */}
        <div className="grid grid-cols-1 lg:grid-cols-12" style={{ gap: "clamp(20px, 3vw, 32px)", alignItems: "start" }}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="lg:col-span-8"
          >
            <div style={{
              position: "relative",
              paddingBottom: "41.67%",
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.08)",
              borderLeft: "2px solid rgba(16,185,129,0.55)",
              background: "#000",
              boxShadow: "0 20px 80px rgba(0,0,0,0.85), 0 0 50px rgba(16,185,129,0.08)",
            }}>
              <div style={{
                position: "absolute", inset: "0 0 auto 0", height: 2, zIndex: 2,
                background: "var(--doom)", opacity: 0.8,
              }} />
              <video
                ref={videoRef}
                src="/video/doomsday-trailer.mp4"
                poster="/gallery%20section/05-doomsday-logo.jpg"
                controls
                playsInline
                preload="metadata"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  background: "#000",
                }}
              />
            </div>

            <div style={{ marginTop: 14, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 20, height: 1, background: "rgba(16,185,129,0.55)", flexShrink: 0 }} />
                <div>
                  <p style={{ fontSize: 9, letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(16,185,129,0.65)", fontFamily: "sans-serif", marginBottom: 2 }}>
                    Official Theatrical Trailer
                  </p>
                  <p style={{ fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(240,242,240,0.45)", fontFamily: "sans-serif" }}>
                    Avengers: Doomsday (4K 3840x1600 CinemaScope Full Audio)
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Scene Jump Chapters */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-4 flex flex-col gap-3"
          >
            <p style={{ fontSize: 9, letterSpacing: "0.4em", textTransform: "uppercase", color: "rgba(16,185,129,0.55)", fontFamily: "sans-serif", marginBottom: 4 }}>
              Jump to Scene
            </p>
            {CHAPTERS.map((ch, i) => {
              const active = i === activeIdx;
              return (
                <button
                  key={ch.label}
                  onClick={() => jumpTo(i, ch.time)}
                  className="text-left transition-all duration-300"
                  style={{
                    padding: "16px 18px",
                    background: active ? "rgba(16,185,129,0.08)" : "rgba(255,255,255,0.02)",
                    border: active ? "1px solid rgba(16,185,129,0.45)" : "1px solid rgba(255,255,255,0.06)",
                    borderLeft: active ? "3px solid var(--doom)" : "1px solid rgba(255,255,255,0.06)",
                    cursor: "pointer",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: 9, letterSpacing: "0.3em", textTransform: "uppercase", color: active ? "var(--doom)" : "rgba(240,242,240,0.35)", fontFamily: "sans-serif", fontWeight: 700 }}>
                      Scene {ch.label}
                    </span>
                    <span style={{ fontSize: 10, fontFamily: "monospace", color: active ? "var(--doom)" : "rgba(240,242,240,0.35)" }}>
                      {ch.stamp}
                    </span>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, fontFamily: "sans-serif", color: "#fff", marginBottom: 4 }}>
                    {ch.title}
                  </div>
                  <div style={{ fontSize: 11, lineHeight: 1.5, color: "rgba(240,242,240,0.38)", fontFamily: "sans-serif" }}>
                    {ch.desc}
                  </div>
                </button>
              );
            })}
          </motion.div>
        </div>
      </div>

      <div className="w-full h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(16,185,129,0.22), transparent)" }} />
    </section>
  );
}
