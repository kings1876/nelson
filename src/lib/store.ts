import { ORDER_PREFIX } from '../data/contact';
import { getRedis } from './redis';
import type { PaymentDetails, StoredEnquiry, StoredOrder } from './types';

const ORDERS = `${ORDER_PREFIX.toLowerCase()}:orders`;
const ENQUIRIES = `${ORDER_PREFIX.toLowerCase()}:enquiries`;

function parse<T>(v: unknown): T {
  return (typeof v === 'string' ? JSON.parse(v) : v) as T;
}
const newestFirst = (a: { createdAt: string }, b: { createdAt: string }) =>
  new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();

async function list<T extends { createdAt: string }>(key: string): Promise<T[]> {
  const redis = getRedis();
  if (!redis) return [];
  const all = await redis.hgetall<Record<string, unknown>>(key);
  if (!all) return [];
  return Object.values(all)
    .map((v) => parse<T>(v))
    .sort(newestFirst);
}

async function get<T>(key: string, id: string): Promise<T | null> {
  const redis = getRedis();
  if (!redis) return null;
  const raw = await redis.hget(key, id);
  return raw ? parse<T>(raw) : null;
}

export async function saveOrder(order: StoredOrder) {
  await getRedis()?.hset(ORDERS, { [order.orderNumber]: JSON.stringify(order) });
}
export const listOrders = () => list<StoredOrder>(ORDERS);
export const getOrder = (id: string) => get<StoredOrder>(ORDERS, id);
export async function deleteOrder(id: string) {
  await getRedis()?.hdel(ORDERS, id);
}
export async function setOrderAmount(id: string, amountDue: number | null) {
  const order = await getOrder(id);
  if (!order) return;
  order.amountDue = amountDue;
  await saveOrder(order);
}
export async function markOrderSent(id: string, paymentDetails?: PaymentDetails) {
  const order = await getOrder(id);
  if (!order) return;
  order.status = 'payment-sent';
  if (paymentDetails) order.paymentDetails = paymentDetails;
  await saveOrder(order);
}
export async function markPaymentConfirmed(id: string) {
  const order = await getOrder(id);
  if (!order) return;
  order.status = 'payment-confirmed';
  await saveOrder(order);
}

export async function saveEnquiry(enquiry: StoredEnquiry) {
  await getRedis()?.hset(ENQUIRIES, { [enquiry.id]: JSON.stringify(enquiry) });
}
export const listEnquiries = () => list<StoredEnquiry>(ENQUIRIES);
export const getEnquiry = (id: string) => get<StoredEnquiry>(ENQUIRIES, id);
export async function deleteEnquiry(id: string) {
  await getRedis()?.hdel(ENQUIRIES, id);
}
export async function markEnquiryReplied(id: string) {
  const enquiry = await getEnquiry(id);
  if (!enquiry) return;
  enquiry.status = 'replied';
  await saveEnquiry(enquiry);
}
