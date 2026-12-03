import type { GalleryItem } from "@/lib/site";
import { blobPath, branchPath, burstPath, scallopPath } from "@/lib/geometry";

// Hand-built SVG drawings of sample projects, in the same plan-drawing language as
// the hero. No photographs are used anywhere on the site.

const INK = "#123d2c";
const MOSS = "#5c9a46";
const LEAF = "#b5d48c";
const WATER = "#bfe3ef";
const SHALE = "#3d6b80";
const GRAVEL = "#e9d7b4";
const DEEP = "#efe4cc";
const SHEET = "#fffaf0";
const FLAG = "#e2673a";

function Tree({ x, y, r, bumps = 9, rot = 0.4 }: { x: number; y: number; r: number; bumps?: number; rot?: number }) {
  return (
    <g>
      <path d={scallopPath(x, y, r, bumps, 0.11)} fill={LEAF} stroke={MOSS} strokeWidth="1.6" />
      <path d={branchPath(x, y, r, 7, rot)} stroke={MOSS} strokeWidth="0.9" />
      <circle cx={x} cy={y} r="2.2" fill={INK} />
    </g>
  );
}

function Fern({ x, y, r = 9 }: { x: number; y: number; r?: number }) {
  return <path d={burstPath(x, y, r, 11, 0.2)} stroke={MOSS} strokeWidth="1.3" strokeLinecap="round" />;
}

function Clump({ x, y, r = 7 }: { x: number; y: number; r?: number }) {
  return <path d={burstPath(x, y, r, 8, 0.5)} stroke={INK} strokeWidth="1" strokeLinecap="round" opacity="0.8" />;
}

function North({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="11" fill={SHEET} stroke={INK} strokeWidth="1" />
      <path d={`M${x} ${y - 8} L${x + 4} ${y + 5} L${x} ${y + 2} L${x - 4} ${y + 5} Z`} fill={INK} />
    </g>
  );
}

function Flag({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x} ${y}v-18`} stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
      <path d={`M${x} ${y - 18} l12 3.6 -12 3.6z`} fill={FLAG} stroke={INK} strokeWidth="0.7" strokeLinejoin="round" />
    </g>
  );
}

function RainGarden() {
  return (
    <>
      <rect x="0" y="0" width="150" height="120" fill={DEEP} stroke={INK} strokeWidth="2" />
      <path d="M0 120 H150 V0" fill="none" stroke={INK} strokeWidth="3" />
      <rect x="140" y="104" width="12" height="12" fill={SHALE} />
      <path d="M152 116 C 190 140, 200 170, 230 182" fill="none" stroke={SHALE} strokeWidth="9" strokeLinecap="round" opacity="0.35" />
      {Array.from({ length: 7 }, (_, i) => {
        const t = i / 6;
        const x = 156 + t * 74;
        const y = 120 + Math.sin(t * Math.PI * 0.9) * 28 + t * 34;
        return <ellipse key={i} cx={x} cy={y} rx="6" ry="4" fill={GRAVEL} stroke={INK} strokeWidth="1" />;
      })}
      <path d={blobPath(282, 206, 82, 52, 2.2, 0.07)} fill={WATER} stroke={SHALE} strokeWidth="1.8" />
      <path d={blobPath(282, 206, 52, 30, 3.1, 0.08)} fill="none" stroke={SHALE} strokeWidth="1" strokeDasharray="4 3" />
      {[
        [250, 190], [272, 214], [300, 196], [318, 222], [262, 236], [296, 240], [240, 214], [330, 200],
      ].map(([x, y], i) => (
        <Clump key={i} x={x} y={y} r={8} />
      ))}
      <Tree x={350} y={80} r={36} />
      <path d="M0 268 H400" stroke={INK} strokeWidth="1" />
      <rect x="0" y="134" width="120" height="134" fill={GRAVEL} opacity="0.7" />
      <North x={378} y={24} />
    </>
  );
}

function Terrace() {
  return (
    <>
      <path d="M0 300 V230 L120 228 V180 L230 178 V120 L400 70 V300 Z" fill={DEEP} />
      <path d="M0 230 L120 228 V180 L230 178 V120 L400 70" fill="none" stroke={INK} strokeWidth="2" />
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2].map((c) => (
          <rect key={`a${row}${c}`} x={104 + (row % 2) * 4 + c * 0} y={182 + row * 11.5} width="16" height="10" rx="2" fill={GRAVEL} stroke={INK} strokeWidth="0.9" />
        )),
      )}
      {[0, 1, 2, 3, 4].map((row) => (
        <rect key={`b${row}`} x={214 + (row % 2) * 4} y={122 + row * 11.5} width="16" height="10" rx="2" fill={GRAVEL} stroke={INK} strokeWidth="0.9" />
      ))}
      <path d="M0 230 L104 229" stroke={INK} strokeWidth="5" opacity="0.15" />
      {[16, 40, 64, 88].map((x, i) => (
        <path key={x} d={`M${x} 231 l${18 - i} 0`} stroke={SHALE} strokeWidth="3" strokeLinecap="round" />
      ))}
      <rect x="30" y="202" width="40" height="4" fill={INK} />
      <path d="M36 206 v22 M64 206 v22" stroke={INK} strokeWidth="2" />
      {[140, 165, 192].map((x, i) => (
        <path key={x} d={scallopPath(x, 168 - i * 2, 12, 8, 0.12)} fill={LEAF} stroke={MOSS} strokeWidth="1.3" />
      ))}
      <path d="M330 92 V40" stroke={INK} strokeWidth="3" />
      <path d={scallopPath(330, 40, 30, 10, 0.1)} fill={LEAF} stroke={MOSS} strokeWidth="1.6" />
      {[260, 290].map((x) => (
        <path key={x} d={scallopPath(x, 104 - (x - 260) * 0.25, 13, 8, 0.12)} fill={MOSS} fillOpacity="0.45" stroke={INK} strokeWidth="1.1" />
      ))}
      <Flag x={240} y={118} />
      <text x="14" y="290" fontSize="11" fill={INK} fontStyle="italic">Section A–A</text>
    </>
  );
}

function Meadow() {
  const clumps: [number, number][] = [];
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 9; c++) {
      const x = 24 + c * 44 + (r % 2) * 20;
      const y = 60 + r * 38;
      // keep the diagonal path clear
      const onPath = Math.abs(y - (60 + (x - 20) * 0.55)) < 26;
      if (!onPath && x < 392) clumps.push([x, y]);
    }
  }
  return (
    <>
      <rect x="0" y="0" width="400" height="34" fill={GRAVEL} />
      <path d="M0 34 H400" stroke={INK} strokeWidth="2" />
      <rect x="300" y="268" width="100" height="32" fill={DEEP} stroke={INK} strokeWidth="2" />
      <path d="M20 34 L40 34 L380 270 L350 270 Z" fill={GRAVEL} stroke={INK} strokeWidth="1.2" />
      {clumps.map(([x, y], i) =>
        i % 3 === 0 ? (
          <path key={i} d={blobPath(x, y, 12, 8, i, 0.18, 16)} fill={MOSS} fillOpacity="0.35" stroke={MOSS} strokeWidth="1" />
        ) : (
          <Clump key={i} x={x} y={y} r={9} />
        ),
      )}
      <Flag x={36} y={30} />
      <North x={380} y={20} />
    </>
  );
}

function Shade() {
  return (
    <>
      <rect x="0" y="0" width="400" height="300" fill={DEEP} />
      <g opacity="0.85">
        <path d={scallopPath(110, 100, 86, 14, 0.08)} fill={LEAF} fillOpacity="0.55" stroke={MOSS} strokeWidth="1.6" />
        <path d={scallopPath(250, 80, 74, 12, 0.08)} fill={LEAF} fillOpacity="0.55" stroke={MOSS} strokeWidth="1.6" />
        <path d={scallopPath(170, 210, 78, 13, 0.08)} fill={LEAF} fillOpacity="0.55" stroke={MOSS} strokeWidth="1.6" />
      </g>
      {[
        [110, 100], [250, 80], [170, 210],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill={INK} />
      ))}
      {[
        [70, 150], [96, 176], [140, 150], [210, 140], [232, 170], [120, 250], [205, 258], [60, 220], [290, 130],
      ].map(([x, y], i) => (
        <Fern key={i} x={x} y={y} r={11} />
      ))}
      {Array.from({ length: 6 }, (_, i) => (
        <ellipse key={i} cx={270 + i * 18} cy={210 + i * 9} rx="9" ry="6" fill={GRAVEL} stroke={INK} strokeWidth="1" />
      ))}
      <rect x="352" y="252" width="40" height="14" rx="2" fill="#a88b62" stroke={INK} strokeWidth="1.2" />
      <North x={378} y={24} />
    </>
  );
}

function Courtyard() {
  const cells = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      cells.push(<rect key={`${r}-${c}`} x={100 + c * 25} y={50 + r * 25} width="25" height="25" fill={(r + c) % 2 ? GRAVEL : SHEET} stroke={INK} strokeWidth="0.6" />);
    }
  }
  return (
    <>
      <rect x="0" y="0" width="400" height="300" fill={DEEP} />
      {cells}
      <rect x="100" y="50" width="200" height="200" fill="none" stroke={INK} strokeWidth="2" />
      {[
        [60, 70, 26, 160], [314, 70, 26, 160], [130, 14, 140, 24], [130, 262, 140, 24],
      ].map(([x, y, w, h], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} rx="3" fill={MOSS} fillOpacity="0.3" stroke={INK} strokeWidth="1.6" />
          {Array.from({ length: Math.round(Math.max(w, h) / 30) }, (_, j) => {
            const horiz = w > h;
            const cx = horiz ? x + 15 + j * 30 : x + w / 2;
            const cy = horiz ? y + h / 2 : y + 15 + j * 30;
            return <Clump key={j} x={cx} y={cy} r={7} />;
          })}
        </g>
      ))}
      <circle cx="200" cy="150" r="22" fill={SHEET} stroke={INK} strokeWidth="1.6" />
      {[0, 1, 2, 3].map((i) => {
        const a = (i * Math.PI) / 2 + Math.PI / 4;
        return <circle key={i} cx={200 + Math.cos(a) * 34} cy={150 + Math.sin(a) * 34} r="7" fill={SHEET} stroke={INK} strokeWidth="1.2" />;
      })}
      <Tree x={352} y={252} r={38} bumps={10} />
      <North x={24} y={24} />
    </>
  );
}

function Kitchen() {
  const beds = [];
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 3; c++) {
      const x = 30 + c * 90;
      const y = 50 + r * 120;
      beds.push(
        <g key={`${r}${c}`}>
          <rect x={x} y={y} width="66" height="92" fill="#a88b62" stroke={INK} strokeWidth="1.6" />
          <rect x={x + 5} y={y + 5} width="56" height="82" fill="#6f5a3e" />
          {Array.from({ length: 3 }, (_, i) => (
            <path key={i} d={`M${x + 10} ${y + 18 + i * 26} H${x + 56}`} stroke={LEAF} strokeWidth="1" strokeDasharray="1 6" />
          ))}
          {Array.from({ length: 6 }, (_, i) => (
            <path key={`p${i}`} d={scallopPath(x + 18 + (i % 2) * 30, y + 18 + Math.floor(i / 2) * 26, 8, 7, 0.14)} fill={LEAF} stroke={MOSS} strokeWidth="1" />
          ))}
        </g>,
      );
    }
  }
  return (
    <>
      <rect x="0" y="0" width="400" height="300" fill={GRAVEL} />
      <g opacity="0.35">
        {Array.from({ length: 60 }, (_, i) => (
          <circle key={i} cx={(i * 67) % 400} cy={(i * 41) % 300} r="1.2" fill={INK} />
        ))}
      </g>
      {beds}
      <rect x="306" y="60" width="72" height="80" fill={DEEP} stroke={INK} strokeWidth="2" />
      <path d="M306 60 L378 140 M378 60 L306 140" stroke={INK} strokeWidth="0.8" />
      <circle cx="342" cy="190" r="20" fill={WATER} stroke={SHALE} strokeWidth="2" />
      <circle cx="342" cy="190" r="11" fill="none" stroke={SHALE} strokeWidth="1" />
      <Flag x={300} y={250} />
      <North x={378} y={276} />
    </>
  );
}

const drawings: Record<GalleryItem["id"], () => React.ReactElement> = {
  "rain-garden": RainGarden,
  terrace: Terrace,
  meadow: Meadow,
  shade: Shade,
  courtyard: Courtyard,
  kitchen: Kitchen,
};

export function GalleryArt({ item, className = "" }: { item: GalleryItem; className?: string }) {
  const Drawing = drawings[item.id];
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label={item.alt} className={className} fontFamily="var(--font-sans)">
      <rect x="0" y="0" width="400" height="300" fill={SHEET} />
      <Drawing />
      <rect x="0.75" y="0.75" width="398.5" height="298.5" fill="none" stroke={INK} strokeWidth="1.5" />
    </svg>
  );
}
