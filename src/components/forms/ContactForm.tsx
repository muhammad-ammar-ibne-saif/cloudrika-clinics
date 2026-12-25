"use client";

import { useActionState } from "react";
import { submitContact } from "@/app/actions";
import StatusPanel from "@/components/ui/StatusPanel";
import SuccessMark from "@/components/ui/SuccessMark";
import { treatmentOptions } from "@/lib/content";
import { initialState } from "@/lib/types";
import { ChipGroup, Field, TextArea, TextInput } from "./Field";
import PrivacyLink from "./PrivacyLink";
import SubmitButton from "./SubmitButton";

export default function ContactForm() {
  const [state, action] = useActionState(submitContact, initialState);
  const errors = state.status === "error" ? state.errors : {};
  const values = state.status === "error" ? state.values : {};

  if (state.status === "success") {
    return (
      <StatusPanel className="animate-rise rounded-[2rem] bg-white p-8 sm:p-10">
        <SuccessMark className="mb-5" />
        <h2 className="text-3xl font-semibold tracking-tight">Message received.</h2>
        <p className="mt-3 text-lg leading-relaxed text-mute">
          We will reply within one working day. Your reference is {state.ref}.
        </p>
      </StatusPanel>
    );
  }

  return (
    <form action={action} noValidate className="grid gap-5 rounded-[2rem] bg-white p-6 sm:p-10">
      {state.status === "error" ? (
        <p role="alert" className="rounded-xl bg-gingiva/30 px-4 py-3 text-sm font-medium text-gingiva-deep">
          {state.message}
        </p>
      ) : null}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" name="name" error={errors.name}>
          <TextInput name="name" autoComplete="name" defaultValue={values.name} error={errors.name} />
        </Field>
        <Field label="Clinic name" name="clinic" error={errors.clinic}>
          <TextInput name="clinic" autoComplete="organization" defaultValue={values.clinic} error={errors.clinic} />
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
        <Field label="WhatsApp number" name="phone" error={errors.phone}>
          <TextInput
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+971 50 000 0000"
            defaultValue={values.phone}
            error={errors.phone}
          />
        </Field>
      </div>
      <Field label="Clinic website (optional)" name="website" error={errors.website}>
        <TextInput
          name="website"
          autoComplete="url"
          inputMode="url"
          placeholder="yourclinic.com"
          defaultValue={values.website}
          error={errors.website}
        />
      </Field>
      <Field label="Booking or CRM software (optional)" name="software" error={errors.software}>
        <TextInput
          name="software"
          placeholder="Name of your software, or none"
          defaultValue={values.software}
          error={errors.software}
        />
      </Field>
      <ChipGroup
        legend="Which treatment do you want more patients for?"
        name="treatment"
        options={treatmentOptions}
        defaultValue={values.treatment}
        error={errors.treatment}
      />
      <Field label="What would you like help with?" name="message" error={errors.message}>
        <TextArea name="message" rows={5} defaultValue={values.message} error={errors.message} />
      </Field>
      <input
        type="text"
        name="nickname"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />
      <SubmitButton pendingLabel="Sending">Send message</SubmitButton>
      <p className="text-sm text-mute">We use your details only to reply to this message. <PrivacyLink /></p>
    </form>
  );
}
