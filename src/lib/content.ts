export const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "How it works", href: "/#how" },
  { label: "Treatments", href: "/#treatments" },
  { label: "Pilot", href: "/#pilot" },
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

export type Stage = { title: string; leak: string; fix: string };

export const stages: readonly Stage[] = [
  {
    title: "A patient searches",
    leak: "Your clinic does not appear for the treatment they typed, or the ad speaks to everyone and convinces no one.",
    fix: "Local search pages and ad campaigns built around one treatment at a time.",
  },
  {
    title: "They open your website",
    leak: "The page is slow on a phone, buries treatments and has no obvious next step.",
    fix: "A booking-first website with a page for every treatment, in English and Arabic.",
  },
  {
    title: "They send an enquiry",
    leak: "The form lands in a shared inbox, or the WhatsApp and Instagram messages go unwatched after hours.",
    fix: "One-tap WhatsApp on every page, forms that reach your team, and one assistant watching every channel.",
  },
  {
    title: "They wait for a reply",
    leak: "The answer arrives the next morning, after they have messaged three other clinics.",
    fix: "An assistant that replies in seconds on WhatsApp, Instagram and your website, using only information your clinic approves.",
  },
  {
    title: "They book a consultation",
    leak: "Times go back and forth, then the conversation goes quiet.",
    fix: "The assistant checks availability in your own booking software and confirms the slot in the same chat.",
  },
  {
    title: "They attend and decide",
    leak: "No reminder, no follow-up after the visit and no record of why people said no.",
    fix: "Reminders, no-show recovery and a follow-up after every consultation, so fewer patients drift away.",
  },
];

export type Offer = {
  id: string;
  name: string;
  summary: string;
  audience: string;
  timeline: string;
  includes: readonly string[];
};

export const offers: readonly Offer[] = [
  {
    id: "site",
    name: "Booking website",
    summary: "A fast, bilingual website that turns visitors into booked consultations.",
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

export type HowStep = {
  time: string;
  where: string;
  title: string;
  patient: string;
  behind: string;
};

export const howSteps: readonly HowStep[] = [
  {
    time: "11:40 pm",
    where: "Instagram",
    title: "A patient writes after the clinic has closed",
    patient: "Sara messages your Instagram: “How much does an implant cost?”",
    behind: "The message reaches the assistant within a second, through Instagram’s official messaging connection.",
  },
  {
    time: "11:40 pm",
    where: "Instagram",
    title: "She gets an answer in seconds",
    patient:
      "“The price depends on your scan, so Dr. Rana offers a free consultation first. Is the missing tooth at the front or the back?”",
    behind:
      "The assistant reads the treatment and price information your clinic approved and answers only from it. Nothing is guessed.",
  },
  {
    time: "11:43 pm",
    where: "Instagram",
    title: "It finds a time that works",
    patient: "She picks Thursday at 10:30 am from the times offered.",
    behind: "The assistant checks real availability in your booking software, so it never offers a slot that is taken.",
  },
  {
    time: "11:44 pm",
    where: "Your booking software",
    title: "The booking lands in your own system",
    patient: "She shares her WhatsApp number and receives a confirmation.",
    behind:
      "The appointment is written into the software your team already uses. Reception sees it in the morning like any other booking.",
  },
  {
    time: "Wed, 5:00 pm",
    where: "WhatsApp",
    title: "A reminder goes out the day before",
    patient: "“Your appointment with Dr. Rana is tomorrow at 10:30 am. Can you still make it?”",
    behind:
      "Reminders use WhatsApp message templates approved in advance. If she does not attend, the assistant follows up the next day.",
  },
  {
    time: "Any time",
    where: "Any channel",
    title: "Anything clinical goes to a person",
    patient: "Sara later asks whether she can take painkillers before the visit. She is told the team will reply.",
    behind:
      "The assistant never gives medical advice. It alerts your staff with the full conversation so they can answer and take over.",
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

export type Treatment = {
  name: string;
  group: string;
  ask: string;
  angle: string;
  tint: string;
};

export const treatments: readonly Treatment[] = [
  {
    name: "Dental implants",
    group: "Dental",
    ask: "How much does an implant cost?",
    angle: "Consultation-led campaigns that qualify budget and timing before the call.",
    tint: "bg-[#FBFBF8]",
  },
  {
    name: "Aligners",
    group: "Dental",
    ask: "Am I a candidate for Invisalign?",
    angle: "A short smile quiz that ends in a booked scan appointment.",
    tint: "bg-[#F4F1E8]",
  },
  {
    name: "Veneers",
    group: "Dental",
    ask: "Can I see results before I commit?",
    angle: "Galleries shown with patient consent where the rules allow, and a clear path to a consultation.",
    tint: "bg-[#EDE7D6]",
  },
  {
    name: "Skin laser",
    group: "Aesthetic",
    ask: "How many sessions will I need?",
    angle: "Course-based offers with reminders that bring patients back for each session.",
    tint: "bg-[#E5DCC3]",
  },
  {
    name: "Injectables",
    group: "Aesthetic",
    ask: "Who will be treating me?",
    angle: "Practitioner profiles and credentials up front, so trust is built before the booking.",
    tint: "bg-[#DCD0B3]",
  },
  {
    name: "Hair restoration",
    group: "Aesthetic",
    ask: "Am I too early or too late?",
    angle: "Photo-led assessments over WhatsApp, reviewed by your clinic before any quote.",
    tint: "bg-[#D2C4A2]",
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
    question: "What do you need from us to start?",
    answer:
      "Access to your website and Google Business profile, the treatments you want to promote, the name of your booking software, and your approval of the answers and price ranges the assistant may share.",
  },
  {
    question: "How soon will we see results?",
    answer:
      "The assistant improves response and booking rates as soon as it is live, usually within two weeks. Paid campaigns start producing enquiries within weeks, and search takes months to build. We report on all three every month.",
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
