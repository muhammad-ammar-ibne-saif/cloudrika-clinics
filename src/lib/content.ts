export const navLinks = [
  { label: "Services", href: "/#services" },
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
    leak: "The form lands in a shared inbox, or the WhatsApp number is not watched after hours.",
    fix: "One-tap WhatsApp on every page and forms that go straight to your lead tracker.",
  },
  {
    title: "They wait for a reply",
    leak: "The answer arrives the next morning, after they have messaged three other clinics.",
    fix: "An assistant that replies in seconds, at any hour, and asks the right qualifying questions.",
  },
  {
    title: "They book a consultation",
    leak: "Times go back and forth, then the conversation goes quiet.",
    fix: "The assistant offers real diary slots and confirms the booking in the same chat.",
  },
  {
    title: "They attend and decide",
    leak: "No reminder, no follow-up after the visit and no record of why people said no.",
    fix: "Reminders, no-show recovery and a follow-up sequence after every consultation.",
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
    audience: "Clinics with an outdated site or no clear way to book.",
    timeline: "3 to 4 weeks, fixed scope",
    includes: [
      "A page for every treatment, written around what patients ask first",
      "Online booking and one-tap WhatsApp on every page",
      "English and Arabic with a properly built right-to-left layout",
      "Google Business profile and local search setup",
      "Analytics that count enquiries and bookings, not just visits",
    ],
  },
  {
    id: "growth",
    name: "Patient growth",
    summary: "Search and paid campaigns focused on the treatments that pay best.",
    audience: "Clinics with a working website that need more of the right enquiries.",
    timeline: "Monthly, three month minimum",
    includes: [
      "Local and treatment search optimisation",
      "Google and Meta campaigns planned one treatment at a time",
      "Advertising claims and images checked against UAE and UK rules",
      "Landing pages that match each campaign",
      "A monthly report with cost per booked consultation",
    ],
  },
  {
    id: "reception",
    name: "AI receptionist",
    summary: "A WhatsApp and website assistant that answers, qualifies and books around the clock.",
    audience: "Clinics that get enquiries but reply late or lose them before booking.",
    timeline: "Live in 2 weeks, then monthly",
    includes: [
      "Answers from treatment and price information your clinic approves",
      "Qualifies the enquiry and offers real diary slots",
      "Hands over to your team the moment a patient asks for a person",
      "Follows up no-shows and consultations that did not convert",
      "Runs on the official WhatsApp Business API with a written data policy",
    ],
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
    text: "We review your site, search listing and response times, then agree the treatments to focus on.",
  },
  {
    title: "Build",
    text: "Booking pages and the assistant are built from the treatment and price information you approve.",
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
    question: "Does the assistant give medical advice?",
    answer:
      "No. It answers questions from content your clinic approves, such as treatments, opening hours and price ranges, and hands over to your team for anything clinical. It never diagnoses or recommends a treatment.",
  },
  {
    question: "How does the WhatsApp assistant connect?",
    answer:
      "Through the official WhatsApp Business API on your clinic number. Your team can read every conversation and take over at any point.",
  },
  {
    question: "Do you build in Arabic?",
    answer:
      "Yes. Websites and the assistant work in English and Arabic, with right-to-left layouts built properly rather than mirrored afterwards.",
  },
  {
    question: "What do you need from us to start?",
    answer:
      "Access to your website and Google Business profile, the treatments you want to promote, and your approval of the answers and price ranges the assistant may share.",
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
    question: "Who owns the website and ad accounts?",
    answer:
      "You do. Everything is set up in your name, and you keep full access whether or not we keep working together.",
  },
];
