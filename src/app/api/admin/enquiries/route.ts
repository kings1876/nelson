import { NextResponse } from 'next/server';
import { checkAdminPasscode } from '../../../../lib/adminAuth';
import { isStoreConfigured } from '../../../../lib/redis';
import { listEnquiries } from '../../../../lib/store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const blocked = checkAdminPasscode(request);
  if (blocked) return blocked;
  return NextResponse.json({ ok: true, configured: isStoreConfigured(), enquiries: await listEnquiries() });
}
