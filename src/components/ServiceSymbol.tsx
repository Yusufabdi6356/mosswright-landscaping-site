import type { ServiceSymbol as Kind } from "@/lib/site";

// Line icons, one per service. Decorative: the service name always sits next to each.
// They draw in currentColor so they read on every tile colour.
export function ServiceSymbol({ kind, className = "" }: { kind: Kind; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {kind === "plan" && (
        <>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18M9 21V9" />
        </>
      )}
      {kind === "planting" && <path d="M12 21v-9M12 12c-4 0-6-2-6-6 4 0 6 2 6 6zm0 3c4 0 6-2 6-6-4 0-6 2-6 6z" />}
      {kind === "stone" && <path d="M3 20h18M5 20l2-6h10l2 6M8 14l1-4h6l1 4" />}
      {kind === "water" && <path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z" />}
      {kind === "seasons" && (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" />
        </>
      )}
    </svg>
  );
}

/**
 * Tile colours per service, as in the approved design. Every pair passes WCAG AA for
 * normal text: white on clay 4.6:1, green on sun 6.8:1, cream on green 10.7:1,
 * green on sky 6.3:1, green on blush 6.2:1.
 */
export const serviceTone: Record<Kind, { tile: string; price: string; muted: string; chip: string }> = {
  plan: { tile: "bg-clay text-white on-clay", price: "", muted: "text-white", chip: "bg-clay text-white" },
  planting: { tile: "bg-sun text-spruce", price: "", muted: "text-spruce", chip: "bg-sun text-spruce" },
  stone: { tile: "bg-spruce text-paper on-dark", price: "text-sun", muted: "text-sage", chip: "bg-spruce text-sun" },
  water: { tile: "bg-sky text-spruce", price: "", muted: "text-spruce", chip: "bg-sky text-spruce" },
  seasons: { tile: "bg-blush text-spruce", price: "", muted: "text-spruce", chip: "bg-blush text-spruce" },
};
