import { NextResponse } from 'next/server';
import { ORDER_RE, generateEnquiryId } from '../../../lib/ids';
import { isMailerConfigured, sendMail, shopInbox } from '../../../lib/mailer';
import { isStoreConfigured } from '../../../lib/redis';
import { saveEnquiry, saveOrder } from '../../../lib/store';
import { enquiryNotification, orderConfirmation, shopOrderNotification } from '../../../lib/emails';
import type { StoredEnquiry, StoredOrder } from '../../../lib/types';

export const runtime = 'nodejs';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clip = (v: unknown, max = 2000) => String(v ?? '').trim().slice(0, max);

// ONE handler for quote requests, contact messages and finance pre-qualification.
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'bad-request' }, { status: 400 });
  }

  // Honeypot: bots fill the hidden "website" field. Pretend success, do nothing.
  if (clip(body.website)) return NextResponse.json({ ok: true });

  const form = clip(body.formName, 20);
  const name = clip(body.name, 120);
  const email = clip(body.email, 200);
  if (!name || !EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: 'invalid-fields' }, { status: 400 });
  }

  const createdAt = new Date().toISOString();
  let emailed = false;
  let stored = false;
  let ref = '';

  if (form === 'quote') {
    const orderNumber = clip(body.orderNumber, 20);
    if (!ORDER_RE.test(orderNumber)) return NextResponse.json({ ok: false, error: 'invalid-ref' }, { status: 400 });
    const rawItems = Array.isArray(body.items) ? body.items : [];
    const order: StoredOrder = {
      orderNumber,
      customerName: name,
      customerEmail: email,
      customerPhone: clip(body.phone, 40),
      company: clip(body.company, 120) || undefined,
      zipCode: clip(body.zipCode, 10) || undefined,
      items: rawItems.slice(0, 40).map((i) => {
        const it = i as Record<string, unknown>;
        return {
          name: clip(it.name, 160),
          quantity: Math.max(1, Math.min(9999, Number(it.quantity) || 1)),
          priceRange: clip(it.priceRange, 60) || undefined,
        };
      }),
      amountDue: null,
      notes: clip(body.notes) || undefined,
      meta: body.deliveryDate ? { 'Delivery date': clip(body.deliveryDate, 40) } : undefined,
      status: 'pending',
      channel: 'email',
      createdAt,
    };
    ref = orderNumber;
    if (isStoreConfigured()) {
      await saveOrder(order);
      stored = true;
    }
    const shop = shopOrderNotification(order);
    const customer = orderConfirmation(order);
    const results = await Promise.all([
      sendMail({ to: shopInbox(), replyTo: email, ...shop }),
      sendMail({ to: email, ...customer }),
    ]);
    emailed = results.some((r) => r.sent);
  } else if (form === 'contact' || form === 'finance') {
    const enquiry: StoredEnquiry = {
      id: generateEnquiryId(),
      type: form,
      name,
      email,
      phone: clip(body.phone, 40) || undefined,
      message: clip(body.message) || '(no message)',
      meta: body.meta && typeof body.meta === 'object'
        ? Object.fromEntries(
            Object.entries(body.meta as Record<string, unknown>)
              .slice(0, 12)
              .map(([k, v]) => [clip(k, 60), clip(v, 400)])
          )
        : undefined,
      status: 'new',
      createdAt,
    };
    ref = enquiry.id;
    if (isStoreConfigured()) {
      await saveEnquiry(enquiry);
      stored = true;
    }
    emailed = (await sendMail({ to: shopInbox(), replyTo: email, ...enquiryNotification(enquiry) })).sent;
  } else {
    return NextResponse.json({ ok: false, error: 'unknown-form' }, { status: 400 });
  }

  // Nothing saved and nothing emailed: tell the UI so it can fall back to phone/WhatsApp.
  if (!stored && !emailed) {
    return NextResponse.json(
      { ok: false, error: isMailerConfigured() ? 'delivery-failed' : 'not-configured' },
      { status: 503 }
    );
  }
  return NextResponse.json({ ok: true, ref });
}
