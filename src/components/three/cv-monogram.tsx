"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Text3D, Center, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

interface CVMonogramProps {
  mouseX: number;
  mouseY: number;
  scrollProgress: number;
}

export function CVMonogram({ mouseX, mouseY, scrollProgress }: CVMonogramProps) {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.Material>(null);

  // Smooth interpolation targets
  const target = useMemo(
    () => ({
      rotationX: 0,
      rotationY: 0,
      positionZ: 0,
      scale: 1,
      positionX: 0,
      positionY: 0,
    }),
    []
  );

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const time = state.clock.elapsedTime;

    // Calculate scroll-based transitions
    const heroEnd = 0.12; // When hero section ends
    const isInHero = scrollProgress < heroEnd;

    // Target values based on scroll position
    if (isInHero) {
      // Hero mode: centered, large
      target.scale = 1;
      target.positionX = 0;
      target.positionY = 0;
      target.positionZ = -scrollProgress * 15; // Parallax Z-depth
    } else {
      // Persistent mode: smaller, bottom-right corner
      const t = Math.min((scrollProgress - heroEnd) / 0.1, 1);
      target.scale = THREE.MathUtils.lerp(1, 0.35, t);
      target.positionX = THREE.MathUtils.lerp(0, 3.5, t);
      target.positionY = THREE.MathUtils.lerp(0, -2.2, t);
      target.positionZ = THREE.MathUtils.lerp(-heroEnd * 15, -1, t);
    }

    // Mouse reactivity — subtle tilt
    target.rotationX = mouseY * 0.15;
    target.rotationY = mouseX * 0.2;

    // Apply smooth interpolation (lerp)
    const lerpSpeed = 3 * delta;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      target.rotationX + Math.sin(time * 0.5) * 0.05,
      lerpSpeed
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      target.rotationY + time * 0.15,
      lerpSpeed
    );

    // Floating bob animation
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      target.positionY + Math.sin(time * 0.8) * 0.15,
      lerpSpeed
    );

    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      target.positionX,
      lerpSpeed
    );

    groupRef.current.position.z = THREE.MathUtils.lerp(
      groupRef.current.position.z,
      target.positionZ,
      lerpSpeed
    );

    // Scale transition
    const currentScale = THREE.MathUtils.lerp(
      groupRef.current.scale.x,
      target.scale,
      lerpSpeed
    );
    groupRef.current.scale.setScalar(currentScale);
  });

  return (
    <group ref={groupRef}>
      <Center>
        <Text3D
          font="/fonts/Inter_Bold.json"
          size={1.2}
          height={0.3}
          curveSegments={12}
          bevelEnabled
          bevelThickness={0.02}
          bevelSize={0.02}
          bevelOffset={0}
          bevelSegments={5}
          letterSpacing={0.05}
        >
          {`CV`}
          <MeshTransmissionMaterial
            ref={materialRef}
            backside
            samples={6}
            thickness={0.5}
            chromaticAberration={0.06}
            anisotropy={0.1}
            distortion={0.2}
            distortionScale={0.3}
            temporalDistortion={0.1}
            transmission={1}
            roughness={0.1}
            color="#00e5ff"
            attenuationColor="#0080ff"
            attenuationDistance={0.6}
          />
        </Text3D>
      </Center>

      {/* Decorative orbiting ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.2, 0.015, 16, 64]} />
        <meshStandardMaterial
          color="#00e5ff"
          emissive="#00e5ff"
          emissiveIntensity={0.5}
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Second ring at different angle */}
      <mesh rotation={[Math.PI / 3, Math.PI / 4, 0]}>
        <torusGeometry args={[2.5, 0.01, 16, 64]} />
        <meshStandardMaterial
          color="#0080ff"
          emissive="#0080ff"
          emissiveIntensity={0.3}
          transparent
          opacity={0.25}
        />
      </mesh>
    </group>
  );
}
