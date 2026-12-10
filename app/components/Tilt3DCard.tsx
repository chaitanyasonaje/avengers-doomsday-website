"use client";
import { useRef, useState } from "react";

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  accent?: string;
  maxTilt?: number;
  onClick?: () => void;
}

export default function Tilt3DCard({
  children,
  className = "",
  style = {},
  accent = "#10b981",
  maxTilt = 9,
  onClick,
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)");
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * maxTilt * 2;
    const ry = (px - 0.5) * maxTilt * 2;
    setTransform(`perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.02,1.02,1.02)`);
    setGlare({ x: px * 100, y: py * 100, opacity: 1 });
  }

  function handleLeave() {
    setTransform("perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)");
    setGlare(g => ({ ...g, opacity: 0 }));
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      className={className}
      style={{
        ...style,
        transform,
        transformStyle: "preserve-3d",
        transition: glare.opacity ? "transform 0.1s ease-out" : "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
        willChange: "transform",
      }}
    >
      {/* Dynamic cursor-tracking 3D specular highlight */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          opacity: glare.opacity,
          transition: "opacity 0.3s ease",
          background: `radial-gradient(circle 220px at ${glare.x}% ${glare.y}%, ${accent}22 0%, transparent 72%)`,
        }}
      />

      {/* Corner HUD brackets */}
      <span className="pointer-events-none absolute top-1.5 left-1.5 w-2 h-2 border-t border-l z-10" style={{ borderColor: `${accent}66` }} />
      <span className="pointer-events-none absolute bottom-1.5 right-1.5 w-2 h-2 border-b border-r z-10" style={{ borderColor: `${accent}66` }} />

      {children}
    </div>
  );
}
