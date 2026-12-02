// Plain validation helpers shared by the contact and quote forms.

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function required(value: string, message: string) {
  return value.trim() ? undefined : message;
}

export function email(value: string) {
  if (!value.trim()) return "Enter your email address so we can reply.";
  if (!EMAIL_RE.test(value.trim())) return "Enter an email address like name@example.com.";
  return undefined;
}

export function phone(value: string, optional = true) {
  const digits = value.replace(/\D/g, "");
  if (!digits) return optional ? undefined : "Enter a phone number.";
  if (digits.length < 10 || digits.length > 15) return "Enter a phone number with 10 to 15 digits, or leave it blank.";
  return undefined;
}

export type Errors<K extends string> = Partial<Record<K, string>>;

export function firstError<K extends string>(order: K[], errors: Errors<K>) {
  return order.find((k) => errors[k]);
}

/** A short reference so the success screen has something concrete to quote back. */
export function demoReference(prefix: string) {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${n}`;
}

/** Simulated network delay for demo submissions. Nothing leaves the browser. */
export function fakeSend(ms = 700) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}
