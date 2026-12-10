"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { showToast } from "./Toast";

const LINKS: { label: string; target: string }[] = [
  { label: "Story",   target: "story" },
  { label: "Cast",    target: "cast" },
  { label: "Gallery", target: "gallery" },
  { label: "Trailer", target: "trailers" },
  { label: "Tickets", target: "tickets" },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Navbar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById("hero-section");
      if (!hero) {
        setVisible(window.scrollY > window.innerHeight * 0.85);
        return;
      }
      // Hide navbar completely while inside the hero section
      const rect = hero.getBoundingClientRect();
      setVisible(rect.bottom <= 120);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={false}
      animate={{
        y: visible ? 0 : -96,
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50 border-b"
      style={{
        background: "rgba(4,6,8,0.92)",
        backdropFilter: "blur(16px)",
        borderBottomColor: "rgba(16,185,129,0.22)",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 12 }}>
          <div className="w-9 h-9 flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/doom-logo.png" alt="Avengers: Doomsday" style={{ width: 36, height: 36, objectFit: "contain", filter: "drop-shadow(0 0 8px rgba(16,185,129,0.8))" }} />
          </div>
          <div className="hidden md:block text-left">
            <div className="text-[10px] tracking-[0.5em] uppercase font-light" style={{ color: "rgba(240,242,240,0.55)" }}>Avengers</div>
            <div className="text-[9px] tracking-[0.35em] uppercase" style={{ color: "var(--doom)" }}>Doomsday</div>
          </div>
        </button>

        {/* Links */}
        <div className="hidden md:flex items-center gap-10">
          {LINKS.map(({ label, target }) => (
            <button key={label}
              onClick={() => scrollTo(target)}
              className="text-xs tracking-[0.25em] uppercase transition-colors duration-300"
              style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(240,242,240,0.45)", fontFamily: "sans-serif" }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = "var(--doom)")}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = "rgba(240,242,240,0.45)")}
            >{label}</button>
          ))}
        </div>

        {/* CTA */}
        <motion.button
          whileHover={{ scale: 1.04, boxShadow: "0 0 24px rgba(16,185,129,0.4)" }}
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            scrollTo("tickets");
            showToast("17.12.26 Is Doomsday", "Reserve your IMAX & Dolby Cinema seats");
          }}
          className="text-xs tracking-[0.25em] uppercase px-6 py-2.5 transition-all duration-300 font-bold"
          style={{ background: "var(--doom)", color: "#040608", border: "none", cursor: "pointer", fontFamily: "sans-serif" }}
        >
          Get Tickets
        </motion.button>
      </div>
    </motion.nav>
  );
}
