"use client";

import { useActionState } from "react";
import { submitAudit } from "@/app/actions";
import ButtonLink from "@/components/ui/ButtonLink";
import StatusPanel from "@/components/ui/StatusPanel";
import SuccessMark from "@/components/ui/SuccessMark";
import { AUDIT_FORM_ID } from "@/lib/content";
import { initialState } from "@/lib/types";
import { Field, TextInput } from "./Field";
import PrivacyLink from "./PrivacyLink";
import SubmitButton from "./SubmitButton";

export default function AuditForm() {
  const [state, action] = useActionState(submitAudit, initialState);
  const errors = state.status === "error" ? state.errors : {};
  const values = state.status === "error" ? state.values : {};

  if (state.status === "success") {
    return (
      <StatusPanel className="animate-rise rounded-3xl bg-white p-6 shadow-[0_24px_60px_-30px_rgba(51,88,255,0.35)] sm:p-10">
        <SuccessMark className="mb-5" />
        <h3 className="text-item font-semibold">We have your request.</h3>
        <p className="mt-3 text-lg leading-relaxed text-mute">
          We will reply by email within one working day. Your reference is {state.ref}.
        </p>
        <p className="mt-6 text-base leading-relaxed">
          Want to talk it through? Choose a time for a 30 minute call and we will go over the fixes together.
        </p>
        <ButtonLink href="/book" className="mt-5 w-full sm:w-auto">
          Choose a call time
        </ButtonLink>
      </StatusPanel>
    );
  }

  return (
    <form
      id={AUDIT_FORM_ID}
      action={action}
      noValidate
      className="relative grid gap-5 rounded-3xl bg-white p-6 shadow-[0_24px_60px_-30px_rgba(51,88,255,0.35)] sm:p-9"
    >
      {state.status === "error" ? (
        <p role="alert" className="rounded-md border border-gingiva-deep px-4 py-3 text-base font-medium text-gingiva-deep">
          {state.message}
        </p>
      ) : null}
      <Field label="Your name" name="name" error={errors.name}>
        <TextInput name="name" autoComplete="name" defaultValue={values.name} error={errors.name} />
      </Field>
      <Field label="Work email" name="email" error={errors.email}>
        <TextInput
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          defaultValue={values.email}
          error={errors.email}
        />
      </Field>
      <Field label="Clinic name" name="clinic" error={errors.clinic}>
        <TextInput name="clinic" autoComplete="organization" defaultValue={values.clinic} error={errors.clinic} />
      </Field>
      <Field label="Clinic website (leave empty if you do not have one)" name="website" error={errors.website}>
        <TextInput
          name="website"
          autoComplete="url"
          inputMode="url"
          defaultValue={values.website}
          error={errors.website}
        />
      </Field>
      <label className="flex cursor-pointer items-start gap-3 py-2 text-base leading-snug">
        <input
          type="checkbox"
          name="marketing"
          value="yes"
          defaultChecked={values.marketing === "yes"}
          className="mt-0.5 h-5 w-5 shrink-0 accent-curing"
        />
        Also email me occasional tips for clinics. You can stop these at any time.
      </label>
      <input
        type="text"
        name="nickname"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />
      <SubmitButton pendingLabel="Sending">Get my free clinic audit</SubmitButton>
      <p className="text-sm leading-relaxed text-mute">
        We use these details to prepare your audit and reply to you. If you answered the self-check above, your answers and score are sent too. <PrivacyLink />
      </p>
    </form>
  );
}
