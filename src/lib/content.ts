export const AUDIT_FORM_ID = "audit-form";

export const navLinks = [
  { label: "How it works", href: "/#how" },
  { label: "Services", href: "/#services" },
  { label: "Self-check", href: "/#check" },
  { label: "Pilot", href: "/pilot" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const treatmentOptions: readonly string[] = [
  "Dental implants",
  "Aligners",
  "Veneers",
  "Skin laser",
  "Injectables",
  "Hair restoration",
  "General dentistry",
  "Something else",
];

export type OfferId = "site" | "reception" | "growth";

export type Offer = {
  id: OfferId;
  name: string;
  summary: string;
  audience: string;
  outcome: string;
  href: string;
  linkLabel: string;
  timeline: string;
  includes: readonly string[];
};

export const offers: readonly Offer[] = [
  {
    id: "site",
    name: "Booking website",
    summary: "A fast, bilingual website that turns visitors into booked consultations.",
    outcome: "Patients find their treatment and book from their phone.",
    href: "/dental-clinic-websites",
    linkLabel: "More about clinic websites",
    audience: "Clinics with a slow or outdated site, or no clear way to book.",
    timeline: "3 to 4 weeks, fixed scope",
    includes: [
      "A free audit of your current website first, so we fix what is actually costing you patients",
      "A page for every treatment, written around what patients ask first",
      "Online booking and one-tap WhatsApp on every page",
      "English and Arabic with a properly built right-to-left layout",
      "Google Business profile and local search setup",
      "Analytics that count enquiries and bookings, not just visits",
    ],
  },
  {
    id: "reception",
    name: "AI front desk",
    summary: "One assistant for WhatsApp, Instagram and your website that answers, books and follows up inside the software you already use.",
    outcome: "Evening and busy-hour messages get an answer and a time to visit.",
    href: "/ai-dental-receptionist",
    linkLabel: "More about the AI receptionist",
    audience: "Clinics that get enquiries after hours or reply late, and lose patients before they book.",
    timeline: "Live in 2 weeks, then monthly",
    includes: [
      "Trained on your own website and the information you approve, never on guesswork",
      "Answers enquiries in seconds on WhatsApp, Instagram and your website, day and night",
      "Books through the booking or CRM software you already use, so your team changes nothing",
      "Sends reminders, recovers no-shows and follows up consultations that did not convert",
      "Hands over to your team the moment a patient asks for a person or a clinical question",
      "Runs on the official WhatsApp and Instagram messaging connections with a written data policy",
    ],
  },
  {
    id: "growth",
    name: "Patient growth",
    summary: "Ads, social media and search that bring in the patients your diary has room for.",
    outcome: "You can see what each booked consultation cost.",
    href: "/clinic-marketing",
    linkLabel: "More about clinic marketing",
    audience: "Clinics with a working website and front desk that want more of the right enquiries.",
    timeline: "Monthly, three month minimum",
    includes: [
      "Google and Meta ad campaigns planned one treatment at a time",
      "Social media management that shows your clinic, your doctors and your treatments",
      "Local and treatment search optimisation",
      "Advertising claims and images checked against UAE and UK rules",
      "Landing pages that match each campaign",
      "A monthly report with cost per booked consultation",
    ],
  },
];

export const softwareKeeps: readonly string[] = [
  "Your booking or CRM software",
  "Your diary and patient records",
  "Your reception team’s routine",
  "Your WhatsApp and Instagram accounts. We connect to them and they stay yours",
];

export const softwareAdds: readonly string[] = [
  "Instant answers on WhatsApp, Instagram and your website",
  "Bookings written straight into your software",
  "Reminders, no-show recovery and follow-ups",
  "One conversation history your team can read and take over",
];

export type Note = { title: string; text: string };

export const softwareNotes: readonly Note[] = [
  {
    title: "Not every system connects the same way",
    text: "Some booking systems let us write appointments in directly. Others only offer a booking link, or no connection at all, and then we pass the booking to your team in the format you already use. We check yours on the audit call and tell you which before you commit.",
  },
  {
    title: "Already have a chatbot in your software?",
    text: "Many systems include basic automations, and we are happy to build on them. We start by looking at what yours does and what it booked last month, then add what is usually missing: replies on WhatsApp and Instagram as well as your site, answers trained on your clinic’s own content, and a person who reads the conversations every week and improves them.",
  },
];

export type Week = { title: string; text: string };

export const pilotWeeks: readonly Week[] = [
  {
    title: "Audit and access",
    text: "We review your site, search listing and how fast enquiries get answered, then agree the treatments to focus on.",
  },
  {
    title: "Build",
    text: "The assistant is trained on your website and the information you approve, and connected to your booking software.",
  },
  {
    title: "Launch and test",
    text: "Live with real enquiries. We read every conversation and close the gaps daily.",
  },
  {
    title: "Review the numbers",
    text: "Enquiries, response time, bookings and cost per booked consultation in one report.",
  },
];

export type Faq = { question: string; answer: string };

export const faqs: readonly Faq[] = [
  {
    question: "We already have booking software. Do we need this?",
    answer:
      "You keep it. Your booking or CRM software stays the system of record, and the assistant works with it: it reads availability, writes bookings in and sends the follow-ups. Where a system cannot connect directly, we hand bookings to your team in the format you already use. We check this on the audit call and tell you before you commit.",
  },
  {
    question: "Our software already has a chatbot. How is this different?",
    answer:
      "Many booking systems include basic automations, and we are happy to build on them. We start by looking at what yours does and what it booked last month. Then we add what is usually missing: replies on WhatsApp and Instagram as well as your website, answers trained on your clinic’s own content, and a person who reads the conversations every week and improves them.",
  },
  {
    question: "What does the assistant learn from?",
    answer:
      "Your website and the treatment, price and policy information you approve. It answers only from that material and hands over to your team when it does not know.",
  },
  {
    question: "Does the assistant give medical advice?",
    answer:
      "No. It answers questions from content your clinic approves, such as treatments, opening hours and price ranges, and hands over to your team for anything clinical. It never diagnoses or recommends a treatment.",
  },
  {
    question: "Which channels does it cover?",
    answer:
      "WhatsApp, Instagram and a chat on your website, through the official messaging connections set up on your clinic’s own accounts. Your team can read every conversation and take over at any point.",
  },
  {
    question: "Do you build in Arabic?",
    answer:
      "Yes. Websites and the assistant work in English and Arabic, with right-to-left layouts built properly rather than mirrored afterwards.",
  },
  {
    question: "How is pricing set?",
    answer:
      "The audit is free. A booking website is a fixed scope, so you get one written quote. The AI front desk has a setup fee and then a monthly fee. Patient growth is monthly with a three month minimum, and ad spend is paid from your own accounts. We quote after the audit, once we know your treatments, languages and booking software, and nothing starts until you agree in writing.",
  },
  {
    question: "What do you need from us to start?",
    answer:
      "Access to your website and Google Business profile, the treatments you want to promote, the name of your booking software, and your approval of the answers and price ranges the assistant may share.",
  },
  {
    question: "How soon will we see results?",
    answer:
      "The assistant starts answering as soon as it is live, usually within two weeks. Paid campaigns need a few weeks of testing, and search takes months to build. We cannot promise a number of bookings, so we agree your starting figures first and measure against them. We report on all three every month.",
  },
  {
    question: "How do you handle advertising rules and patient data?",
    answer:
      "Healthcare advertising is regulated in the UAE and the UK, so every claim and image is checked against the current rules before it goes live. Patient data is collected only for booking and follow-up, under a written data policy that we agree with you.",
  },
  {
    question: "Who owns the website, accounts and conversations?",
    answer:
      "You do. You own your website, ad accounts, messaging accounts and patient conversations. The assistant runs on our platform while we work together, and we export your conversation history if you leave.",
  },
];

export const homeFaqs: readonly Faq[] = [
  { question: "Do we have to change our booking software?", answer: "No. You keep it, and we check whether it can connect before you commit." },
  { question: "Does it give medical advice?", answer: "Never. Clinical questions go straight to your team." },
  { question: "Does it work in Arabic?", answer: "Yes, in English and Arabic, with proper right-to-left layouts." },
  { question: "What does it cost?", answer: "The audit is free. After it, you get a written quote for your clinic, and nothing starts until you agree." },
];
