import { REPLY } from '../data/contact';
import type { PaymentField } from './types';

const KNOWN_LABELS = [
  'account name', 'account number', 'routing number', 'bank name', 'branch code', 'sort code',
  'beneficiary name', 'beneficiary', 'swift code', 'swift', 'bic code', 'bic', 'iban',
  'wallet address', 'wallet', 'network', 'memo', 'destination tag', 'tag',
  'paypal email', 'paypal.me', 'paypal', 'zelle', 'payment link', 'reference',
].sort((a, b) => b.length - a.length);

const LABEL_PATTERN = new RegExp(
  `^(${KNOWN_LABELS.map((l) => l.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\s*[:\\-]?\\s+(.+)$`,
  'i'
);

const titleCase = (s: string) => s.replace(/\S+/g, (w) => w[0].toUpperCase() + w.slice(1).toLowerCase());

/**
 * Splits one pasted blob into individually copyable fields. Three tiers:
 * 1. "Label: value" (any label works), 2. a known label word without a colon,
 * 3. a bare line becomes "Detail". No code change is ever needed for a new payment rail.
 */
export function parsePaymentDetail(text: string): PaymentField[] {
  const lines = String(text || '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  let unlabeled = 0;
  return lines.map((line) => {
    const colonIdx = line.indexOf(':');
    // Skip URLs: "https://..." has a colon but is a value, not a label.
    if (colonIdx > 0 && colonIdx < line.length - 1 && !/^https?:\/\//i.test(line)) {
      return { label: line.slice(0, colonIdx).trim(), value: line.slice(colonIdx + 1).trim() };
    }
    const match = line.match(LABEL_PATTERN);
    if (match) return { label: titleCase(match[1]), value: match[2].trim() };
    unlabeled += 1;
    return { label: unlabeled > 1 ? `Detail ${unlabeled}` : 'Detail', value: line };
  });
}

export function money(n: number | null | undefined): string {
  if (n === null || n === undefined || Number.isNaN(n)) return 'To be confirmed';
  return new Intl.NumberFormat(REPLY.currency.locale, {
    style: 'currency',
    currency: REPLY.currency.code,
  }).format(n);
}

export const findMethod = (id: string) =>
  REPLY.paymentMethods.find((m) => m.id === id) ?? REPLY.paymentMethods[REPLY.paymentMethods.length - 1];

// Single source for the payment terms: WhatsApp text, email HTML and composer preview all read this.
export function paymentTermsLines(ref: string): string[] {
  return [
    `Use ${ref} as your payment reference.`,
    'Send us your payment confirmation (a screenshot is fine) once you have paid.',
    REPLY.dispatchLine,
  ];
}
