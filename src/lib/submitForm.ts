// Client helper: POST a form to the unified /api/contact handler.
export async function submitForm(payload: Record<string, unknown>): Promise<{ ok: boolean; ref?: string; error?: string }> {
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const json = await res.json().catch(() => ({}));
    return res.ok ? { ok: true, ref: json.ref } : { ok: false, error: json.error || 'failed' };
  } catch {
    return { ok: false, error: 'network' };
  }
}
