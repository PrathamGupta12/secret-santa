"use client";

import React, { useEffect, useRef } from "react";

interface SnowfallOverlayProps {
  enabled: boolean;
}

interface SnowflakeParticle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  opacity: number;
  tint: "red" | "blush" | "gold";
}

/**
 * Gentle, lightweight canvas snowfall matching the white & Santa-red theme.
 */
export function SnowfallOverlay({ enabled }: SnowfallOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!enabled) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setSize();
    window.addEventListener("resize", setSize);

    const count = Math.min(44, Math.floor(window.innerWidth / 30));
    const tints: SnowflakeParticle["tint"][] = ["blush", "blush", "red", "gold"];
    const flakes: SnowflakeParticle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: 1.6 + Math.random() * 2.4,
      speedY: 0.45 + Math.random() * 0.8,
      speedX: -0.25 + Math.random() * 0.5,
      opacity: 0.22 + Math.random() * 0.28,
      tint: tints[i % tints.length],
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const flake of flakes) {
        flake.y += flake.speedY;
        flake.x += flake.speedX;

        if (flake.y > canvas.height + 6) {
          flake.y = -6;
          flake.x = Math.random() * canvas.width;
        }
        if (flake.x > canvas.width + 6) flake.x = -6;
        if (flake.x < -6) flake.x = canvas.width + 6;

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        if (flake.tint === "red") {
          ctx.fillStyle = `rgba(193, 18, 31, ${flake.opacity * 0.55})`;
        } else if (flake.tint === "gold") {
          ctx.fillStyle = `rgba(197, 155, 39, ${flake.opacity * 0.55})`;
        } else {
          ctx.fillStyle = `rgba(214, 40, 40, ${flake.opacity * 0.3})`;
        }
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", setSize);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40"
    />
  );
}
