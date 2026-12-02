import { blobPath, branchPath, scallopPath } from "@/lib/geometry";

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false" className={className}>
      <path d={scallopPath(20, 20, 13.5, 9, 0.12)} fill="#b9cfa3" stroke="#14342a" strokeWidth="1.8" />
      <path d={branchPath(20, 20, 13.5, 6, 0.5)} stroke="#14342a" strokeWidth="1.2" />
      <circle cx="20" cy="20" r="2.4" fill="#14342a" />
      <path d="M31 5v9" stroke="#14342a" strokeWidth="1.4" />
      <path d="M31 5l7 2.2-7 2.2z" fill="#ff6fa8" stroke="#14342a" strokeWidth="0.6" />
    </svg>
  );
}

/** Topographic contour lines, decorative background for dark bands and page heads. */
export function Contours({ className = "", stroke = "currentColor" }: { className?: string; stroke?: string }) {
  const rings = [0.18, 0.32, 0.46, 0.6, 0.74, 0.88, 1.02, 1.16, 1.3];
  return (
    <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" className={className}>
      <g fill="none" stroke={stroke} strokeWidth="1.2">
        {rings.map((k, i) => (
          <path key={i} d={blobPath(420, 170, 260 * k, 170 * k, 1.3 + i * 0.35, 0.09)} opacity={i % 4 === 3 ? 1 : 0.55} strokeWidth={i % 4 === 3 ? 1.8 : 1.1} />
        ))}
        {rings.slice(0, 5).map((k, i) => (
          <path key={`b${i}`} d={blobPath(70, 360, 160 * k, 110 * k, 4 + i * 0.5, 0.1)} opacity="0.45" />
        ))}
      </g>
    </svg>
  );
}
