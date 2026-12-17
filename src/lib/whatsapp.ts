import { REPLY, SITE_NAME, SITE_URL } from '../data/contact';
import { findMethod, money, paymentTermsLines } from './payment';
import type { PaymentField, StoredOrder } from './types';

export const toWhatsAppNumber = (phone: string) => phone.replace(/\D/g, '');

// Admin -> customer messages open with the bold business name.
export const WA_HEADER = `*${SITE_NAME}*`;

function adminText(body: string | string[]) {
  return [WA_HEADER, '', ...(Array.isArray(body) ? body : [body])].join('\n');
}
// Customer -> business messages open with a literal greeting so the inbox knows the site.
function customerText(body: string | string[]) {
  return [`Hi ${SITE_NAME},`, '', ...(Array.isArray(body) ? body : [body])].join('\n');
}

export const waMessageText = adminText;

export function waLinkTo(phone: string, body: string | string[]) {
  return `https://wa.me/${toWhatsAppNumber(phone)}?text=${encodeURIComponent(adminText(body))}`;
}

export function waLink(body: string | string[]) {
  return `https://wa.me/${toWhatsAppNumber(REPLY.channels.whatsapp)}?text=${encodeURIComponent(customerText(body))}`;
}

export function waPaymentConfirmationLink(ref: string) {
  return waLink(`I've completed payment for order ${ref}.`);
}

export function waPaymentDetailsMessage(order: StoredOrder, methodId: string, fields: PaymentField[]) {
  const method = findMethod(methodId);
  return [
    `Hi ${order.customerName.split(' ')[0] || 'there'}, here are the payment details for ${order.orderNumber}.`,
    `Amount due: ${money(order.amountDue)}`,
    '',
    method.opening,
    ...fields.map((f) => `${f.label}: ${f.value}`),
    '',
    ...paymentTermsLines(order.orderNumber).map((l) => `- ${l}`),
    '',
    `Full details: ${SITE_URL}/order/payment-details?id=${order.orderNumber}`,
  ];
}

export function waPaymentDetailsLink(order: StoredOrder, methodId: string, fields: PaymentField[]) {
  return waLinkTo(order.customerPhone, waPaymentDetailsMessage(order, methodId, fields));
}
