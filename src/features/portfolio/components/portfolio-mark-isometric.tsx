"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { useCallback, useId, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const VIEWBOX = "0 0 420 240";

/** Isometric block letter S (front face). */
function blockSFrontPaths(offsetX: number) {
  const x = offsetX;
  return {
    top: `M ${x} 24 h 72 v 18 h -46 v 34 h 46 v 18 h -72 v -18 h 46 v -34 h -46 z`,
    bottom: `M ${x} 122 h 72 v 18 h -46 v 34 h 46 v 18 h -72 v -18 h 46 v -34 h -46 z`,
  };
}

const LEFT = blockSFrontPaths(36);
const RIGHT = blockSFrontPaths(228);

const FACE_FILLS = [
  { d: LEFT.top, hatch: 0.12 },
  { d: LEFT.bottom, hatch: 0.12 },
  { d: RIGHT.top, hatch: 0.12 },
  { d: RIGHT.bottom, hatch: 0.12 },
];

const TOP_FACES = [
  { d: `M 64 24 L 92 10 L 164 10 L 136 24 Z`, hatch: 0.08 },
  { d: `M 64 122 L 92 108 L 164 108 L 136 122 Z`, hatch: 0.08 },
  { d: `M 256 24 L 284 10 L 356 10 L 328 24 Z`, hatch: 0.08 },
  { d: `M 256 122 L 284 108 L 356 108 L 328 122 Z`, hatch: 0.08 },
];

const SIDE_FACES = [
  { d: `M 108 42 L 136 28 L 136 46 L 108 60 Z`, hatch: 0.06 },
  { d: `M 108 140 L 136 126 L 136 144 L 108 158 Z`, hatch: 0.06 },
  { d: `M 300 42 L 328 28 L 328 46 L 300 60 Z`, hatch: 0.06 },
  { d: `M 300 140 L 328 126 L 328 144 L 300 158 Z`, hatch: 0.06 },
];

const STROKE_OUTLINE = [
  LEFT.top,
  LEFT.bottom,
  RIGHT.top,
  RIGHT.bottom,
  ...TOP_FACES.map((f) => f.d),
  ...SIDE_FACES.map((f) => f.d),
];

export function PortfolioMarkIsometric({
  className,
  ...props
}: React.ComponentProps<typeof motion.svg>) {
  const rawId = useId();
  const hatchId = `hatch-${rawId}`;
  const glowId = `glow-${rawId}`;

  const svgRef = useRef<SVGSVGElement>(null);
  const reducedMotion = useReducedMotion();
  const [pressed, setPressed] = useState(false);
  const [coarse, setCoarse] = useState(false);

  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const glowBackground = useMotionTemplate`radial-gradient(circle at ${glowX}% ${glowY}%, currentColor 0%, transparent 55%)`;

  const updatePointer = useCallback(
    (clientX: number, clientY: number) => {
      const el = svgRef.current;
      if (!el || reducedMotion || coarse) return;
      const rect = el.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * 100;
      const y = ((clientY - rect.top) / rect.height) * 100;
      glowX.set(x);
      glowY.set(y);
    },
    [coarse, glowX, glowY, reducedMotion]
  );

  return (
    <motion.svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox={VIEWBOX}
      className={cn("touch-none select-none", className)}
      onPointerEnter={(e) => {
        setCoarse(e.pointerType === "touch");
        updatePointer(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => updatePointer(e.clientX, e.clientY)}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      aria-hidden
      {...props}
    >
      <defs>
        <pattern
          id={hatchId}
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="6"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
        </pattern>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.35" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth="1"
        strokeDasharray="4 6"
      >
        <line x1="20" y1="200" x2="400" y2="40" />
        <line x1="20" y1="220" x2="400" y2="60" />
      </g>

      <motion.g
        animate={{ y: pressed && !reducedMotion && !coarse ? 10 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 35 }}
      >
        {[...TOP_FACES, ...SIDE_FACES].map((face, i) => (
          <path
            key={`side-${i}`}
            d={face.d}
            fill={`url(#${hatchId})`}
            fillOpacity={face.hatch}
          />
        ))}

        {FACE_FILLS.map((face, i) => (
          <path
            key={`front-${i}`}
            d={face.d}
            fill={`url(#${hatchId})`}
            fillOpacity={face.hatch + 0.04}
          />
        ))}

        {!reducedMotion && !coarse && (
          <motion.rect
            x="0"
            y="0"
            width="420"
            height="240"
            fill={glowBackground}
            fillOpacity={0.45}
            style={{ mixBlendMode: "multiply" }}
            className="pointer-events-none dark:mix-blend-screen"
          />
        )}

        <g
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          fill="none"
        >
          {STROKE_OUTLINE.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
      </motion.g>
    </motion.svg>
  );
}