import { useImperativeHandle, useRef, type Ref } from 'react';

export interface OrbitalGraphicsHandle {
  getPrimaryOrbit: () => SVGPathElement | null;
  getSecondaryArc: () => SVGPathElement | null;
  getNodes: () => SVGGElement[];
  getContainer: () => HTMLDivElement | null;
}

interface OrbitalGraphicsProps {
  ref?: Ref<OrbitalGraphicsHandle>;
}

const ORBIT_NODES = [
  { cx: 196, cy: 294, r: 2.3 },
  { cx: 618, cy: 112, r: 2 },
  { cx: 1222, cy: 274, r: 2.4 },
  { cx: 924, cy: 368, r: 1.8 },
];

/**
 * Precision SVG elliptical orbit and subtle background arc sweeping around
 * and behind the three floating creative-world panels.
 */
export function OrbitalGraphics({ ref }: OrbitalGraphicsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const primaryOrbitRef = useRef<SVGPathElement>(null);
  const secondaryArcRef = useRef<SVGPathElement>(null);
  const nodeRefs = useRef<(SVGGElement | null)[]>([]);

  useImperativeHandle(ref, () => ({
    getContainer: () => containerRef.current,
    getPrimaryOrbit: () => primaryOrbitRef.current,
    getSecondaryArc: () => secondaryArcRef.current,
    getNodes: () => nodeRefs.current.filter((el): el is SVGGElement => el !== null),
  }));

  return (
    <div ref={containerRef} className="immersive-orbit-layer" aria-hidden="true">
      <svg
        className="immersive-orbit-svg"
        viewBox="0 0 1440 460"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="immersiveOrbitStroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fff9f0" stopOpacity="0.1" />
            <stop offset="24%" stopColor="#fff9f0" stopOpacity="0.52" />
            <stop offset="50%" stopColor="#fff9f0" stopOpacity="0.34" />
            <stop offset="76%" stopColor="#fff9f0" stopOpacity="0.56" />
            <stop offset="100%" stopColor="#fff9f0" stopOpacity="0.1" />
          </linearGradient>

          <linearGradient id="immersiveArcStroke" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fff9f0" stopOpacity="0.06" />
            <stop offset="48%" stopColor="#fff9f0" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#fff9f0" stopOpacity="0.06" />
          </linearGradient>

          <radialGradient id="immersiveNodeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fffaf2" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#f5e6d2" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#f5e6d2" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Secondary sweeping architectural background arc */}
        <path
          ref={secondaryArcRef}
          d="M -60 398 C 340 165, 1020 118, 1500 356"
          stroke="url(#immersiveArcStroke)"
          strokeWidth="0.7"
        />

        {/* Primary tilted elliptical orbit passing behind & around the 3 panels */}
        <path
          ref={primaryOrbitRef}
          d="M 52 246 A 670 138 -2.2 1 0 1392 195 A 670 138 -2.2 1 0 52 246 Z"
          stroke="url(#immersiveOrbitStroke)"
          strokeWidth="0.85"
        />

        {/* Luminous subtle orbital nodes */}
        {ORBIT_NODES.map((node, idx) => (
          <g
            key={`${node.cx}-${node.cy}`}
            ref={(el) => {
              nodeRefs.current[idx] = el;
            }}
          >
            <circle cx={node.cx} cy={node.cy} r={node.r * 4.4} fill="url(#immersiveNodeGlow)" />
            <circle cx={node.cx} cy={node.cy} r={node.r} fill="#fffaf2" fillOpacity="0.9" />
          </g>
        ))}
      </svg>
    </div>
  );
}
