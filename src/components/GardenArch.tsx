/** Arched illustration of a finished front garden, used in the home hero. */
export function GardenArch({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 500 600"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Illustration of a finished front garden with planted beds, a stone path and a rain garden"
      className={className}
    >
      <rect width="500" height="600" fill="#bfe3ef" />
      <circle cx="380" cy="130" r="58" fill="#f4b740" />
      <path d="M0 300 C120 250 220 290 320 260 C400 240 460 250 500 240 V600 H0Z" fill="#8fbf5a" />
      <path d="M0 360 C140 320 260 350 500 320 V600 H0Z" fill="#5c9a46" />
      <path d="M210 600 C230 520 250 450 270 380 L300 380 C290 450 290 520 300 600Z" fill="#e9d7b4" />
      <g fill="#d9c398">
        <ellipse cx="262" cy="560" rx="26" ry="10" />
        <ellipse cx="270" cy="505" rx="22" ry="8" />
        <ellipse cx="276" cy="455" rx="18" ry="7" />
        <ellipse cx="282" cy="412" rx="14" ry="6" />
      </g>
      <ellipse cx="400" cy="470" rx="78" ry="26" fill="#7cc4e4" />
      <g fill="#2f6b3a">
        <path d="M40 470c10-60 30-90 40-100 10 10 30 40 40 100z" />
        <path d="M110 500c8-50 24-74 32-82 8 8 24 32 32 82z" />
      </g>
      <g>
        <circle cx="70" cy="540" r="26" fill="#f2a7a0" />
        <circle cx="140" cy="560" r="20" fill="#e2673a" />
        <circle cx="180" cy="520" r="16" fill="#f4b740" />
        <circle cx="350" cy="540" r="22" fill="#f2a7a0" />
        <circle cx="440" cy="550" r="26" fill="#f4b740" />
        <circle cx="470" cy="420" r="18" fill="#e2673a" />
      </g>
      <g stroke="#2f6b3a" strokeWidth="4" strokeLinecap="round">
        <path d="M340 470v-34M356 474v-40M372 470v-30M430 474v-38M446 470v-30" />
      </g>
    </svg>
  );
}
