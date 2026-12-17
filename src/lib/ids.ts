import { ORDER_PREFIX } from '../data/contact';

// Unambiguous alphabet: no 0/O/1/I/L. Safe to call from client or server.
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function makeOrderNumber(): string {
  const t = Date.now().toString(36).toUpperCase().slice(-4);
  const bytes =
    typeof crypto !== 'undefined' && crypto.getRandomValues
      ? crypto.getRandomValues(new Uint8Array(2))
      : [Math.floor(Math.random() * 256), Math.floor(Math.random() * 256)];
  let r = '';
  for (const b of Array.from(bytes)) r += ALPHABET[b % ALPHABET.length];
  return `${ORDER_PREFIX}-${t}${r}`;
}

export const ORDER_RE = new RegExp(`^${ORDER_PREFIX}-[A-Z0-9]{4,8}$`);

export function generateEnquiryId(): string {
  return `ENQ-${(Date.now().toString(36) + Math.random().toString(36).slice(2, 6)).toUpperCase()}`;
}
