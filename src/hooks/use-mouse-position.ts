"use client";

import { useState, useEffect, useCallback } from "react";

interface MousePosition {
  x: number; // normalized -1 to 1
  y: number; // normalized -1 to 1
  clientX: number;
  clientY: number;
}

export function useMousePosition(): MousePosition {
  const [position, setPosition] = useState<MousePosition>({
    x: 0,
    y: 0,
    clientX: 0,
    clientY: 0,
  });

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = -(e.clientY / window.innerHeight) * 2 + 1;

    setPosition({
      x,
      y,
      clientX: e.clientX,
      clientY: e.clientY,
    });
  }, []);

  useEffect(() => {
    let ticking = false;
    let lastEvent: MouseEvent | null = null;

    const onMouseMove = (e: MouseEvent) => {
      lastEvent = e;
      if (!ticking) {
        requestAnimationFrame(() => {
          if (lastEvent) {
            handleMouseMove(lastEvent);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    return () => window.removeEventListener("mousemove", onMouseMove);
  }, [handleMouseMove]);

  return position;
}
