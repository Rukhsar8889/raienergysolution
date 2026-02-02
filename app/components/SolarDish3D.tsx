"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float } from "@react-three/drei";

export default function SolarDish3D() {
  return (
    <div className="h-[500px] w-full">
      <Canvas camera={{ position: [0, 2, 6] }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />

        <Float speed={1.5} floatIntensity={1}>
          <mesh rotation={[-0.5, 0, 0]}>
            <sphereGeometry args={[1.5, 64, 64]} />
            <meshStandardMaterial
              color="#1e293b"
              metalness={0.6}
              roughness={0.3}
            />
          </mesh>
        </Float>

        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
}
