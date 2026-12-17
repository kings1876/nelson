import { NextResponse } from 'next/server';
import { ORDER_RE } from '../../../../lib/ids';
import { sendMail, shopInbox } from '../../../../lib/mailer';
import { getOrder, markPaymentConfirmed } from '../../../../lib/store';
import { paymentConfirmedNotification } from '../../../../lib/emails';

export const runtime = 'nodejs';

const MAX_BYTES = 4 * 1024 * 1024;
const TYPES: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/heic': 'heic',
};

// Public: customer uploads a payment screenshot. Never returns order data, only { ok }.
export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  if (!form) return NextResponse.json({ ok: false }, { status: 400 });
  const id = String(form.get('id') || '');
  const note = String(form.get('note') || '').slice(0, 1000);
  const file = form.get('screenshot');
  if (!ORDER_RE.test(id) || !(file instanceof File)) return NextResponse.json({ ok: false }, { status: 400 });
  if (!TYPES[file.type] || file.size > MAX_BYTES) return NextResponse.json({ ok: false, error: 'bad-file' }, { status: 400 });

  const order = await getOrder(id);
  if (!order) return NextResponse.json({ ok: false }, { status: 404 });

  const mail = paymentConfirmedNotification(order, note);
  const result = await sendMail({
    to: shopInbox(),
    replyTo: order.customerEmail,
    ...mail,
    attachments: [
      {
        filename: `${order.orderNumber}-payment.${TYPES[file.type]}`,
        content: Buffer.from(await file.arrayBuffer()),
        contentType: file.type,
      },
    ],
  });
  await markPaymentConfirmed(id);
  return NextResponse.json({ ok: true, emailed: result.sent });
}
