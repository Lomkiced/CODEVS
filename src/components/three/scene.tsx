"use client";

import { Environment, Float, Stars } from "@react-three/drei";
import { CVMonogram } from "./cv-monogram";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import { useMousePosition } from "@/hooks/use-mouse-position";

export function Scene() {
  const { progress } = useScrollProgress();
  const mouse = useMousePosition();

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <directionalLight
        position={[5, 5, 5]}
        intensity={0.8}
        color="#ffffff"
      />
      <pointLight position={[-5, -5, -5]} intensity={0.3} color="#00e5ff" />
      <pointLight position={[5, -3, 2]} intensity={0.2} color="#0080ff" />

      {/* Environment for reflections */}
      <Environment preset="night" />

      {/* Background stars */}
      <Stars
        radius={50}
        depth={50}
        count={1500}
        factor={3}
        saturation={0}
        fade
        speed={0.5}
      />

      {/* Main 3D Logo */}
      <Float
        speed={1.5}
        rotationIntensity={0.2}
        floatIntensity={0.3}
        floatingRange={[-0.1, 0.1]}
      >
        <CVMonogram
          mouseX={mouse.x}
          mouseY={mouse.y}
          scrollProgress={progress}
        />
      </Float>
    </>
  );
}
