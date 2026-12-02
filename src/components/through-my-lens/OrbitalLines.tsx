import { useImperativeHandle, useRef, type Ref } from 'react';

export interface OrbitalLinesHandle {
  getContainer: () => HTMLDivElement | null;
  getPaths: () => SVGPathElement[];
  getNodes: () => SVGGElement[];
}

interface OrbitalLinesProps {
  ref?: Ref<OrbitalLinesHandle>;
}

const COLLAGE_NODES = [
  { cx: 1330, cy: 136, r: 2.5 },
  { cx: 356, cy: 332, r: 1.8 },
];

/**
 * Delicate SVG orbital arcs and illuminated champagne/taupe dot nodes
 * sweeping behind the photographic collage and off toward the right edge.
 */
export function OrbitalLines({ ref }: OrbitalLinesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const nodeRefs = useRef<(SVGGElement | null)[]>([]);

  useImperativeHandle(ref, () => ({
    getContainer: () => containerRef.current,
    getPaths: () => pathRefs.current.filter((el): el is SVGPathElement => el !== null),
    getNodes: () => nodeRefs.current.filter((el): el is SVGGElement => el !== null),
  }));

  return (
    <div ref={containerRef} className="tml-orbital-layer" aria-hidden="true">
      <svg
        className="tml-orbital-svg"
        viewBox="0 0 1440 420"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="tmlNodeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#6c5845" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#c7b097" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#c7b097" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Primary sweeping right arc visible exiting collage toward upper-right */}
        <path
          ref={(el) => {
            pathRefs.current[0] = el;
          }}
          d="M 1035 375 C 1155 245, 1265 135, 1465 108"
          stroke="#B9A38C"
          strokeWidth="0.95"
          strokeOpacity="0.72"
        />

        {/* Secondary sweeping lower arc across left-to-right */}
        <path
          ref={(el) => {
            pathRefs.current[1] = el;
          }}
          d="M -40 275 C 320 385, 890 365, 1480 210"
          stroke="#D0BBA4"
          strokeWidth="0.8"
          strokeOpacity="0.55"
        />

        {/* Subtle partial circular curve behind central wedding print */}
        <path
          ref={(el) => {
            pathRefs.current[2] = el;
          }}
          d="M 480 410 A 390 310 0 0 1 1180 45"
          stroke="#D0BBA4"
          strokeWidth="0.85"
          strokeOpacity="0.48"
        />

        {COLLAGE_NODES.map((node, idx) => (
          <g
            key={`${node.cx}-${node.cy}`}
            ref={(el) => {
              nodeRefs.current[idx] = el;
            }}
          >
            <circle cx={node.cx} cy={node.cy} r={node.r * 4.5} fill="url(#tmlNodeGlow)" />
            <circle cx={node.cx} cy={node.cy} r={node.r} fill="#5c4a39" fillOpacity="0.88" />
          </g>
        ))}
      </svg>
    </div>
  );
}
