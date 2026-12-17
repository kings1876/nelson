import { NextResponse } from 'next/server';
import { ORDER_RE } from '../../../../lib/ids';
import { getOrder } from '../../../../lib/store';
import { findMethod } from '../../../../lib/payment';

export const runtime = 'nodejs';

// Public: the order number is the access token. Returns only what the customer's own email already contained.
export async function GET(request: Request) {
  const id = new URL(request.url).searchParams.get('id') || '';
  if (!ORDER_RE.test(id)) return NextResponse.json({ ok: false }, { status: 404 });
  const order = await getOrder(id);
  if (!order || !order.paymentDetails) return NextResponse.json({ ok: false }, { status: 404 });
  const method = findMethod(order.paymentDetails.methodId);
  return NextResponse.json({
    ok: true,
    orderNumber: order.orderNumber,
    amountDue: order.amountDue,
    methodLabel: method.label,
    opening: method.opening,
    fields: order.paymentDetails.fields,
  });
}
