type Payload = Record<string, string | number>;

export const notify = async (payload: Payload): Promise<void> => {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return;

  const secret = process.env.LEAD_WEBHOOK_SECRET;

  try {
    await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(secret ? { "x-webhook-secret": secret } : {}),
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(4000),
      cache: "no-store",
    });
  } catch (error) {
    console.error("lead webhook failed", error);
  }
};
