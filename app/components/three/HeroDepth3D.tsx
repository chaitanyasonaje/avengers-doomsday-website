"use client";
import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Embers({ count = 240 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const [positions, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
      spd[i] = 0.25 + Math.random() * 0.75;
    }
    return [pos, spd];
  }, [count]);

  useFrame((state, dt) => {
    if (!ref.current) return;
    const attr = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += dt * 0.28 * speeds[i];
      arr[i * 3]     += Math.sin(state.clock.elapsedTime * 0.5 + i) * dt * 0.08;
      if (arr[i * 3 + 1] > 5) arr[i * 3 + 1] = -5;
    }
    attr.needsUpdate = true;

    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, state.pointer.x * 0.14, 0.05);
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, -state.pointer.y * 0.08, 0.05);
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        color="#34d399"
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function RiftRings() {
  const groupRef = useRef<THREE.Group>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);

  useFrame((state, dt) => {
    if (ring1.current) {
      ring1.current.rotation.z += dt * 0.09;
      ring1.current.rotation.x = 0.55 + Math.sin(state.clock.elapsedTime * 0.35) * 0.08;
    }
    if (ring2.current) {
      ring2.current.rotation.z -= dt * 0.07;
      ring2.current.rotation.y = -0.35 + Math.cos(state.clock.elapsedTime * 0.3) * 0.08;
    }
    if (groupRef.current) {
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, state.pointer.x * 0.45, 0.05);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, state.pointer.y * 0.28, 0.05);
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -2.5]}>
      <mesh ref={ring1}>
        <torusGeometry args={[3.6, 0.012, 16, 120]} />
        <meshBasicMaterial color="#10b981" transparent opacity={0.22} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh ref={ring2}>
        <torusGeometry args={[4.4, 0.01, 16, 120]} />
        <meshBasicMaterial color="#6ee7b7" transparent opacity={0.14} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

export default function HeroDepth3D() {
  return (
    <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 50 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        style={{ width: "100%", height: "100%", background: "transparent" }}
      >
        <Embers count={220} />
        <RiftRings />
      </Canvas>
    </div>
  );
}
