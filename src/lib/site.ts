const digits = (value: string): string => value.replace(/\D/g, "");

const whatsappNumber = digits(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "");

export const site = {
  name: "Cloudrika",
  legalName: "Cloudrika Technologies",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.cloudrika.com",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@cloudrika.com",
  whatsappHref: whatsappNumber ? `https://wa.me/${whatsappNumber}` : "",
  markets: "Dubai, Abu Dhabi and the United Kingdom",
  description:
    "Websites, an AI front desk for WhatsApp and Instagram, and marketing that fill the diary for dental and aesthetic clinics in the UAE and UK.",
} as const;
