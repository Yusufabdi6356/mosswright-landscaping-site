import { CircleAlert } from "lucide-react";

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="field-error">
      <CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 flex-none" />
      <span>{message}</span>
    </p>
  );
}

export function ErrorSummary({
  errors,
  labels,
  idPrefix,
  summaryRef,
}: {
  errors: Record<string, string | undefined>;
  labels: Record<string, string>;
  idPrefix: string;
  summaryRef: React.RefObject<HTMLDivElement | null>;
}) {
  const list = Object.entries(errors).filter(([, v]) => v);
  if (!list.length) return null;
  return (
    <div
      ref={summaryRef}
      tabIndex={-1}
      role="alert"
      data-testid="error-summary"
      className="mb-8 rounded-[var(--radius-field)] border-2 border-error bg-sheet p-4 focus:outline-none focus-visible:outline-3 focus-visible:outline-spruce"
    >
      <p className="font-bold text-error">
        {list.length === 1 ? "One thing needs fixing" : `${list.length} things need fixing`} before we can send this:
      </p>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        {list.map(([k, v]) => (
          <li key={k}>
            <a className="link" href={`#${idPrefix}-${k}`}>
              {labels[k].replace(/\?$/, "")}: {v}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
