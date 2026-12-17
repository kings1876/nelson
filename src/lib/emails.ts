import { REPLY, SITE_NAME, SITE_URL } from '../data/contact';
import { findMethod, money, paymentTermsLines } from './payment';
import type { PaymentField, StoredEnquiry, StoredOrder } from './types';

// Light shell on purpose: Zoho and Gmail dark mode force-invert dark email bodies.
const C = { page: '#F2F4F0', card: '#FFFFFF', ink: '#1B2320', soft: '#6A746E', faint: '#9AA39D', rule: '#E2E5DF' };
const ACCENT = REPLY.brand.primary;
const HEADER = REPLY.brand.headerDark;

export const esc = (s: unknown) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const label = (t: string) =>
  `<div style="font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${C.faint};margin-bottom:3px">${esc(t)}</div>`;

const field = (l: string, valueHtml: string, mb = 14) =>
  `<div style="margin-bottom:${mb}px">${label(l)}<div style="font-size:14px;color:${C.ink};line-height:1.5">${valueHtml}</div></div>`;

const divider = `<div style="height:1px;background:${C.rule};margin:18px 0"></div>`;

const callout = (inner: string) =>
  `<div style="background:#FBF6EF;border-left:3px solid ${ACCENT};padding:12px 14px;border-radius:4px;font-size:13px;color:${C.ink};line-height:1.6">${inner}</div>`;

const button = (href: string, text: string) =>
  `<a href="${esc(href)}" style="display:inline-block;background:${HEADER};color:#FFFFFF;text-decoration:none;font-size:13px;font-weight:700;padding:11px 20px;border-radius:999px">${esc(text)} &rarr;</a>`;

function shell(o: { eyebrow: string; title: string; meta?: string; body: string }) {
  return `<!doctype html><html><body style="margin:0;padding:0;background:${C.page};font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.page};padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:${C.card};border-radius:12px;overflow:hidden">
<tr><td style="background:${HEADER};padding:22px 26px">
<div style="font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:${ACCENT}">${esc(o.eyebrow)}</div>
<div style="font-size:22px;font-weight:700;color:#FFFFFF;margin-top:4px">${esc(o.title)}</div>
${o.meta ? `<div style="font-size:12px;color:#B8C2D0;margin-top:4px">${esc(o.meta)}</div>` : ''}
</td></tr>
<tr><td style="height:3px;background:${ACCENT};font-size:0;line-height:0">&nbsp;</td></tr>
<tr><td style="padding:24px 26px">${o.body}</td></tr>
<tr><td style="background:#FAFBF9;padding:14px 26px;font-size:11px;color:${C.faint};border-top:1px solid ${C.rule}">${esc(SITE_NAME)} &middot; ${esc(SITE_URL.replace('https://', ''))}</td></tr>
</table></td></tr></table></body></html>`;
}

const itemsHtml = (o: StoredOrder) =>
  o.items
    .map(
      (i) =>
        `<div style="padding:6px 0;border-bottom:1px solid ${C.rule};font-size:14px;color:${C.ink}">${esc(i.quantity)} &times; ${esc(i.name)}${
          i.priceRange ? ` <span style="color:${C.soft};font-size:12px">(${esc(i.priceRange)})</span>` : ''
        }</div>`
    )
    .join('');

const firstName = (n: string) => n.trim().split(/\s+/)[0] || 'there';

export function shopOrderNotification(o: StoredOrder) {
  const adminUrl = `${SITE_URL}/admin/orders/${encodeURIComponent(o.orderNumber)}`;
  return {
    subject: `New quote request ${o.orderNumber} from ${o.customerName}`,
    html: shell({
      eyebrow: 'New quote request',
      title: o.orderNumber,
      meta: new Date(o.createdAt).toUTCString(),
      body:
        field('Customer', `${esc(o.customerName)}${o.company ? ` &middot; ${esc(o.company)}` : ''}`) +
        field('Email', `<a href="mailto:${esc(o.customerEmail)}" style="color:${C.ink}">${esc(o.customerEmail)}</a>`) +
        field('Phone', esc(o.customerPhone)) +
        field('Delivery zip', esc(o.zipCode || 'n/a')) +
        divider +
        label('Units requested') +
        itemsHtml(o) +
        (o.notes ? divider + field('Notes', esc(o.notes).replace(/\n/g, '<br>')) : '') +
        `<div style="margin-top:22px">${button(adminUrl, 'Reply in Dashboard')}</div>`,
    }),
  };
}

export function orderConfirmation(o: StoredOrder) {
  return {
    subject: `We received your quote request ${o.orderNumber}`,
    html: shell({
      eyebrow: 'Quote request received',
      title: o.orderNumber,
      meta: REPLY.headerTagline,
      body:
        `<p style="font-size:14px;color:${C.ink};line-height:1.6;margin:0 0 16px">Hi ${esc(firstName(o.customerName))}, thanks for your request. Our dispatch desk is preparing a landed quote for delivery to <strong>${esc(o.zipCode || 'your site')}</strong> and will email it to you shortly.</p>` +
        label('Your request') +
        itemsHtml(o) +
        `<p style="font-size:13px;color:${C.soft};line-height:1.6;margin:18px 0 0">Watch for a follow-up email with the quote and payment details. Questions? Reply to this email or call ${esc(REPLY.channels.whatsapp)}.</p>`,
    }),
  };
}

export function enquiryNotification(e: StoredEnquiry) {
  const adminUrl = `${SITE_URL}/admin/enquiries/${encodeURIComponent(e.id)}`;
  const meta = Object.entries(e.meta || {})
    .map(([k, v]) => field(k, esc(v)))
    .join('');
  return {
    subject: `New ${e.type} enquiry from ${e.name}`,
    html: shell({
      eyebrow: `New ${e.type} enquiry`,
      title: e.name,
      meta: e.id,
      body:
        field('Email', `<a href="mailto:${esc(e.email)}" style="color:${C.ink}">${esc(e.email)}</a>`) +
        (e.phone ? field('Phone', esc(e.phone)) : '') +
        meta +
        divider +
        field('Message', esc(e.message).replace(/\n/g, '<br>')) +
        `<div style="margin-top:22px">${button(adminUrl, 'Reply in Dashboard')}</div>`,
    }),
  };
}

export function paymentDetailsEmail(o: StoredOrder, methodId: string, fields: PaymentField[]) {
  const method = findMethod(methodId);
  const pageUrl = `${SITE_URL}/order/payment-details?id=${encodeURIComponent(o.orderNumber)}`;
  const confirmUrl = `${SITE_URL}/order/confirm-payment?id=${encodeURIComponent(o.orderNumber)}`;
  const terms = paymentTermsLines(o.orderNumber)
    .map((l) => `<div style="margin:2px 0">&bull; ${esc(l)}</div>`)
    .join('');
  return {
    subject: `Payment details for ${o.orderNumber}`,
    html: shell({
      eyebrow: 'Payment details',
      title: o.orderNumber,
      meta: method.label,
      body:
        `<p style="font-size:14px;color:${C.ink};line-height:1.6;margin:0 0 16px">Hi ${esc(firstName(o.customerName))}, ${esc(method.opening)}</p>` +
        field('Amount due', `<strong style="font-size:20px">${esc(money(o.amountDue))}</strong>`) +
        fields.map((f) => field(f.label, esc(f.value), 10)).join('') +
        divider +
        callout(terms) +
        `<div style="margin-top:22px">${button(pageUrl, 'Open payment details (tap to copy)')}</div>` +
        `<p style="font-size:13px;color:${C.soft};margin:16px 0 0">Already paid? <a href="${esc(confirmUrl)}" style="color:${C.ink}">Send us your payment confirmation</a>.</p>`,
    }),
  };
}

export function paymentConfirmedNotification(o: StoredOrder, note?: string) {
  return {
    subject: `Payment confirmation uploaded for ${o.orderNumber}`,
    html: shell({
      eyebrow: 'Payment confirmation',
      title: o.orderNumber,
      meta: o.customerName,
      body:
        field('Customer', `${esc(o.customerName)} &middot; ${esc(o.customerEmail)}`) +
        field('Amount due', esc(money(o.amountDue))) +
        (note ? field('Note from customer', esc(note).replace(/\n/g, '<br>')) : '') +
        `<p style="font-size:13px;color:${C.soft}">The customer's screenshot is attached.</p>` +
        `<div style="margin-top:18px">${button(`${SITE_URL}/admin/orders/${encodeURIComponent(o.orderNumber)}`, 'Open order')}</div>`,
    }),
  };
}

export function enquiryReplyEmail(e: StoredEnquiry, reply: string) {
  return {
    subject: `Re: your enquiry to ${SITE_NAME}`,
    html: shell({
      eyebrow: 'Reply to your enquiry',
      title: SITE_NAME,
      meta: REPLY.headerTagline,
      body:
        `<p style="font-size:14px;color:${C.ink};line-height:1.7;margin:0 0 18px">Hi ${esc(firstName(e.name))},</p>` +
        `<div style="font-size:14px;color:${C.ink};line-height:1.7">${esc(reply).replace(/\n/g, '<br>')}</div>` +
        divider +
        label('Your original message') +
        `<div style="font-size:13px;color:${C.soft};line-height:1.6">${esc(e.message).replace(/\n/g, '<br>')}</div>`,
    }),
  };
}
