import { NextResponse } from 'next/server';
import { checkAdminPasscode } from '../../../../lib/adminAuth';
import { sendMail } from '../../../../lib/mailer';
import { paymentDetailsEmail } from '../../../../lib/emails';
import { parsePaymentDetail } from '../../../../lib/payment';
import { getOrder, markOrderSent, setOrderAmount } from '../../../../lib/store';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  const blocked = checkAdminPasscode(request);
  if (blocked) return blocked;

  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const id = String(body.orderNumber || '');
  const methodId = String(body.methodId || 'other');
  const detail = String(body.detail || '');
  const amount = body.amountDue === '' || body.amountDue == null ? null : Number(body.amountDue);

  const order = await getOrder(id);
  if (!order) return NextResponse.json({ ok: false, error: 'not-found' }, { status: 404 });
  const fields = parsePaymentDetail(detail);
  if (fields.length === 0) return NextResponse.json({ ok: false, error: 'empty-details' }, { status: 400 });
  if (amount !== null && (Number.isNaN(amount) || amount < 0)) {
    return NextResponse.json({ ok: false, error: 'bad-amount' }, { status: 400 });
  }

  await setOrderAmount(id, amount);
  const fresh = (await getOrder(id)) ?? order;
  const mail = paymentDetailsEmail(fresh, methodId, fields);
  const result = await sendMail({ to: fresh.customerEmail, ...mail });
  // Save the details even if the email failed, so the customer's copy page and the WhatsApp link still work.
  await markOrderSent(id, { methodId, fields, sentAt: new Date().toISOString() });
  return NextResponse.json({ ok: true, emailed: result.sent, reason: result.reason });
}
