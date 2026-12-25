import { site } from "./site";

export const PRIVACY_DRAFT = true;

export type PrivacyItem = { text: string; confirm?: boolean };

export type PrivacySection = { id: string; title: string; items: readonly PrivacyItem[] };

export const privacySections: readonly PrivacySection[] = [
  {
    id: "who",
    title: "Who we are",
    items: [
      { text: `${site.legalName} runs this website. Its founder, Muhammad Ammar Ibne Saif, is responsible for how the details you send are used. Write to us at ${site.email}.` },
      { text: "Postal address, and the company name and number if it is registered in any country.", confirm: true },
      { text: "UK representative, if a lawyer says one is needed because the company is outside the UK.", confirm: true },
    ],
  },
  {
    id: "collect",
    title: "What we collect",
    items: [
      { text: "Audit form: your name, work email, clinic name, clinic website if you give one, and whether you want marketing emails. If you answered the self-check, we also receive your answers, your score and the suggested starting service." },
      { text: "Booking and contact forms: your name, email, phone or WhatsApp number, clinic, website, booking software, the treatment you choose and anything you write to us. For a call, also the time and timezone." },
      { text: "Your internet address is held briefly in memory when you send a form, to limit repeated submissions. It is not saved with your request." },
      { text: "The opening hours you choose at the top of the home page, and the numbers you type into the cost calculator, stay in your browser." },
      { text: "Please do not send patient names or health details through these forms. We do not need them." },
    ],
  },
  {
    id: "why",
    title: "Why we use it",
    items: [
      { text: "To prepare your audit, hold your call and reply to you. We do this because you asked us to, and because we have a legitimate interest in answering enquiries." },
      { text: "To send occasional tips by email, only if you tick the box. This relies on your consent, which you can withdraw at any time." },
      { text: "To protect the forms from spam and misuse. This is a legitimate interest." },
      { text: "Fields not marked optional are needed to deal with your request. Without them we cannot prepare an audit or arrange a call. The marketing box is always your choice." },
    ],
  },
  {
    id: "share",
    title: "Who sees it",
    items: [
      { text: "Our team, and the services that run this website for us. We do not sell your details." },
      { text: "MongoDB Atlas stores your request or booking. n8n passes new requests on to us so that we can reply." },
      { text: `Your details may be read and stored outside the UK and the UAE, in countries where data protection law is different. Email ${site.email} and we will tell you which countries and how your details are protected there.` },
      { text: "Name of the website host and email provider, the storage region chosen in MongoDB Atlas, and the legal safeguard for sending details abroad.", confirm: true },
    ],
  },
  {
    id: "keep",
    title: "How long we keep it",
    items: [
      { text: "If you do not become a client, we delete your enquiry 12 months after our last contact with you." },
      { text: "If you unsubscribe from marketing, we keep your email address on a do not contact list so that we do not write to you again." },
    ],
  },
  {
    id: "rights",
    title: "Your choices and rights",
    items: [
      { text: "You can ask for a copy of your details, or ask us to correct, delete, restrict or transfer them. You can also object to how we use them. Some of these rights depend on the situation and on the law where you live." },
      { text: `To use any of them, or to stop marketing emails, write to ${site.email}.` },
      { text: "We do not make automated decisions about you that have legal or similarly significant effects." },
    ],
  },
  {
    id: "complaints",
    title: "If something is wrong",
    items: [
      { text: `Email ${site.email} with the subject “Data complaint”. We will acknowledge it within 30 days, look into it and tell you the outcome.` },
      { text: "If you are in the UK, you can also complain to the data protection regulator, the Information Commissioner’s Office, at ico.org.uk." },
    ],
  },
  {
    id: "cookies",
    title: "Cookies",
    items: [
      { text: "This website does not set cookies or use analytics or advertising trackers. If that changes, we will update this page and ask for your consent where the law requires it." },
    ],
  },
];
