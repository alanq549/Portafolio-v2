import React, { useState } from "react";
import { useReducedMotion } from "framer-motion";

interface SpotlightCardProps {
  children: React.ReactNode;
  spotlightColor?: string;
  borderGlowColor?: string;
  className?: string;
  innerClassName?: string;
}

export default function SpotlightCard({
  children,
  spotlightColor = "rgba(0, 240, 255, 0.14)",
  borderGlowColor = "rgba(123, 44, 191, 0.45)",
  className = "",
  innerClassName = "",
}: SpotlightCardProps) {
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });
  const shouldReduceMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      style={{
        background: coords.active
          ? `radial-gradient(280px circle at ${coords.x}% ${coords.y}%, ${borderGlowColor}, rgba(255,255,255,0.12) 45%, rgba(255,255,255,0.04) 100%)`
          : "linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.04) 48%, rgba(255,255,255,0.1) 100%)",
      }}
      className={`relative p-px rounded-2xl transition-[background] duration-300 ${className}`}
    >
      <div
        className={`relative h-full w-full rounded-[15px] bg-[#080910]/65 backdrop-blur-xl overflow-hidden ${innerClassName}`}
        style={{
          boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.08)",
        }}
      >
        {/* Spotlight radial sutil sobre la superficie */}
        <div
          aria-hidden="true"
          style={{
            opacity: coords.active ? 1 : 0,
            background: `radial-gradient(340px circle at ${coords.x}% ${coords.y}%, ${spotlightColor}, transparent 70%)`,
          }}
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        />
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  );
}
