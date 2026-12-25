export const DIAL_CODES = [
  { code: "+971", label: "UAE +971" },
  { code: "+44", label: "UK +44" },
  { code: "+353", label: "Ireland +353" },
  { code: "+966", label: "Saudi Arabia +966" },
  { code: "+974", label: "Qatar +974" },
  { code: "+965", label: "Kuwait +965" },
  { code: "+973", label: "Bahrain +973" },
  { code: "+968", label: "Oman +968" },
  { code: "other", label: "Another country" },
] as const;

const MIN_DIGITS = 8;
const MAX_DIGITS = 15;

export const fullPhone = (dialCode: string, raw: string): string | null => {
  if (!/^[+0-9\s().\-]+$/.test(raw)) return null;

  const known = DIAL_CODES.some((item) => item.code === dialCode && item.code !== "other");
  const international = raw.trim().replace(/^00/, "+");
  const digits = international.replace(/\D/g, "");

  if (!international.startsWith("+") && !known) return null;
  const complete = international.startsWith("+") ? digits : `${dialCode.slice(1)}${digits.replace(/^0+/, "")}`;

  return complete.length >= MIN_DIGITS && complete.length <= MAX_DIGITS ? `+${complete}` : null;
};
