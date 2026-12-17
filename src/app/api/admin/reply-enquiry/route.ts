import { NextResponse } from 'next/server';
import { checkAdminPasscode } from '../../../../lib/adminAuth';
import { sendMail } from '../../../../lib/mailer';
import { enquiryReplyEmail } from '../../../../lib/emails';
import { getEnquiry, markEnquiryReplied } from '../../../../lib/store';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  const blocked = checkAdminPasscode(request);
  if (blocked) return blocked;

  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const id = String(body.id || '');
  const reply = String(body.reply || '').trim();
  if (!reply) return NextResponse.json({ ok: false, error: 'empty-reply' }, { status: 400 });

  const enquiry = await getEnquiry(id);
  if (!enquiry) return NextResponse.json({ ok: false, error: 'not-found' }, { status: 404 });

  const result = await sendMail({ to: enquiry.email, ...enquiryReplyEmail(enquiry, reply) });
  if (result.sent) await markEnquiryReplied(id);
  return NextResponse.json({ ok: result.sent, emailed: result.sent, reason: result.reason }, { status: result.sent ? 200 : 502 });
}
