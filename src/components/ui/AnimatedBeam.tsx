import React, { useEffect, useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface AnimatedBeamProps {
  containerRef: React.RefObject<HTMLElement | null>;
  fromRef: React.RefObject<HTMLElement | null>;
  toRef: React.RefObject<HTMLElement | null>;
  curvature?: number;
  reverse?: boolean;
  duration?: number;
  delay?: number;
  pathColor?: string;
  pathWidth?: number;
  pathOpacity?: number;
  gradientStartColor?: string;
  gradientStopColor?: string;
  startXOffset?: number;
  startYOffset?: number;
  endXOffset?: number;
  endYOffset?: number;
  isActive?: boolean;
  className?: string;
}

interface BeamGeometry {
  pathD: string;
  width: number;
  height: number;
  x1Range: [number, number];
  y1Range: [number, number];
  x2Range: [number, number];
  y2Range: [number, number];
}

export default function AnimatedBeam({
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  duration = 3.2,
  delay = 0,
  pathColor = "rgba(255, 255, 255, 0.25)",
  pathWidth = 1.75,
  pathOpacity = 0.22,
  gradientStartColor = "#00F0FF",
  gradientStopColor = "#7B2CBF",
  startXOffset = 0,
  startYOffset = 0,
  endXOffset = 0,
  endYOffset = 0,
  isActive = false,
  className = "",
}: AnimatedBeamProps) {
  const id = useId();
  const shouldReduceMotion = useReducedMotion();
  const [beam, setBeam] = useState<BeamGeometry | null>(null);

  useEffect(() => {
    const updatePath = () => {
      if (!containerRef.current || !fromRef.current || !toRef.current) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const rectA = fromRef.current.getBoundingClientRect();
      const rectB = toRef.current.getBoundingClientRect();

      const width = containerRect.width;
      const height = containerRect.height;

      const startX =
        rectA.left - containerRect.left + rectA.width / 2 + startXOffset;
      const startY =
        rectA.top - containerRect.top + rectA.height / 2 + startYOffset;
      const endX =
        rectB.left - containerRect.left + rectB.width / 2 + endXOffset;
      const endY =
        rectB.top - containerRect.top + rectB.height / 2 + endYOffset;

      const controlY = startY - curvature;
      const pathD = `M ${startX},${startY} Q ${(startX + endX) / 2},${controlY} ${endX},${endY}`;

      const fromX = reverse ? endX : startX;
      const fromY = reverse ? endY : startY;
      const toX = reverse ? startX : endX;
      const toY = reverse ? startY : endY;

      const dx = toX - fromX;
      const dy = toY - fromY;
      const pulseRatio = 0.35;

      setBeam({
        pathD,
        width,
        height,
        x1Range: [fromX - dx * pulseRatio, toX],
        y1Range: [fromY - dy * pulseRatio, toY],
        x2Range: [fromX, toX + dx * pulseRatio],
        y2Range: [fromY, toY + dy * pulseRatio],
      });
    };

    updatePath();

    const resizeObserver = new ResizeObserver(() => updatePath());
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }
    window.addEventListener("resize", updatePath);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updatePath);
    };
  }, [
    containerRef,
    fromRef,
    toRef,
    curvature,
    reverse,
    startXOffset,
    startYOffset,
    endXOffset,
    endYOffset,
  ]);

  if (!beam || beam.width === 0 || beam.height === 0) {
    return null;
  }

  return (
    <svg
      fill="none"
      width={beam.width}
      height={beam.height}
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none absolute left-0 top-0 transform-gpu ${className}`}
      viewBox={`0 0 ${beam.width} ${beam.height}`}
    >
      {/* Trazo base sutil */}
      <path
        d={beam.pathD}
        stroke={isActive ? gradientStartColor : pathColor}
        strokeWidth={isActive ? pathWidth + 0.6 : pathWidth}
        strokeOpacity={isActive ? 0.5 : pathOpacity}
        strokeLinecap="round"
        className="transition-all duration-300"
      />

      {/* Haz de luz animado direccional hacia el núcleo */}
      {!shouldReduceMotion && (
        <path
          d={beam.pathD}
          strokeWidth={isActive ? pathWidth + 1.5 : pathWidth + 0.6}
          stroke={`url(#${id})`}
          strokeOpacity="1"
          strokeLinecap="round"
        />
      )}

      <defs>
        <motion.linearGradient
          className="transform-gpu"
          id={id}
          gradientUnits="userSpaceOnUse"
          initial={{
            x1: beam.x1Range[0],
            y1: beam.y1Range[0],
            x2: beam.x2Range[0],
            y2: beam.y2Range[0],
          }}
          animate={{
            x1: beam.x1Range,
            y1: beam.y1Range,
            x2: beam.x2Range,
            y2: beam.y2Range,
          }}
          transition={{
            delay,
            duration: isActive ? Math.max(1.3, duration * 0.65) : duration,
            ease: [0.16, 1, 0.3, 1],
            repeat: Infinity,
            repeatDelay: 0.25,
          }}
        >
          <stop offset="0%" stopColor={gradientStartColor} stopOpacity="0" />
          <stop offset="45%" stopColor={gradientStartColor} stopOpacity="1" />
          <stop offset="75%" stopColor={gradientStopColor} stopOpacity="0.95" />
          <stop offset="100%" stopColor={gradientStopColor} stopOpacity="0" />
        </motion.linearGradient>
      </defs>
    </svg>
  );
}
