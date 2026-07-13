"use client";

import { useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Preload, PerformanceMonitor } from "@react-three/drei";
import { Scene } from "./scene";

export default function CanvasProvider() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ width: "100vw", height: "100vh" }}
    >
      <Canvas
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        camera={{ position: [0, 0, 6], fov: 45 }}
        style={{ background: "transparent" }}
      >
        <PerformanceMonitor
          onDecline={() => {
            // Auto-reduce quality on low-end devices
          }}
        >
          <Scene />
          <Preload all />
        </PerformanceMonitor>
      </Canvas>
    </div>
  );
}
