import type { CSSProperties } from "react";
import { bezierAt, blobPath, branchPath, burstPath, scallopPath } from "@/lib/geometry";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export const planSchedule = [
  { code: "AC", botanical: "Acer circinatum", common: "vine maple" },
  { code: "AA", botanical: "Amelanchier alnifolia", common: "serviceberry" },
  { code: "MA", botanical: "Mahonia aquifolium", common: "Oregon grape" },
  { code: "PM", botanical: "Polystichum munitum", common: "sword fern" },
  { code: "CO", botanical: "Carex obnupta", common: "slough sedge" },
  { code: "AU", botanical: "Arctostaphylos uva-ursi", common: "kinnikinnick" },
];

const trees = [
  { cx: 104, cy: 196, r: 50, bumps: 11, rot: 0.2 },
  { cx: 508, cy: 92, r: 38, bumps: 9, rot: 0.6 },
  { cx: 178, cy: 318, r: 34, bumps: 9, rot: 1.1 },
];
const shrubs = [
  { cx: 222, cy: 212, r: 13 },
  { cx: 204, cy: 236, r: 12 },
  { cx: 232, cy: 240, r: 12 },
  { cx: 212, cy: 262, r: 11 },
];
const ferns = [
  { cx: 70, cy: 270, r: 11 },
  { cx: 96, cy: 290, r: 10 },
  { cx: 62, cy: 312, r: 10 },
];
const sedges = [
  { cx: 446, cy: 262, r: 8 },
  { cx: 474, cy: 250, r: 9 },
  { cx: 502, cy: 270, r: 8 },
  { cx: 462, cy: 290, r: 8 },
  { cx: 492, cy: 296, r: 7 },
];
const tags = [
  { code: "AC", x: 156, y: 160, from: [130, 178] },
  { code: "AA", x: 540, y: 150, from: [522, 120] },
  { code: "MA", x: 246, y: 284, from: [222, 258] },
  { code: "PM", x: 126, y: 272, from: [104, 284] },
  { code: "CO", x: 394, y: 238, from: [432, 258] },
  { code: "AU", x: 540, y: 330, from: [506, 350] },
] as const;
const stakes: [number, number][] = [
  [34, 30],
  [566, 30],
  [34, 384],
  [566, 384],
];

const stones = Array.from({ length: 8 }, (_, i) =>
  bezierAt([296, 192], [250, 240], [370, 300], [318, 370], i / 7),
);

export function HeroPlan() {
  return (
    <svg
      viewBox="0 0 600 460"
      role="img"
      aria-labelledby="hero-plan-title hero-plan-desc"
      className="block h-auto w-full"
    >
      <title id="hero-plan-title">Sample planting plan, sheet L-1</title>
      <desc id="hero-plan-desc">
        A plan-view drawing of a garden lot. A house sits at the top with a paved patio below it. Stepping
        stones curve from the patio to a gate at the bottom. Vine maples and a serviceberry are drawn as
        scalloped canopies, with Oregon grape, sword ferns and kinnikinnick around them. A downspout feeds a
        rain garden of slough sedge on the right. Pink survey flags mark the four property corners.
      </desc>
      <defs>
        <pattern id="hp-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#14342a" strokeWidth="1" opacity="0.45" />
        </pattern>
        <pattern id="hp-pavers" width="19" height="14.5" patternUnits="userSpaceOnUse" x="200" y="122">
          <rect width="19" height="14.5" fill="#e3e8de" stroke="#14342a" strokeWidth="0.6" />
        </pattern>
        <pattern id="hp-water" width="16" height="9" patternUnits="userSpaceOnUse">
          <path d="M0 5 Q4 2 8 5 T16 5" fill="none" stroke="#4a5d66" strokeWidth="0.7" opacity="0.55" />
        </pattern>
        <pattern id="hp-dots" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.1" fill="#4e7a3a" opacity="0.8" />
          <circle cx="5.5" cy="5.5" r="0.8" fill="#4e7a3a" opacity="0.55" />
        </pattern>
        <marker id="hp-arrow" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L8 4 L0 8 Z" fill="#4a5d66" />
        </marker>
      </defs>

      {/* Sheet and frame */}
      <rect x="0.5" y="0.5" width="599" height="459" rx="3" fill="#fbfcf9" stroke="#14342a" strokeWidth="1.2" />
      <rect className="plan-draw" style={d(0)} pathLength={1} x="10" y="10" width="580" height="440" fill="none" stroke="#14342a" strokeWidth="0.7" />

      {/* Title block */}
      <g className="plan-fade" style={d(250)}>
        <line x1="10" y1="400" x2="590" y2="400" stroke="#14342a" strokeWidth="0.7" />
        <line x1="170" y1="400" x2="170" y2="450" stroke="#14342a" strokeWidth="0.7" />
        <line x1="470" y1="400" x2="470" y2="450" stroke="#14342a" strokeWidth="0.7" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={26 + i * 30} y="414" width="30" height="6" fill={i % 2 ? "#fbfcf9" : "#14342a"} stroke="#14342a" strokeWidth="0.8" />
        ))}
        <text x="26" y="436" fontSize="9.5" fill="#14342a" className="font-sans">0</text>
        <text x="83" y="436" fontSize="9.5" fill="#14342a" className="font-sans">3</text>
        <text x="138" y="436" fontSize="9.5" fill="#14342a" className="font-sans">6 m</text>
        <text x="186" y="423" fontSize="15" fill="#14342a" className="font-display">Mosswright Landscape Co.</text>
        <text x="186" y="440" fontSize="10.5" fill="#4a5d66" className="font-sans">Planting plan for a sample garden</text>
        <text x="484" y="423" fontSize="12" fontWeight="700" fill="#14342a" className="font-sans">Sheet L-1</text>
        <text x="484" y="440" fontSize="10.5" fill="#4a5d66" className="font-sans">Scale 1:100</text>
      </g>

      {/* North arrow */}
      <g className="plan-fade" style={d(400)}>
        <circle cx="78" cy="72" r="17" fill="none" stroke="#14342a" strokeWidth="0.9" />
        <path d="M78 52 L86 80 L78 74 Z" fill="#14342a" />
        <path d="M78 52 L70 80 L78 74 Z" fill="none" stroke="#14342a" strokeWidth="0.9" />
        <text x="74.5" y="48" fontSize="10" fontWeight="700" fill="#14342a" className="font-sans">N</text>
      </g>

      {/* Property line */}
      <rect className="plan-fade" style={d(100)} x="34" y="30" width="532" height="354" fill="none" stroke="#14342a" strokeWidth="1.2" strokeDasharray="16 5 3 5" />

      {/* Groundcover drifts */}
      <path className="plan-fade" style={d(1000)} d={blobPath(446, 356, 70, 17, 3, 0.06)} fill="url(#hp-dots)" stroke="#4e7a3a" strokeWidth="1" strokeDasharray="3 3" />
      <path className="plan-fade" style={d(1050)} d={blobPath(88, 360, 44, 15, 5, 0.06)} fill="url(#hp-dots)" stroke="#4e7a3a" strokeWidth="1" strokeDasharray="3 3" />

      {/* House */}
      <rect className="plan-fade" style={d(500)} x="150" y="30" width="290" height="92" fill="url(#hp-hatch)" />
      <rect className="plan-draw" style={d(150)} pathLength={1} x="150" y="30" width="290" height="92" fill="none" stroke="#14342a" strokeWidth="1.8" />
      <g className="plan-fade" style={d(700)}>
        <rect x="266" y="64" width="58" height="22" rx="2" fill="#fbfcf9" />
        <text x="295" y="79" fontSize="11.5" textAnchor="middle" fill="#14342a" className="font-sans">House</text>
      </g>

      {/* Patio */}
      <rect className="plan-fade" style={d(600)} x="200" y="122" width="190" height="58" fill="url(#hp-pavers)" />
      <rect className="plan-draw" style={d(300)} pathLength={1} x="200" y="122" width="190" height="58" fill="none" stroke="#14342a" strokeWidth="1.3" />
      <g className="plan-fade" style={d(800)}>
        <rect x="322" y="141" width="48" height="20" rx="2" fill="#fbfcf9" />
        <text x="346" y="155" fontSize="11" textAnchor="middle" fill="#14342a" className="font-sans">Patio</text>
      </g>

      {/* Stepping stones */}
      {stones.map((s, i) => (
        <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.angle + 90})`}>
          <ellipse className="plan-grow" style={d(700 + i * 55)} rx="11.5" ry="7.5" fill="#d5dbcf" stroke="#14342a" strokeWidth="1" />
        </g>
      ))}

      {/* Gate */}
      <g className="plan-fade" style={d(1150)}>
        <rect x="300" y="380" width="36" height="8" fill="#fbfcf9" />
        <rect x="297" y="381" width="5" height="6" fill="#14342a" />
        <rect x="334" y="381" width="5" height="6" fill="#14342a" />
        <path d="M302 384 L326 368" stroke="#14342a" strokeWidth="1.4" />
        <path d="M326 368 A28 28 0 0 1 334 384" fill="none" stroke="#14342a" strokeWidth="0.6" strokeDasharray="2 2" />
      </g>

      {/* Rain garden and downspout */}
      <path className="plan-fade" style={d(950)} d={blobPath(472, 274, 62, 42, 2, 0.07)} fill="#c4d9de" />
      <path className="plan-fade" style={d(1050)} d={blobPath(472, 274, 62, 42, 2, 0.07)} fill="url(#hp-water)" />
      <path className="plan-draw" style={d(800)} pathLength={1} d={blobPath(472, 274, 62, 42, 2, 0.07)} fill="none" stroke="#4a5d66" strokeWidth="1.4" />
      <g className="plan-fade" style={d(1300)}>
        <circle cx="436" cy="126" r="3.5" fill="#4a5d66" />
        <path d="M436 130 C 440 170, 452 198, 458 228" fill="none" stroke="#4a5d66" strokeWidth="1.6" strokeDasharray="5 4" markerEnd="url(#hp-arrow)" />
      </g>
      {sedges.map((s, i) => (
        <path key={i} className="plan-grow" style={d(1150 + i * 50)} d={burstPath(s.cx, s.cy, s.r, 12, i)} stroke="#4e7a3a" strokeWidth="1.1" strokeLinecap="round" />
      ))}

      {/* Trees */}
      {trees.map((t, i) => (
        <g key={i} className="plan-grow" style={d(850 + i * 90)}>
          <path d={scallopPath(t.cx, t.cy, t.r, t.bumps)} fill="#b9cfa3" fillOpacity="0.55" stroke="#4e7a3a" strokeWidth="1.5" />
          <path d={branchPath(t.cx, t.cy, t.r, 7, t.rot)} stroke="#4e7a3a" strokeWidth="0.9" opacity="0.8" />
          <circle cx={t.cx} cy={t.cy} r="2.6" fill="#14342a" />
        </g>
      ))}

      {/* Shrubs */}
      {shrubs.map((s, i) => (
        <path key={i} className="plan-grow" style={d(1100 + i * 50)} d={scallopPath(s.cx, s.cy, s.r, 7, 0.14)} fill="#4e7a3a" fillOpacity="0.35" stroke="#14342a" strokeWidth="1" />
      ))}

      {/* Ferns */}
      {ferns.map((f, i) => (
        <path key={i} className="plan-grow" style={d(1200 + i * 50)} d={burstPath(f.cx, f.cy, f.r, 9, i * 0.5)} stroke="#24503f" strokeWidth="1.3" strokeLinecap="round" />
      ))}

      {/* Plant code tags */}
      <g className="plan-fade" style={d(1500)}>
        {tags.map((t) => (
          <g key={t.code}>
            <line x1={t.from[0]} y1={t.from[1]} x2={t.x} y2={t.y} stroke="#14342a" strokeWidth="0.7" />
            <circle cx={t.x} cy={t.y} r="11.5" fill="#fbfcf9" stroke="#14342a" strokeWidth="1" />
            <text x={t.x} y={t.y + 3.4} fontSize="9" fontWeight="700" textAnchor="middle" fill="#14342a" className="font-sans">
              {t.code}
            </text>
          </g>
        ))}
      </g>

      {/* Survey stakes with flagging tape */}
      {stakes.map(([x, y], i) => (
        <g key={i} className="plan-flag" style={d(1750 + i * 70)}>
          <line x1={x} y1={y} x2={x} y2={y - 15} stroke="#14342a" strokeWidth="1.4" />
          <path d={`M${x} ${y - 15} L${x + 13} ${y - 11} L${x} ${y - 7} Z`} fill="#ff6fa8" stroke="#14342a" strokeWidth="0.6" />
          <circle cx={x} cy={y} r="3" fill="#14342a" />
        </g>
      ))}
    </svg>
  );
}
