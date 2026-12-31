'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import type { Mesh } from 'three';

import { useRef, useState } from 'react';

function CloverGeometry({ hovered }: { hovered: boolean }) {
  const group = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (!group.current) return;
    const targetSpeed = hovered ? 2.2 : 0.4;
    group.current.rotation.z += delta * targetSpeed;
    const targetScale = hovered ? 1.15 : 1;
    group.current.scale.x += (targetScale - group.current.scale.x) * 0.15;
    group.current.scale.y += (targetScale - group.current.scale.y) * 0.15;
    group.current.scale.z += (targetScale - group.current.scale.z) * 0.15;
  });

  const petalOffsets = [0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2];

  return (
    <mesh ref={group}>
      {petalOffsets.map((angle, i) => (
        <mesh key={i} position={[0, 0, 0]} rotation={[0, 0, angle]}>
          <mesh position={[0.32, 0, 0]}>
            <sphereGeometry args={[0.34, 24, 24]} />
            <meshStandardMaterial color="#1a1a19" roughness={0.35} metalness={0.1} />
          </mesh>
        </mesh>
      ))}
      <mesh>
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshStandardMaterial color="#1a1a19" roughness={0.35} metalness={0.1} />
      </mesh>
    </mesh>
  );
}

export default function CloverMark() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="h-8 w-8 cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-hidden>
      <Canvas camera={{ position: [0, 0, 3], fov: 40 }} gl={{ alpha: true, antialias: true }} dpr={[1, 2]}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[2, 2, 3]} intensity={1.1} />
        <CloverGeometry hovered={hovered} />
      </Canvas>
    </div>
  );
}
