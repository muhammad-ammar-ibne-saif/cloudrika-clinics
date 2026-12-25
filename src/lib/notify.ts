import { canEmail, inbox, sendEmail } from "./email";

type Payload = Record<string, string | number>;

const callWebhook = async (payload: Payload): Promise<boolean> => {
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
    console.error("lead webhook failed", error instanceof Error ? error.name : "unknown");
    return false;
  }
};

const emailTeam = (payload: Payload): Promise<boolean> =>
  sendEmail({
    to: inbox(),
    subject: `New ${payload.type} from ${payload.clinic}`,
    text: Object.entries(payload)
      .filter(([, value]) => value !== "")
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n"),
    replyTo: String(payload.email),
  });

export const canNotify = (): boolean =>
  Boolean(process.env.LEAD_WEBHOOK_URL) || (canEmail() && inbox().length > 0);

export const notify = async (payload: Payload): Promise<boolean> => {
  const results = await Promise.all([callWebhook(payload), emailTeam(payload)]);
  return results.some(Boolean);
};
