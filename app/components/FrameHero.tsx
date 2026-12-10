"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const HeroDepth3D = dynamic(() => import("./three/HeroDepth3D"), { ssr: false });

gsap.registerPlugin(ScrollTrigger);

const FIRST_FRAME = 1;
const LAST_FRAME  = 180;
const TOTAL       = LAST_FRAME - FIRST_FRAME + 1;
const PAD = (n: number) => String(n).padStart(3, "0");
const URL = (i: number) => `/frames/ezgif-frame-${PAD(i)}.jpg`;

const CAPTIONS = [
  { at: 0.05, text: "A new sovereign rises.", sub: "Victor Von Doom steps out of the shadows." },
  { at: 0.28, text: "The Sentinels march.", sub: "Every timeline bows to Latverian steel." },
  { at: 0.52, text: "Heroes unite across worlds.", sub: "Avengers. X-Men. Fantastic Four." },
  { at: 0.76, text: "17.12.26 is Doomsday.", sub: "The final reckoning begins." },
];

const RELEASE = new Date("2026-12-17T00:00:00");

function useHeroCountdown() {
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const tick = () => {
      const diff = RELEASE.getTime() - Date.now();
      if (diff <= 0) return;
      setT({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return t;
}

export default function FrameHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef    = useRef<HTMLCanvasElement>(null);
  const titleRef     = useRef<HTMLDivElement>(null);
  const timerRef     = useRef<HTMLDivElement>(null);
  const captionRefs  = useRef<(HTMLDivElement | null)[]>([]);
  const framesRef    = useRef<HTMLImageElement[]>([]);
  const frameObj     = useRef({ idx: 0 });
  const ctxRef       = useRef<CanvasRenderingContext2D | null>(null);
  const { d, h, m, s } = useHeroCountdown();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setTilt({ rx: -ny * 6, ry: nx * 8 });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctxRef.current = ctx;

    function resize() {
      if (!canvas || !ctxRef.current) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width  = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctxRef.current.imageSmoothingEnabled = true;
      ctxRef.current.imageSmoothingQuality = "high";
      draw(frameObj.current.idx);
    }

    function draw(raw: number) {
      const img = framesRef.current[Math.round(raw)];
      if (!img?.complete || img.naturalWidth === 0 || !canvas || !ctxRef.current) return;
      ctxRef.current.clearRect(0, 0, canvas.width, canvas.height);
      const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
      const w = img.naturalWidth * scale, h = img.naturalHeight * scale;
      ctxRef.current.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
    }

    for (let i = FIRST_FRAME; i <= LAST_FRAME; i++) {
      const img = new Image();
      img.src = URL(i);
      img.onload = () => { if (i === FIRST_FRAME) { resize(); draw(0); } };
      framesRef.current.push(img);
    }

    window.addEventListener("resize", resize);
    resize();

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.2,
      },
    });

    // Frame scrub
    tl.to(frameObj.current, {
      idx: TOTAL - 1,
      ease: "none",
      duration: 1,
      onUpdate: () => draw(frameObj.current.idx),
    }, 0);

    // Title fades out as scroll begins
    tl.to(titleRef.current, { opacity: 0, y: -40, duration: 0.08 }, 0.06);

    // Captions
    captionRefs.current.forEach((el, i) => {
      if (!el) return;
      const start = CAPTIONS[i].at;
      tl.fromTo(el, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.07 }, start);
      tl.to(el, { opacity: 0, y: -20, duration: 0.06 }, start + 0.16);
    });

    // Timer fades in after half the scroll
    if (timerRef.current) {
      tl.fromTo(timerRef.current,
        { opacity: 0, y: -16 },
        { opacity: 1, y: 0, duration: 0.08 },
        0.5
      );
    }

    return () => {
      window.removeEventListener("resize", resize);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div id="hero-section" ref={containerRef} style={{ height: "600vh", position: "relative" }}>
      <div className="sticky top-0 w-full overflow-hidden" style={{ height: "100vh" }}>

        {/* Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        {/* Real-time 3D WebGL depth embers & orbital incursion rings */}
        <HeroDepth3D />

        {/* Dark cinematic vignette */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 85% 85% at 50% 50%, transparent 35%, rgba(4,6,8,0.72) 100%)" }} />

        {/* Subtle bottom fade into next section */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#040608] to-transparent pointer-events-none" />

        {/* Release countdown: top right, hidden until mid-scroll */}
        <div ref={timerRef} className="absolute pointer-events-none"
          style={{ top: "clamp(72px, 10vh, 110px)", right: "clamp(24px, 5vw, 72px)", opacity: 0 }}>
          <p style={{ fontSize: 8, letterSpacing: "0.6em", textTransform: "uppercase", color: "rgba(16,185,129,0.6)", fontFamily: "sans-serif", textAlign: "right", marginBottom: 10 }}>
            Doomsday Clock
          </p>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 6 }}>
            {[{ v: d, l: "D" }, { v: h, l: "H" }, { v: m, l: "M" }, { v: s, l: "S" }].map(({ v, l }, i, arr) => (
              <div key={l} style={{ display: "flex", alignItems: "flex-start", gap: 6 }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{
                    fontSize: "clamp(22px, 3.5vw, 38px)",
                    fontWeight: 900,
                    fontFamily: "sans-serif",
                    color: "#fff",
                    letterSpacing: "-0.04em",
                    lineHeight: 1,
                    textShadow: "0 0 30px rgba(16,185,129,0.35)",
                    fontVariantNumeric: "tabular-nums",
                    padding: "8px 10px 6px",
                    background: "rgba(4,6,8,0.6)",
                    backdropFilter: "blur(10px)",
                    borderTop: "1px solid rgba(16,185,129,0.45)",
                    minWidth: "clamp(42px, 5vw, 58px)",
                  }}>
                    {String(v).padStart(2, "0")}
                  </div>
                  <div style={{ fontSize: 7, letterSpacing: "0.35em", textTransform: "uppercase", color: "rgba(16,185,129,0.45)", fontFamily: "sans-serif", marginTop: 5 }}>
                    {l}
                  </div>
                </div>
                {i < arr.length - 1 && (
                  <span style={{ fontSize: "clamp(14px, 2.5vw, 22px)", color: "rgba(16,185,129,0.35)", fontWeight: 300, paddingTop: 6, fontFamily: "sans-serif" }}>:</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Emerald scan line */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.03]">
          <div className="w-full h-32 bg-gradient-to-b from-transparent via-emerald-500 to-transparent"
            style={{ animation: "scanline 5s linear infinite" }} />
        </div>

        {/* Vault grid */}
        <div className="absolute inset-0 web-bg pointer-events-none opacity-30" />

        {/* INITIAL TITLE (fades out on scroll, reacts with 3D mouse perspective) */}
        <div
          ref={titleRef}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
          style={{
            zIndex: 6,
            transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition: "transform 0.25s ease-out",
            transformStyle: "preserve-3d",
          }}
        >
          <p className="text-[10px] tracking-[0.8em] uppercase mb-6"
            style={{ color: "var(--doom)", fontFamily: "sans-serif" }}>
            Marvel Studios Presents
          </p>
          <h1 className="font-black uppercase leading-none" style={{ fontFamily: "sans-serif" }}>
            <span className="block text-6xl md:text-8xl lg:text-9xl"
              style={{
                color: "#fff",
                letterSpacing: "-0.02em",
                textShadow: "0 0 80px rgba(16,185,129,0.45), 0 4px 40px rgba(0,0,0,0.85)",
              }}>
              AVENGERS
            </span>
            <span className="block text-3xl md:text-5xl lg:text-6xl mt-3 italic"
              style={{
                color: "var(--doom)",
                letterSpacing: "0.14em",
                textShadow: "0 0 60px rgba(16,185,129,0.7)",
              }}>
              DOOMSDAY
            </span>
          </h1>
          <div className="mt-8 flex items-center gap-4">
            <div className="h-px w-16" style={{ background: "rgba(16,185,129,0.5)" }} />
            <span className="text-xs tracking-[0.4em] uppercase" style={{ color: "rgba(240,242,240,0.55)", fontFamily: "sans-serif" }}>
              In Cinemas December 17, 2026
            </span>
            <div className="h-px w-16" style={{ background: "rgba(16,185,129,0.5)" }} />
          </div>
        </div>

        {/* Scroll captions: left side */}
        <div className="absolute pointer-events-none"
          style={{ left: "clamp(24px, 5vw, 72px)", bottom: "clamp(80px, 12vh, 130px)", width: "clamp(280px, 38vw, 520px)" }}>
          {CAPTIONS.map((c, i) => (
            <div key={c.text} ref={(el) => { captionRefs.current[i] = el; }}
              className="absolute bottom-0" style={{ opacity: 0, left: 0 }}>
              {/* Small emerald accent line */}
              <div style={{ width: 28, height: 2, background: "var(--doom)", marginBottom: 10, opacity: 0.85 }} />
              <p style={{
                fontSize: "clamp(15px, 1.8vw, 22px)",
                fontWeight: 400,
                fontStyle: "italic",
                fontFamily: "Georgia, serif",
                color: "rgba(240,242,240,0.92)",
                letterSpacing: "0.01em",
                lineHeight: 1.4,
                textShadow: "0 2px 20px rgba(0,0,0,1), 0 0 40px rgba(0,0,0,0.8)",
              }}>
                {c.text}
              </p>
              {c.sub && (
                <p style={{
                  marginTop: 8,
                  fontSize: "clamp(8px, 0.9vw, 11px)",
                  letterSpacing: "0.35em",
                  textTransform: "uppercase",
                  color: "rgba(16,185,129,0.9)",
                  fontFamily: "sans-serif",
                  textShadow: "0 0 16px rgba(16,185,129,0.5)",
                }}>
                  {c.sub}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60" style={{ zIndex: 7 }}>
          <span className="text-[9px] tracking-[0.5em] uppercase" style={{ color: "var(--doom)", fontFamily: "sans-serif" }}>Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-[#10b981] to-transparent animate-pulse" />
        </div>
      </div>
    </div>
  );
}
