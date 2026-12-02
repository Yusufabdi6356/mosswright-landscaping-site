import type { ServiceSymbol as Kind } from "@/lib/site";
import { burstPath, scallopPath } from "@/lib/geometry";

// Plan-drawing symbols, one per service. Decorative: the service name sits next to each.
export function ServiceSymbol({ kind, className = "" }: { kind: Kind; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" className={className} fill="none">
      {kind === "plan" && (
        <>
          <rect x="6" y="8" width="36" height="32" rx="1.5" stroke="#14342a" strokeWidth="1.6" />
          <path d="M6 33h36" stroke="#14342a" strokeWidth="1.2" />
          <path d={scallopPath(19, 20, 7, 8)} fill="#b9cfa3" stroke="#4e7a3a" strokeWidth="1.3" />
          <circle cx="19" cy="20" r="1.3" fill="#14342a" />
          <path d="M33 13l3 10-3-2.3-3 2.3z" fill="#14342a" />
          <path d="M10 37h8" stroke="#14342a" strokeWidth="2" />
          <path d="M18 37h8" stroke="#14342a" strokeWidth="0.8" />
        </>
      )}
      {kind === "planting" && (
        <>
          <path d={scallopPath(24, 23, 13, 9)} fill="#b9cfa3" stroke="#4e7a3a" strokeWidth="1.6" />
          <path d={scallopPath(13, 35, 5.5, 7, 0.14)} fill="#4e7a3a" fillOpacity="0.4" stroke="#14342a" strokeWidth="1.1" />
          <path d={scallopPath(35, 36, 5, 7, 0.14)} fill="#4e7a3a" fillOpacity="0.4" stroke="#14342a" strokeWidth="1.1" />
          <path d="M24 23l7-6M24 23l-8-4M24 23l1 9M24 23l-6 6" stroke="#4e7a3a" strokeWidth="1" />
          <circle cx="24" cy="23" r="1.6" fill="#14342a" />
        </>
      )}
      {kind === "stone" && (
        <>
          <rect x="6" y="6" width="36" height="20" rx="1.5" fill="#e3e8de" stroke="#14342a" strokeWidth="1.5" />
          <path d="M18 6v20M30 6v20M6 16h36" stroke="#14342a" strokeWidth="1" />
          {[
            [14, 33, -20],
            [24, 38, -5],
            [34, 42, 15],
          ].map(([x, y, a], i) => (
            <ellipse key={i} cx={x} cy={y} rx="5.5" ry="3.6" transform={`rotate(${a} ${x} ${y})`} fill="#d5dbcf" stroke="#14342a" strokeWidth="1.2" />
          ))}
        </>
      )}
      {kind === "water" && (
        <>
          <path d="M8 6v10" stroke="#4a5d66" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M8 16c2 6 6 9 11 11" stroke="#4a5d66" strokeWidth="1.5" strokeDasharray="3 2.5" />
          <ellipse cx="29" cy="32" rx="14" ry="10" fill="#c4d9de" stroke="#4a5d66" strokeWidth="1.5" />
          <path d="M20 31q3-2 6 0t6 0" stroke="#4a5d66" strokeWidth="0.9" />
          <path d={burstPath(33, 34, 5, 9)} stroke="#4e7a3a" strokeWidth="1.1" strokeLinecap="round" />
        </>
      )}
      {kind === "seasons" && (
        <>
          <circle cx="24" cy="24" r="16" stroke="#14342a" strokeWidth="1.6" />
          <path d="M24 8v32M8 24h32" stroke="#14342a" strokeWidth="1" />
          <path d="M24 24 L24 8 A16 16 0 0 1 40 24 Z" fill="#b9cfa3" />
          <path d="M24 24 L40 24 A16 16 0 0 1 24 40 Z" fill="#4e7a3a" fillOpacity="0.55" />
          <path d="M24 24 L24 40 A16 16 0 0 1 8 24 Z" fill="#d5dbcf" />
          <path d="M24 24 L8 24 A16 16 0 0 1 24 8 Z" fill="#c4d9de" />
          <circle cx="24" cy="24" r="16" stroke="#14342a" strokeWidth="1.6" />
          <circle cx="24" cy="24" r="2" fill="#14342a" />
        </>
      )}
    </svg>
  );
}
