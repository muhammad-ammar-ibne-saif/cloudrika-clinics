import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";

export const control =
  "w-full rounded-xl border bg-white px-4 text-base text-ink outline-none transition placeholder:text-ink/40 focus:border-curing focus:ring-4 focus:ring-curing/15";

const tone = (error?: string): string => (error ? "border-gingiva-deep" : "border-mute/80");

const describedBy = (name: string, error?: string): string | undefined =>
  error ? `${name}-error` : undefined;

function ErrorText({ name, error }: { name: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${name}-error`} role="alert" className="mt-2 animate-rise text-sm text-gingiva-deep">
      {error}
    </p>
  );
}

type FieldProps = { label: string; name: string; error?: string; children: ReactNode };

export function Field({ label, name, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      {children}
      <ErrorText name={name} error={error} />
    </div>
  );
}

type InputProps = InputHTMLAttributes<HTMLInputElement> & { name: string; error?: string };

export function TextInput({ error, className = "", ...rest }: InputProps) {
  return (
    <input
      id={rest.name}
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy(rest.name, error)}
      className={`h-12 ${control} ${tone(error)} ${className}`}
      {...rest}
    />
  );
}

type AreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { name: string; error?: string };

export function TextArea({ error, className = "", ...rest }: AreaProps) {
  return (
    <textarea
      id={rest.name}
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy(rest.name, error)}
      className={`min-h-28 py-3 ${control} ${tone(error)} ${className}`}
      {...rest}
    />
  );
}

type ChipProps = {
  legend: string;
  name: string;
  options: readonly string[];
  defaultValue?: string;
  error?: string;
};

export function ChipGroup({ legend, name, options, defaultValue, error }: ChipProps) {
  return (
    <fieldset aria-describedby={describedBy(name, error)}>
      <legend className="mb-2 text-sm font-medium">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              value={option}
              defaultChecked={defaultValue === option}
              className="peer sr-only"
            />
            <span className="block rounded-full border border-shade bg-white px-4 py-3 text-sm transition hover:border-curing peer-checked:border-curing peer-checked:bg-curing peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-curing">
              {option}
            </span>
          </label>
        ))}
      </div>
      <ErrorText name={name} error={error} />
    </fieldset>
  );
}
