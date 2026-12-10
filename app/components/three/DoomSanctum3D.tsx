"use client";
import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, OrbitControls, Sparkles } from "@react-three/drei";
import { motion, useInView } from "framer-motion";
import * as THREE from "three";

type ArtifactMode = "mask" | "core" | "surge";

function DoomMask3D({ mode }: { mode: ArtifactMode }) {
  const rootRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  const speed = mode === "surge" ? 2.4 : mode === "core" ? 1.3 : 0.7;
  const eyeIntensity = mode === "surge" ? 4.5 : 2.6;

  // Hood geometry points for Latverian cowl silhouette
  const hoodShape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 1.55);
    s.quadraticCurveTo(1.05, 1.35, 1.18, 0.15);
    s.quadraticCurveTo(1.22, -0.95, 0.78, -1.55);
    s.lineTo(-0.78, -1.55);
    s.quadraticCurveTo(-1.22, -0.95, -1.18, 0.15);
    s.quadraticCurveTo(-1.05, 1.35, 0, 1.55);
    return s;
  }, []);

  const shardPositions = useMemo(
    () => [
      [2.2, 0.8, 0.6],
      [-2.3, -0.5, 0.9],
      [1.7, -1.3, -1.1],
      [-1.8, 1.2, -0.8],
      [0.4, 2.1, -1.2],
      [-0.6, -2.0, 1.0],
    ] as [number, number, number][],
    []
  );

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (rootRef.current) {
      rootRef.current.rotation.y += dt * 0.22 * speed;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += dt * 0.45 * speed;
      ring1Ref.current.rotation.x = 0.75 + Math.sin(t * 0.7) * 0.15;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= dt * 0.35 * speed;
      ring2Ref.current.rotation.y = -0.55 + Math.cos(t * 0.6) * 0.15;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x += dt * 0.3 * speed;
      ring3Ref.current.rotation.y += dt * 0.25 * speed;
    }
    if (coreRef.current) {
      const pulse = 1 + Math.sin(t * 3.2) * (mode === "surge" ? 0.14 : 0.06);
      coreRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group ref={rootRef}>
      <Float speed={2} rotationIntensity={0.25} floatIntensity={0.45}>
        {/* Inner Multiverse Core behind/inside mask */}
        <mesh ref={coreRef} position={[0, 0, -0.15]} visible={mode !== "mask"}>
          <icosahedronGeometry args={[0.85, 2]} />
          <meshStandardMaterial
            color="#059669"
            emissive="#10b981"
            emissiveIntensity={mode === "surge" ? 3.2 : 1.8}
            wireframe
          />
        </mesh>

        {/* 3D Sculpted Doctor Doom Mask Assembly */}
        <group scale={mode === "core" ? 0.85 : 1.05}>
          {/* Dark Emerald Hooded Mantle */}
          <mesh position={[0, 0.05, -0.22]}>
            <extrudeGeometry
              args={[
                hoodShape,
                { depth: 0.45, bevelEnabled: true, bevelThickness: 0.14, bevelSize: 0.12, bevelSegments: 4 },
              ]}
            />
            <meshStandardMaterial color="#063d28" roughness={0.62} metalness={0.25} />
          </mesh>

          {/* Inner Dark Shadow Recess */}
          <mesh position={[0, 0.04, 0.08]}>
            <capsuleGeometry args={[0.66, 0.88, 12, 24]} />
            <meshStandardMaterial color="#030506" roughness={0.9} metalness={0.1} />
          </mesh>

          {/* Brushed Titanium Faceplate (Upper + Jaw Taper) */}
          <mesh position={[0, 0.26, 0.36]}>
            <cylinderGeometry args={[0.62, 0.56, 0.95, 6]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.92} roughness={0.22} />
          </mesh>
          <mesh position={[0, -0.44, 0.34]}>
            <cylinderGeometry args={[0.54, 0.32, 0.72, 6]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.92} roughness={0.25} />
          </mesh>

          {/* Nose Ridge Crest */}
          <mesh position={[0, 0.06, 0.86]} rotation={[0.08, 0, 0]}>
            <boxGeometry args={[0.12, 0.65, 0.14]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.16} />
          </mesh>

          {/* Angular Brow Plates */}
          <mesh position={[-0.28, 0.34, 0.78]} rotation={[0.1, 0.22, -0.18]}>
            <boxGeometry args={[0.42, 0.14, 0.16]} />
            <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.25} />
          </mesh>
          <mesh position={[0.28, 0.34, 0.78]} rotation={[0.1, -0.22, 0.18]}>
            <boxGeometry args={[0.42, 0.14, 0.16]} />
            <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.25} />
          </mesh>

          {/* Glowing Emerald Eyes */}
          <mesh position={[-0.25, 0.18, 0.84]} rotation={[0, 0.18, -0.08]}>
            <boxGeometry args={[0.26, 0.09, 0.08]} />
            <meshStandardMaterial color="#6ee7b7" emissive="#10b981" emissiveIntensity={eyeIntensity} toneMapped={false} />
          </mesh>
          <mesh position={[0.25, 0.18, 0.84]} rotation={[0, -0.18, 0.08]}>
            <boxGeometry args={[0.26, 0.09, 0.08]} />
            <meshStandardMaterial color="#6ee7b7" emissive="#10b981" emissiveIntensity={eyeIntensity} toneMapped={false} />
          </mesh>

          {/* Mouth Grille Block & Vertical Slits */}
          <mesh position={[0, -0.34, 0.74]}>
            <boxGeometry args={[0.48, 0.28, 0.14]} />
            <meshStandardMaterial color="#1e293b" metalness={0.85} roughness={0.35} />
          </mesh>
          {[-0.16, -0.08, 0, 0.08, 0.16].map((x) => (
            <mesh key={x} position={[x, -0.34, 0.82]}>
              <boxGeometry args={[0.025, 0.22, 0.04]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.95} roughness={0.2} />
            </mesh>
          ))}

          {/* Titanium Forehead & Jaw Rivets */}
          {[
            [-0.36, 0.62, 0.72],
            [0.36, 0.62, 0.72],
            [-0.46, 0.44, 0.64],
            [0.46, 0.44, 0.64],
            [-0.38, -0.28, 0.68],
            [0.38, -0.28, 0.68],
            [-0.24, -0.62, 0.56],
            [0.24, -0.62, 0.56],
          ].map((pos, idx) => (
            <mesh key={idx} position={pos as [number, number, number]}>
              <sphereGeometry args={[0.04, 12, 12]} />
              <meshStandardMaterial color="#f1f5f9" metalness={0.95} roughness={0.15} />
            </mesh>
          ))}
        </group>
      </Float>

      {/* Orbital Incursion Rings */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.05, 0.02, 20, 120]} />
        <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={1.6} metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh ref={ring2Ref}>
        <torusGeometry args={[2.55, 0.015, 16, 120]} />
        <meshStandardMaterial color="#94a3b8" emissive="#34d399" emissiveIntensity={0.8} metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh ref={ring3Ref}>
        <torusGeometry args={[3.05, 0.012, 16, 120]} />
        <meshStandardMaterial color="#059669" emissive="#10b981" emissiveIntensity={1.1} wireframe />
      </mesh>

      {/* Orbiting Multiverse Shards */}
      {shardPositions.map((pos, i) => (
        <Float key={i} speed={1.8 + i * 0.2} rotationIntensity={1.5} floatIntensity={0.8}>
          <mesh position={pos} scale={0.18 + (i % 3) * 0.07}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? "#10b981" : "#cbd5e1"}
              emissive={i % 2 === 0 ? "#10b981" : "#059669"}
              emissiveIntensity={mode === "surge" ? 2.2 : 1.0}
              metalness={0.85}
              roughness={0.15}
            />
          </mesh>
        </Float>
      ))}

      <Sparkles count={90} scale={6.5} size={2.2} speed={0.45 * speed} color="#34d399" />
    </group>
  );
}

const MODES: { id: ArtifactMode; label: string; caption: string }[] = [
  { id: "mask",  label: "Sovereign Mask",    caption: "Latverian titanium alloy fused with arcane emerald optics." },
  { id: "core",  label: "Incursion Core",    caption: "Multiversal nexus lattice stabilized by orbital gyro rings." },
  { id: "surge", label: "Overdrive Surge",   caption: "Maximum Doomsday output across collapsing timelines." },
];

export default function DoomSanctum3D() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [mode, setMode] = useState<ArtifactMode>("mask");

  return (
    <section ref={ref} className="relative overflow-hidden" style={{ background: "#040608" }}>
      <div className="w-full h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(16,185,129,0.3), transparent)" }} />

      {/* Ambient emerald glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 60% at 62% 50%, rgba(16,185,129,0.12) 0%, transparent 70%)" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

          {/* Left Copy & Interactive Mode Selector */}
          <div className="lg:col-span-5">
            <motion.p initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}
              style={{ fontSize: 10, letterSpacing: "0.7em", textTransform: "uppercase", color: "var(--doom)", fontFamily: "sans-serif", marginBottom: 14 }}>
              Interactive 3D Sanctum
            </motion.p>
            <motion.h2 initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.85, delay: 0.08 }}
              style={{ fontSize: "clamp(36px, 5.5vw, 72px)", fontWeight: 900, fontFamily: "sans-serif", color: "#fff", letterSpacing: "-0.03em", lineHeight: 0.94, marginBottom: 20 }}>
              The Iron<br /><span className="doom-gradient">Sovereign.</span>
            </motion.h2>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}
              style={{ fontSize: 13, lineHeight: 1.85, color: "rgba(240,242,240,0.45)", fontFamily: "sans-serif", marginBottom: 32, maxWidth: 420 }}>
              Inspect Victor Von Doom's mask and multiversal incursion core in real-time WebGL 3D. Drag to orbit 360 degrees or switch reactor states below.
            </motion.p>

            {/* Interactive 3D State Buttons */}
            <div className="flex flex-col gap-3">
              {MODES.map((m, idx) => {
                const active = m.id === mode;
                return (
                  <button
                    key={m.id}
                    onClick={() => setMode(m.id)}
                    className="text-left transition-all duration-300"
                    style={{
                      padding: "14px 18px",
                      background: active ? "rgba(16,185,129,0.1)" : "rgba(255,255,255,0.02)",
                      border: active ? "1px solid rgba(16,185,129,0.5)" : "1px solid rgba(255,255,255,0.06)",
                      borderLeft: active ? "3px solid var(--doom)" : "1px solid rgba(255,255,255,0.06)",
                      cursor: "pointer",
                    }}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.2em", textTransform: "uppercase", color: active ? "var(--doom)" : "#fff", fontFamily: "sans-serif" }}>
                        0{idx + 1} · {m.label}
                      </span>
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: active ? "var(--doom)" : "rgba(255,255,255,0.15)", boxShadow: active ? "0 0 10px #10b981" : "none" }} />
                    </div>
                    <p style={{ fontSize: 11, color: "rgba(240,242,240,0.42)", fontFamily: "sans-serif", lineHeight: 1.5 }}>
                      {m.caption}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Real-Time 3D WebGL Viewport */}
          <div className="lg:col-span-7 relative" style={{ height: "clamp(420px, 60vh, 620px)" }}>
            <div className="w-full h-full relative overflow-hidden"
              style={{
                border: "1px solid rgba(16,185,129,0.22)",
                background: "radial-gradient(circle at 50% 50%, rgba(16,185,129,0.08) 0%, rgba(4,6,8,0.95) 75%)",
                boxShadow: "0 24px 90px rgba(0,0,0,0.75), inset 0 0 60px rgba(16,185,129,0.06)",
              }}>
              {/* Corner HUD brackets */}
              <span className="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 z-10" style={{ borderColor: "#10b981" }} />
              <span className="pointer-events-none absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 z-10" style={{ borderColor: "#10b981" }} />
              <span className="pointer-events-none absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 z-10" style={{ borderColor: "#10b981" }} />
              <span className="pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 z-10" style={{ borderColor: "#10b981" }} />

              {/* HUD Top Tag */}
              <div className="pointer-events-none absolute top-4 left-6 z-10 flex items-center gap-2">
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981", boxShadow: "0 0 8px #10b981" }} />
                <span style={{ fontSize: 9, letterSpacing: "0.35em", textTransform: "uppercase", color: "rgba(240,242,240,0.55)", fontFamily: "sans-serif" }}>
                  Interactive WebGL · Drag to Orbit
                </span>
              </div>

              <Canvas
                dpr={[1, 2]}
                camera={{ position: [0, 0.2, 6.2], fov: 42 }}
                gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
              >
                <ambientLight intensity={0.45} />
                <directionalLight position={[4, 5, 5]} intensity={2.2} color="#ecfdf5" />
                <pointLight position={[-4, -2, 3]} intensity={3.5} color="#10b981" />
                <pointLight position={[3, 2, -4]} intensity={2.5} color="#34d399" />
                <Environment resolution={128} frames={1}>
                  <Lightformer form="rect" intensity={2.2} color="#d1fae5" position={[0, 5, 4]} scale={[10, 3, 1]} />
                  <Lightformer form="ring" intensity={1.8} color="#10b981" position={[-5, 0, 2]} scale={4} />
                  <Lightformer form="rect" intensity={1.4} color="#94a3b8" position={[5, -2, 3]} scale={[6, 4, 1]} />
                </Environment>
                <DoomMask3D mode={mode} />
                <OrbitControls enableZoom={false} enablePan={false} dampingFactor={0.07} />
              </Canvas>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(16,185,129,0.22), transparent)" }} />
    </section>
  );
}
