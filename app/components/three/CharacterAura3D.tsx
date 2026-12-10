"use client";
import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function AuraScene({ color }: { color: string }) {
  const coreRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ptsRef = useRef<THREE.Points>(null);

  const count = 140;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 1.6 + Math.random() * 2.5;
      arr[i * 3]     = Math.cos(a) * r;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 4.5;
      arr[i * 3 + 2] = Math.sin(a) * r - 1;
    }
    return arr;
  }, []);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.25;
      coreRef.current.rotation.x += dt * 0.12;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.35;
      ringARef.current.rotation.x = 0.75 + Math.sin(t * 0.5) * 0.1;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= dt * 0.28;
      ringBRef.current.rotation.y = -0.6 + Math.cos(t * 0.45) * 0.1;
    }
    if (ptsRef.current) {
      ptsRef.current.rotation.y += dt * 0.12;
      ptsRef.current.position.x = THREE.MathUtils.lerp(ptsRef.current.position.x, state.pointer.x * 0.3, 0.05);
    }
  });

  return (
    <group position={[0.4, 0, -1]}>
      <mesh ref={coreRef} scale={2.4}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.1} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh ref={ringARef}>
        <torusGeometry args={[2.5, 0.015, 16, 100]} />
        <meshBasicMaterial color={color} transparent opacity={0.45} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh ref={ringBRef}>
        <torusGeometry args={[3.1, 0.012, 16, 100]} />
        <meshBasicMaterial color={color} transparent opacity={0.25} blending={THREE.AdditiveBlending} />
      </mesh>
      <points ref={ptsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.055}
          color={color}
          transparent
          opacity={0.75}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

export default function CharacterAura3D({ color }: { color: string }) {
  return (
    <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 2 }}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 46 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        style={{ width: "100%", height: "100%", background: "transparent" }}
      >
        <AuraScene color={color} />
      </Canvas>
    </div>
  );
}
