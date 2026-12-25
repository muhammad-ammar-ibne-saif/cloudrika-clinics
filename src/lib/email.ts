const ENDPOINT = "https://api.resend.com/emails";
const TIMEOUT_MS = 5000;

type Message = { to: readonly string[]; subject: string; text: string; replyTo?: string };

const oneLine = (value: string): string => value.replace(/[\r\n]+/g, " ").trim();

export const inbox = (): readonly string[] =>
  (process.env.NOTIFY_EMAIL_TO ?? "").split(",").map((address) => address.trim()).filter(Boolean);

export const canEmail = (): boolean => Boolean(process.env.RESEND_API_KEY && process.env.NOTIFY_EMAIL_FROM);

export const sendEmail = async ({ to, subject, text, replyTo }: Message): Promise<boolean> => {
  if (!canEmail() || to.length === 0) return false;

  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.RESEND_API_KEY}` },
      body: JSON.stringify({
        from: process.env.NOTIFY_EMAIL_FROM,
        to,
        subject: oneLine(subject),
        text,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });
    if (!response.ok) console.error("email refused", response.status);
    return response.ok;
  } catch (error) {
    console.error("email failed", error instanceof Error ? error.name : "unknown");
    return false;
  }
};
