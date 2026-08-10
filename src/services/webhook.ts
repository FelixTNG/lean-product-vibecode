export type WebhookPayload = Record<string, unknown>;

export async function sendWebhook(
  payload: WebhookPayload,
): Promise<{ ok: boolean; skipped?: boolean; error?: string }> {
  const url = import.meta.env.VITE_WEBHOOK_URL;
  if (!url) {
    return { ok: false, skipped: true };
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      return { ok: false, error: `Webhook failed (${response.status})` };
    }
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Webhook failed",
    };
  }
}
