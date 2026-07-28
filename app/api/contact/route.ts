import { NextResponse } from 'next/server';

/**
 * STUB — the destination for inquiries is an open decision (see PRODUCT.md).
 * Until the firm's email/backend is provided, submissions are validated and
 * logged server-side so the form's full behavior can be exercised.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (
    !body ||
    typeof body.name !== 'string' ||
    !body.name.trim() ||
    typeof body.email !== 'string' ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email) ||
    typeof body.message !== 'string' ||
    !body.message.trim()
  ) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  console.log('[contact] inquiry received', {
    name: body.name,
    organization: body.organization ?? '',
    email: body.email,
    interest: body.interest ?? '',
    message: body.message,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
