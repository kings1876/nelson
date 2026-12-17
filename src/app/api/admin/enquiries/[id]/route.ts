import { NextResponse } from 'next/server';
import { checkAdminPasscode } from '../../../../../lib/adminAuth';
import { deleteEnquiry, getEnquiry } from '../../../../../lib/store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type Ctx = { params: Promise<{ id: string }> };

export async function GET(request: Request, { params }: Ctx) {
  const blocked = checkAdminPasscode(request);
  if (blocked) return blocked;
  const { id } = await params;
  const enquiry = await getEnquiry(id);
  if (!enquiry) return NextResponse.json({ ok: false, error: 'not-found' }, { status: 404 });
  return NextResponse.json({ ok: true, enquiry });
}

export async function DELETE(request: Request, { params }: Ctx) {
  const blocked = checkAdminPasscode(request);
  if (blocked) return blocked;
  const { id } = await params;
  await deleteEnquiry(id);
  return NextResponse.json({ ok: true });
}
