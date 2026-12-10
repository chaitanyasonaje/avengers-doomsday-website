"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";

const CharacterAura3D = dynamic(() => import("./three/CharacterAura3D"), { ssr: false });

const CHARACTERS = [
  {
    id: "doom",
    name: "Doctor Doom",
    realName: "Victor Von Doom",
    actor: "Robert Downey Jr.",
    role: "Victor Von Doom / Sovereign of Latveria",
    category: "SOVEREIGN",
    img: "/characters/doom.png",
    desc: "Master of dark mysticism and hyper-advanced armor. Victor Von Doom steps across collapsing realities with an army of Sentinels, convinced that only his absolute dominion can prevent total extinction.",
    color: "#10b981",
    glow: "rgba(16,185,129,0.32)",
    imgScale: 0.88,
  },
  {
    id: "steve",
    name: "Steve Rogers",
    realName: "Steve Rogers",
    actor: "Chris Evans",
    role: "Steve Rogers / Sentinel of Liberty",
    category: "AVENGER",
    img: "/characters/steve.png",
    desc: "Pulled back into the fray when the timelines fracture. With Mjolnir in hand and old allies beside him, Steve Rogers stands once more at the front line against an unstoppable foe.",
    color: "#3b82f6",
    glow: "rgba(59,130,246,0.32)",
    imgScale: 0.86,
  },
  {
    id: "thor",
    name: "Thor Odinson",
    realName: "Thor Odinson",
    actor: "Chris Hemsworth",
    role: "Thor / God of Thunder",
    category: "ASGARD",
    img: "/characters/thor.png",
    desc: "Wielding Stormbreaker against skies torn apart by multiversal war. The God of Thunder confronts a face from the past wearing armor forged to destroy gods.",
    color: "#38bdf8",
    glow: "rgba(56,189,248,0.32)",
    imgScale: 0.86,
  },
  {
    id: "cyclops",
    name: "Cyclops",
    realName: "Scott Summers",
    actor: "James Marsden",
    role: "Scott Summers / X-Men Field Leader",
    category: "X-MEN",
    img: "/characters/cyclops.png",
    desc: "Leading mutantkind's finest onto a converging battlefield. Behind his ruby-quartz visor burns enough concussive force to level an army of Sentinels.",
    color: "#ef4444",
    glow: "rgba(239,68,68,0.32)",
    imgScale: 0.86,
  },
];

const SOCIALS = [
  { label: "Facebook", url: "https://www.facebook.com/MarvelStudios",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  { label: "Instagram", url: "https://www.instagram.com/marvelstudios",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  { label: "X", url: "https://x.com/MarvelStudios",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  { label: "YouTube", url: "https://www.youtube.com/@MarvelEntertainment",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
        <polygon fill="#040608" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
      </svg>
    ),
  },
];

const imgVariants = {
  enter:  (dir: number) => ({ opacity: 0, x: dir > 0 ? 40 : -40 }),
  center: { opacity: 1, x: 0 },
  exit:   (dir: number) => ({ opacity: 0, x: dir > 0 ? -25 : 25 }),
};

const textVariants = {
  enter:  (dir: number) => ({ opacity: 0, y: dir > 0 ? 24 : -24 }),
  center: { opacity: 1, y: 0 },
  exit:   (dir: number) => ({ opacity: 0, y: dir > 0 ? -16 : 16 }),
};

export default function CharactersSection() {
  const [index, setIndex]         = useState(0);
  const [direction, setDirection] = useState(1);
  const [imgError, setImgError]   = useState<Record<string, boolean>>({});
  const [imgReady, setImgReady]   = useState(false);
  const [isMobile, setIsMobile]   = useState(false);
  const [parallax, setParallax]   = useState({ x: 0, y: 0 });
  const char = CHARACTERS[index];

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setParallax({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 14,
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const h = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);

  const go = useCallback((dir: number) => {
    setDirection(dir);
    setImgReady(false);
    setIndex(prev => (prev + dir + CHARACTERS.length) % CHARACTERS.length);
  }, []);

  useEffect(() => { setImgReady(false); }, [index]);

  useEffect(() => {
    CHARACTERS.forEach(c => {
      const img = new window.Image();
      img.src = c.img;
    });
  }, []);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => go(1), 3200);
  }, [go]);

  useEffect(() => {
    startTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [startTimer]);

  const goManual = useCallback((dir: number) => {
    go(dir);
    startTimer();
  }, [go, startTimer]);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goManual(1);
      if (e.key === "ArrowLeft")  goManual(-1);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [goManual]);

  const charImgEl = !imgError[char.id] ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={char.img}
      alt={char.realName}
      onLoad={() => setImgReady(true)}
      onError={() => setImgError(prev => ({ ...prev, [char.id]: true }))}
      style={{
        height: `${(char.imgScale ?? 1) * 100}%`,
        width: `${(char.imgScale ?? 1) * 100}%`,
        objectFit: "contain",
        objectPosition: "center center",
        display: "block",
        filter: `drop-shadow(-20px 0 60px ${char.color}44)`,
        opacity: imgReady ? 1 : 0,
        transition: "opacity 0.25s ease",
      }}
    />
  ) : null;

  const navDotsEl = (
    <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "0 20px" }}>
      {CHARACTERS.map((c, i) => (
        <button key={c.id}
          onClick={() => { const d = i > index ? 1 : -1; setDirection(d); setIndex(i); startTimer(); }}
          style={{ height: 3, width: i === index ? 28 : 8, background: i === index ? char.color : "rgba(255,255,255,0.2)", border: "none", cursor: "pointer", transition: "all 0.4s" }}
        />
      ))}
    </div>
  );

  if (isMobile) {
    return (
      <section id="cast" className="relative overflow-hidden" style={{ height: "100vh", background: "#040608", display: "flex", flexDirection: "column" }}>

        <AnimatePresence>
          <motion.div key={`bg-${index}`} className="absolute inset-0 pointer-events-none"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9 }}
            style={{ background: `radial-gradient(ellipse 100% 60% at 60% 20%, ${char.glow} 0%, transparent 70%)` }} />
        </AnimatePresence>
        <div className="absolute inset-0 web-bg opacity-10 pointer-events-none" />

      {/* Real-time 3D WebGL halo rings & energy particles synced to active character */}
      <CharacterAura3D color={char.color} />

        <div style={{ position: "relative", height: "55%", overflow: "hidden", flexShrink: 0 }}>
          <AnimatePresence>
            <motion.div key={`stripe-${index}`} className="absolute top-0 right-0 h-full pointer-events-none"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}
              style={{ width: "14%", clipPath: "polygon(40% 0%, 100% 0%, 100% 100%, 0% 100%)", background: `linear-gradient(160deg, ${char.color} 0%, ${char.color}bb 100%)` }} />
          </AnimatePresence>

          <div className="absolute top-0 inset-x-0 flex items-center justify-between z-20" style={{ padding: "18px 20px 0" }}>
            <span className="font-black select-none" style={{ fontSize: 18, color: char.color, fontFamily: "sans-serif", transition: "color 0.4s", letterSpacing: "0.05em" }}>
              DOOMSDAY
            </span>
            <div className="flex flex-col gap-1">
              {[20, 14, 10].map(w => (
                <div key={w} style={{ width: w, height: 2, background: "rgba(240,242,240,0.5)" }} />
              ))}
            </div>
          </div>

          <AnimatePresence>
            <motion.div key={`img-${index}`} custom={direction} variants={imgVariants}
              initial="enter" animate="center" exit="exit"
              transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {charImgEl}
            </motion.div>
          </AnimatePresence>

          <div style={{ position: "absolute", inset: "auto 0 0 0", height: 60, background: "linear-gradient(to top, #040608, transparent)", pointerEvents: "none" }} />
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "16px 20px 0", background: "#040608", position: "relative", zIndex: 10 }}>
          <div style={{ position: "absolute", top: 0, left: 20, right: 20, height: 1, background: `linear-gradient(90deg, ${char.color}60, transparent)` }} />

          <div>
            <AnimatePresence mode="wait">
              <motion.p key={`crumb-${index}`} custom={direction} variants={textVariants}
                initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}
                style={{ fontSize: 10, color: "rgba(240,242,240,0.35)", fontFamily: "sans-serif", marginBottom: 4 }}>
                {char.category} / <span style={{ color: "rgba(240,242,240,0.6)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}>{char.actor}</span>
              </motion.p>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.h2 key={`name-${index}`} custom={direction} variants={textVariants}
                initial="enter" animate="center" exit="exit" transition={{ duration: 0.35, delay: 0.04 }}
                style={{ fontSize: 30, fontWeight: 900, fontFamily: "sans-serif", color: char.color, letterSpacing: "-0.01em", lineHeight: 1, marginBottom: 8, textShadow: `0 0 30px ${char.glow}`, transition: "color 0.4s" }}>
                {char.name}
              </motion.h2>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.p key={`desc-${index}`} custom={direction} variants={textVariants}
                initial="enter" animate="center" exit="exit" transition={{ duration: 0.35, delay: 0.08 }}
                style={{ fontSize: 12, lineHeight: 1.65, color: "rgba(240,242,240,0.45)", fontFamily: "sans-serif", marginBottom: 12, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                {char.desc}
              </motion.p>
            </AnimatePresence>
            <div className="flex items-center gap-4">
              {SOCIALS.map(s => (
                <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" title={s.label} style={{ color: "rgba(240,242,240,0.35)" }}>{s.icon}</a>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "stretch", borderTop: "1px solid rgba(255,255,255,0.06)", marginTop: 8 }}>
            <motion.button whileTap={{ scale: 0.95 }} onClick={() => goManual(-1)}
              style={{ flex: 1, height: 48, background: "rgba(255,255,255,0.05)", border: "none", color: "rgba(240,242,240,0.7)", fontSize: 18, cursor: "pointer" }}>
              ←
            </motion.button>
            <div style={{ display: "flex", alignItems: "center", borderLeft: "1px solid rgba(255,255,255,0.06)", borderRight: "1px solid rgba(255,255,255,0.06)" }}>
              {navDotsEl}
            </div>
            <motion.button whileTap={{ scale: 0.95 }} onClick={() => goManual(1)}
              style={{ flex: 1, height: 48, background: char.color, border: "none", color: "#fff", fontSize: 18, cursor: "pointer", transition: "background 0.4s" }}>
              →
            </motion.button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="cast"
      className="relative overflow-hidden"
      style={{ height: "100vh", background: "#040608" }}
    >
      <AnimatePresence>
        <motion.div
          key={`bg-${index}`}
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
          style={{ background: `radial-gradient(ellipse 60% 80% at 70% 50%, ${char.glow} 0%, transparent 65%)` }}
        />
      </AnimatePresence>

      <div className="absolute inset-0 web-bg opacity-10 pointer-events-none" />

      {/* Real-time 3D WebGL halo rings & energy particles synced to active character */}
      <CharacterAura3D color={char.color} />

      <AnimatePresence>
        <motion.div
          key={`stripe-${index}`}
          className="absolute top-0 right-0 h-full pointer-events-none"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            width: "18%",
            clipPath: "polygon(30% 0%, 100% 0%, 100% 100%, 0% 100%)",
            background: `linear-gradient(160deg, ${char.color} 0%, ${char.color}bb 100%)`,
          }}
        />
      </AnimatePresence>

      <div
        className="absolute pointer-events-none select-none"
        aria-hidden
        style={{
          top: "50%", left: "-2%",
          transform: "translateY(-50%)",
          fontSize: "clamp(100px, 22vw, 260px)",
          fontWeight: 900,
          fontFamily: "sans-serif",
          letterSpacing: "-0.04em",
          color: "rgba(255,255,255,0.03)",
          lineHeight: 1,
          whiteSpace: "nowrap",
        }}
      >
        DOOMSDAY
      </div>

      <div className="absolute top-0 inset-x-0 flex items-center justify-between z-20" style={{ padding: "clamp(20px, 4vw, 40px) clamp(16px, 5vw, 40px) 0" }}>
        <span className="font-black tracking-wider select-none"
          style={{ fontSize: 26, color: char.color, fontFamily: "sans-serif", transition: "color 0.4s", letterSpacing: "0.05em" }}>
          DOOMSDAY
        </span>
        <div className="flex flex-col gap-1.5">
          {[28, 20, 14].map(w => (
            <div key={w} style={{ width: w, height: 2, background: "rgba(240,242,240,0.5)" }} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        <motion.div
          key={`img-${index}`}
          custom={direction}
          variants={imgVariants}
          initial="enter" animate="center" exit="exit"
          transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="absolute pointer-events-none z-10"
          style={{
            top: 0, bottom: 0, left: "34%", right: "14%",
            display: "flex", alignItems: "center", justifyContent: "center",
            transform: `perspective(1000px) rotateY(${parallax.x * 0.4}deg) rotateX(${-parallax.y * 0.4}deg) translate3d(${parallax.x * 0.6}px, ${parallax.y * 0.4}px, 0)`,
            transition: "transform 0.25s ease-out",
          }}
        >
          {charImgEl}
        </motion.div>
      </AnimatePresence>

      <div className="absolute z-20"
        style={{ bottom: 80, left: 40, maxWidth: 420 }}>
        <AnimatePresence mode="wait">
          <motion.p key={`crumb-${index}`} custom={direction} variants={textVariants}
            initial="enter" animate="center" exit="exit" transition={{ duration: 0.35 }}
            className="mb-3 text-xs" style={{ color: "rgba(240,242,240,0.35)", fontFamily: "sans-serif" }}>
            {char.category} / <span style={{ color: "rgba(240,242,240,0.65)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}>{char.actor}</span>
          </motion.p>
        </AnimatePresence>
        <AnimatePresence mode="wait">
          <motion.h2 key={`name-${index}`} custom={direction} variants={textVariants}
            initial="enter" animate="center" exit="exit" transition={{ duration: 0.4, delay: 0.04 }}
            style={{ fontSize: "clamp(28px, 4vw, 52px)", fontWeight: 900, fontFamily: "sans-serif", color: char.color, letterSpacing: "-0.01em", lineHeight: 1, marginBottom: 12, textShadow: `0 0 40px ${char.glow}`, transition: "color 0.4s" }}>
            {char.name}
          </motion.h2>
        </AnimatePresence>
        <AnimatePresence mode="wait">
          <motion.p key={`desc-${index}`} custom={direction} variants={textVariants}
            initial="enter" animate="center" exit="exit" transition={{ duration: 0.4, delay: 0.08 }}
            style={{ fontSize: 13, lineHeight: 1.8, color: "rgba(240,242,240,0.48)", fontFamily: "sans-serif", marginBottom: 20 }}>
            {char.desc}
          </motion.p>
        </AnimatePresence>
        <div className="flex items-center gap-5">
          {SOCIALS.map(s => (
            <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" title={s.label}
              className="transition-all duration-300"
              style={{ color: "rgba(240,242,240,0.35)" }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = char.color)}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = "rgba(240,242,240,0.35)")}
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      <div className="absolute z-20" style={{ bottom: 0, left: "34%", right: "14%", display: "flex", justifyContent: "space-between", alignItems: "stretch" }}>
        <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} onClick={() => goManual(-1)}
          style={{ width: 80, height: 56, background: "rgba(255,255,255,0.06)", border: "none", borderTop: "1px solid rgba(255,255,255,0.1)", color: "rgba(240,242,240,0.7)", fontSize: 18, cursor: "pointer", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          ←
        </motion.button>
        {navDotsEl}
        <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} onClick={() => goManual(1)}
          style={{ width: 80, height: 56, background: char.color, border: "none", color: "#fff", fontSize: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.4s" }}>
          →
        </motion.button>
      </div>

      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#040608] to-transparent pointer-events-none z-10" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#040608] to-transparent pointer-events-none z-10" />
    </section>
  );
}
