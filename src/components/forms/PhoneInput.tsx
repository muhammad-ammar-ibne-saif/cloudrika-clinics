import { DIAL_CODES } from "@/lib/phone";
import { Field, TextInput, control } from "./Field";

type Props = { error?: string; values: Record<string, string> };

export default function PhoneInput({ error, values }: Props) {
  const code = values.dialCode || DIAL_CODES[0].code;

  return (
    <Field label="Phone or WhatsApp number" name="phone" error={error}>
      <div className="grid gap-2 sm:grid-cols-[11.5rem_1fr]">
        <select
          key={code}
          name="dialCode"
          aria-label="Country code"
          autoComplete="tel-country-code"
          defaultValue={code}
          className={`h-12 border-mute/80 ${control}`}
        >
          {DIAL_CODES.map((item) => (
            <option key={item.code} value={item.code}>
              {item.label}
            </option>
          ))}
        </select>
        <TextInput name="phone" type="tel" autoComplete="tel-national" inputMode="tel" defaultValue={values.phone} error={error} />
      </div>
    </Field>
  );
}
