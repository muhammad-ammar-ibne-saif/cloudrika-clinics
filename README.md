# Cloudrika clinics site

Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v3. The MongoDB driver is the only runtime library beyond Next and React. At most one `useState` per component.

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
  store.ts         Store interface, in-memory adapter and the choice between them
  mongoStore.ts    MongoDB adapter, used when MONGODB_URI is set
  notify.ts        optional webhook delivery
  rateLimit.ts     sliding window limiter
src/app/actions.ts server actions: submitAudit, submitContact, submitBooking
src/components     sections, forms, layout, ui
```

Data flow for a booking: the server page computes open slots from the store, the client flow only selects a slot, and the server action revalidates the slot, reserves it atomically through the store and notifies the webhook. A slot taken in the meantime returns an error and is removed from the picker.

The home page is an appointment diary. `lib/hours.ts` holds the opening hours maths behind the hero, and `content.ts` holds the self-check questions. The self-check passes its result to the audit form through a hidden input linked with the `form` attribute.

State on the client uses `useReducer` for the booking flow, `useActionState` for form results and `useRef` for DOM access. Everything else is server rendered or plain CSS.

## Before launch

0. Complete the lines marked `confirm: true` in `src/lib/privacy.ts` (rewrite each as final text and remove the flag), have a lawyer review the page, then set `PRIVACY_DRAFT` to `false`. Any line still flagged is hidden once the draft is off. Update the notice whenever a form, tracker or provider changes.
1. Set `MONGODB_URI` (and `MONGODB_DB` if the name is not `cloudrika`) in `.env.local` and on the host. Audit and contact requests go to the `leads` collection and calls to `bookings`, where a unique index on `slot` blocks double bookings. Without it, development keeps requests in memory only. In production, with neither `MONGODB_URI` nor `LEAD_WEBHOOK_URL`, the forms show an error instead of accepting requests that would be lost. Use a database user limited to this database.
2. Set `LEAD_WEBHOOK_URL` to receive every contact and booking (n8n, Zapier, Slack, your CRM) and `NEXT_PUBLIC_WHATSAPP_NUMBER` to show WhatsApp links.
3. Set the availability in `src/lib/slots.ts`. Hours are defined in Pakistan time: `OPEN_HOUR` 13 is 1 pm PKT, shown to visitors in Dubai or London time.
4. The rate limiter is per instance. Use an edge or Redis limiter if you run several instances.
5. Replace the sample chat copy and add real case studies as soon as the pilots produce numbers. The page deliberately has no invented testimonials or statistics.
6. Check advertising and data protection wording with the relevant UAE and UK rules before running campaigns.
