type Payload = Record<string, string | number>;

export const notify = async (payload: Payload): Promise<boolean> => {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return false;

  const secret = process.env.LEAD_WEBHOOK_SECRET;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(secret ? { "x-webhook-secret": secret } : {}),
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(4000),
      cache: "no-store",
    });
    if (!response.ok) console.error("lead webhook refused", response.status);
    return response.ok;
  } catch (error) {
    console.error("lead webhook failed", error);
    return false;
  }
};
