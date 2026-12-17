import { NextResponse } from 'next/server';

// First line of every admin route. Returns a response when blocked, null when OK.
export function checkAdminPasscode(request: Request): NextResponse | null {
  const expected = process.env.ADMIN_PASSCODE;
  if (!expected) return NextResponse.json({ ok: false, error: 'admin-not-configured' }, { status: 503 });
  const given = request.headers.get('x-admin-passcode') || '';
  if (given !== expected) return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 });
  return null;
}
