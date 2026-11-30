# Cloudrika clinics site

Next.js 14 App Router, TypeScript, Tailwind CSS v3. No runtime libraries beyond Next and React. No `useState` anywhere.

## Run

```
npm install
cp .env.example .env.local
npm run dev
```

Production check: `npm run typecheck && npm run build && npm start`.

## Architecture

```
src/lib            pure logic, no React
  content.ts       all copy and offers, edit here to change the site
  slots.ts         availability rules (hours, notice, horizon, weekdays)
  calendar.ts      month grid maths
  format.ts        timezone and label formatting (Intl, cached)
  validation.ts    FormData parsing and field errors, shared by both forms
  store.ts         Store interface plus in-memory adapter
  notify.ts        optional webhook delivery
  rateLimit.ts     sliding window limiter
src/app/actions.ts server actions: submitContact, submitBooking
src/components     sections, forms, layout, ui
```

Data flow for a booking: the server page computes open slots from the store, the client flow only selects a slot, and the server action revalidates the slot, reserves it atomically through the store and notifies the webhook. A slot taken in the meantime returns an error and is removed from the picker.

State on the client uses `useReducer` for the booking flow, `useFormState` for form results and `useRef` for DOM access. Everything else is server rendered or plain CSS.

## Before launch

1. Replace the in-memory store. `src/lib/store.ts` exports the `Store` interface. Implement it against MongoDB (a unique index on `slot` makes `reserve` safe) and export it as `store`. The in-memory adapter loses data on restart and does not work across serverless instances.
2. Set `LEAD_WEBHOOK_URL` to receive every contact and booking (n8n, Zapier, Slack, your CRM) and `NEXT_PUBLIC_WHATSAPP_NUMBER` to show WhatsApp links.
3. Set the availability in `src/lib/slots.ts`. Hours are defined in Pakistan time: `OPEN_HOUR` 13 is 1 pm PKT, shown to visitors in Dubai, London or Lahore time.
4. The rate limiter is per instance. Use an edge or Redis limiter if you run several instances.
5. Replace the sample chat copy and add real case studies as soon as the pilots produce numbers. The page deliberately has no invented testimonials or statistics.
6. Check advertising and data protection wording with the relevant UAE and UK rules before running campaigns.
