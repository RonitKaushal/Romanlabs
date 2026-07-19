"use client";

import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Environment } from "@react-three/drei";
import { Suspense } from "react";

function FloatingObjects() {
  return (
    <>
      {/* Box */}
      <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
        <mesh position={[-2, 1, -2]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#39FF14" wireframe />
        </mesh>
      </Float>

      {/* Sphere */}
      <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5}>
        <mesh position={[2.5, -0.5, -1]}>
          <sphereGeometry args={[0.7, 32, 32]} />
          <meshStandardMaterial color="#E6E6FA" roughness={0.1} metalness={0.8} />
        </mesh>
      </Float>

      {/* Torus */}
      <Float speed={2.5} rotationIntensity={1} floatIntensity={3}>
        <mesh position={[-1.5, -1.5, 0]}>
          <torusGeometry args={[0.5, 0.2, 16, 100]} />
          <meshStandardMaterial color="#87CEEB" />
        </mesh>
      </Float>

      {/* Dodecahedron */}
      <Float speed={1} rotationIntensity={2.5} floatIntensity={1}>
        <mesh position={[1.5, 1.5, -3]}>
          <dodecahedronGeometry args={[0.8]} />
          <meshStandardMaterial color="#8A0303" roughness={0.4} />
        </mesh>
      </Float>
    </>
  );
}

export default function HeroScene() {
  return (
    <div style={{ width: "100%", height: "100%", position: "absolute", top: 0, left: 0, zIndex: -1 }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 10]} intensity={1} />
          <spotLight position={[-10, 10, -10]} intensity={0.8} color="#39FF14" />
          
          <FloatingObjects />
          
          <Environment preset="city" />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        </Suspense>
      </Canvas>
    </div>
  );
}
