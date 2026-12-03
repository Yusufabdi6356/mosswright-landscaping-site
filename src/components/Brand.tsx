/** Logo mark: forest-green disc with a sun-yellow sprout. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false" className={className}>
      <circle cx="20" cy="20" r="19" fill="#123d2c" />
      <path d="M20 31V14M20 20c-5 0-8-3-8-8 5 0 8 3 8 8zm0 4c5 0 8-3 8-8-5 0-8 3-8 8z" fill="#f4b740" stroke="#f4b740" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}
