import type { Faq, OfferId } from "./content";

type Point = { title: string; text: string };

export type Service = {
  slug: string;
  name: string;
  offer: OfferId;
  title: string;
  description: string;
  heading: string;
  intro: string;
  problem: { title: string; text: readonly string[] };
  points: { title: string; items: readonly Point[] };
  limits: { title: string; items: readonly string[] };
  faqs: readonly Faq[];
  extra?: "demo" | "calculator";
};

export const services: readonly Service[] = [
  {
    slug: "ai-dental-receptionist",
    name: "AI dental receptionist",
    offer: "reception",
    title: "AI receptionist for dentists",
    description:
      "An AI receptionist for dental clinics that answers WhatsApp, Instagram and website enquiries, offers real appointment times and hands clinical questions to your team.",
    heading: "An AI receptionist that knows when to call a dentist.",
    intro:
      "It answers the questions reception hears every day, offers times from your diary and stops the moment a question becomes clinical.",
    problem: {
      title: "Reception cannot be in three places",
      text: [
        "The person at the desk is checking in a patient, the phone is ringing and four messages are waiting. The messages lose, because nobody in the room can see them.",
        "After closing it gets quieter for you and busier for patients. They compare clinics in the evening, and the first useful reply has the advantage.",
      ],
    },
    points: {
      title: "What it does for a dental clinic",
      items: [
        { title: "Answers from your approved content", text: "Treatments, opening hours, parking, payment options and price ranges you agree to share. If the answer is not there, it says so and passes the question on." },
        { title: "Asks before it books", text: "Front tooth or back tooth, new patient or existing, how soon. Your team sees the answers next to the booking." },
        { title: "Offers times that exist", text: "It reads availability from your booking software where that software allows it, so it does not offer a slot that is taken." },
        { title: "Hands over cleanly", text: "Pain, swelling, medication and anything clinical goes to a person with the full conversation attached." },
      ],
    },
    limits: {
      title: "What it will not do",
      items: [
        "Diagnose, recommend a treatment or comment on an X-ray or photo",
        "Quote a price you have not approved",
        "Replace your emergency instructions. You decide what an urgent message receives, and we test it",
        "Pretend to be a person when a patient asks",
      ],
    },
    faqs: [
      { question: "Does it answer phone calls?", answer: "No. It works on WhatsApp, Instagram and your website chat. If most of your enquiries arrive by phone, tell us at the audit, because this may not be the right first step for you." },
      { question: "Will it work with our practice software?", answer: "It depends on what your software lets outside systems do. Some allow bookings to be written in, some only offer a booking link and some offer nothing. We check yours before you commit and tell you which it is." },
      { question: "Who checks what it says?", answer: "You approve the content before launch. During the pilot we read every conversation and correct gaps daily, and your team can read all of them too." },
    ],
    extra: "demo",
  },
  {
    slug: "dental-clinic-websites",
    name: "Dental clinic websites",
    offer: "site",
    title: "Dental clinic website design",
    description:
      "Dental clinic websites with a page for each treatment, booking that works on a phone, and English and Arabic layouts. Fixed scope, usually 3 to 4 weeks.",
    heading: "A clinic website that ends in a booking, not a phone number.",
    intro:
      "Most patients will see your site on a phone, between other things. We build it so they can find their treatment, trust you and book before they are interrupted.",
    problem: {
      title: "Where clinic websites usually lose people",
      text: [
        "Every treatment shares one long page, so someone who searched for aligners has to hunt for them. The booking button opens an email. The page that loads first is a slideshow of the building.",
        "None of that looks broken from inside the clinic. It shows up as fewer enquiries, and it is easy to blame the advertising.",
      ],
    },
    points: {
      title: "What we build",
      items: [
        { title: "One page per treatment", text: "Each opens with the question patients ask first, then who does the treatment, what happens at the visit and how to book." },
        { title: "Booking on every page", text: "A clear button to book or to message you on WhatsApp, within reach of a thumb." },
        { title: "English and Arabic", text: "Arabic pages are laid out right to left from the start, and read by a native speaker before they go live." },
        { title: "Local search basics", text: "Page titles, clinic details that search engines can read, and a Google listing that matches the site." },
      ],
    },
    limits: {
      title: "What we need from you",
      items: [
        "Names, photos and registration details of the people who treat patients",
        "The treatments you want to be known for, in order",
        "Written consent for any patient photo, and only where the advertising rules allow it",
        "One person who can approve text within a day",
      ],
    },
    faqs: [
      { question: "Do we have to replace our current website?", answer: "Not always. If the audit shows that a few pages and a booking button would fix it, we will say so. A rebuild makes sense when the site is slow, hard to edit or has no treatment pages." },
      { question: "Who owns the website?", answer: "You do, including the domain, the content and the accounts it runs on." },
      { question: "Can it connect to our booking system?", answer: "If your system offers a booking link or a connection for outside websites, yes. Otherwise the site can send booking requests to your team in the format you already use." },
    ],
  },
  {
    slug: "whatsapp-automation",
    name: "WhatsApp automation",
    offer: "reception",
    title: "WhatsApp automation for clinics",
    description:
      "WhatsApp automation for dental and aesthetic clinics: instant answers, booking, reminders and missed visit follow-ups on the official WhatsApp Business connection.",
    heading: "WhatsApp that answers, books and reminds, on your own number.",
    intro:
      "Patients already message you there. We turn one shared phone into a channel your whole team can see, with an assistant that covers the gaps.",
    problem: {
      title: "One phone, one drawer, no record",
      text: [
        "In many clinics WhatsApp lives on a single handset. Whoever holds it knows what was promised. When they are off, nobody does.",
        "Messages get read and forgotten, reminders depend on memory, and there is no way to tell how many enquiries became visits.",
      ],
    },
    points: {
      title: "What changes",
      items: [
        { title: "Every message gets a first reply", text: "The assistant answers common questions from content you approve and offers a time to visit." },
        { title: "Reminders go out on schedule", text: "The day before a visit, patients are asked to confirm. A reply to reschedule reaches your team." },
        { title: "Missed visits get a second chance", text: "A short message offers a new time instead of leaving the slot and the patient lost." },
        { title: "Your team shares one inbox", text: "Everyone sees the same conversation, and anyone can take over from the assistant." },
      ],
    },
    limits: {
      title: "WhatsApp rules that shape the work",
      items: [
        "A clinic can reply freely for 24 hours after a patient’s last message",
        "After that, only message templates approved in advance can be sent",
        "Patients must agree to receive messages, so there is no bulk messaging of old contact lists",
        "Marketing messages are kept separate from appointment messages, and patients can stop them",
      ],
    },
    faqs: [
      { question: "Can we keep our current number?", answer: "Often, but moving a number to the business platform can change how you use it in the phone app. We confirm this for your number before anything is moved." },
      { question: "Are there WhatsApp fees?", answer: "WhatsApp charges businesses for some message types, and the rates change by country. You pay those from your own account, and we show the current rates before launch." },
      { question: "Is it only for WhatsApp?", answer: "No. The same assistant can answer on Instagram and your website, so a patient gets the same answer everywhere." },
    ],
  },
  {
    slug: "clinic-marketing",
    name: "Clinic marketing",
    offer: "growth",
    title: "Dental clinic marketing in Dubai and the UK",
    description:
      "Marketing for dental clinics in Dubai, Abu Dhabi and the UK, planned one treatment at a time and measured by cost per booked consultation.",
    heading: "Marketing measured in booked consultations.",
    intro:
      "Clicks and followers do not fill a chair. We plan campaigns one treatment at a time and follow each enquiry through to the visit.",
    problem: {
      title: "Why more advertising often disappoints",
      text: [
        "An advert that says “complete dental care” speaks to nobody in particular. An advert for one treatment, leading to a page about that treatment, gives the patient a reason to continue.",
        "Even then, money leaks if enquiries wait until morning. That is why we look at your website and replies before we suggest spending more.",
      ],
    },
    points: {
      title: "How we work",
      items: [
        { title: "Choose one treatment", text: "We start with one your diary has room for and your team wants more of." },
        { title: "Match the advert to a page", text: "The search term, the advert and the page answer the same question." },
        { title: "Follow it to the visit", text: "Your monthly report shows spend, enquiries, booked consultations and what each one cost." },
        { title: "Build local search alongside", text: "Your Google listing and treatment pages take longer to work, and keep working when the adverts stop." },
      ],
    },
    limits: {
      title: "What to know before you start",
      items: [
        "Three month minimum, because the first weeks are testing",
        "Advertising spend is paid from your own accounts, separate from our fee",
        "Health advertising in the UAE needs approval from the health regulator before it runs, so allow time for it",
        "We cannot promise a number of patients, and would be careful of anyone who does",
      ],
    },
    faqs: [
      { question: "Should we start with marketing?", answer: "Only if your website lets people book and someone answers quickly. If not, fixing those first makes every advert work harder." },
      { question: "Which channels do you use?", answer: "Usually Google for people already searching and Instagram for treatments people discover by seeing them. We start with one, so you can tell what worked." },
      { question: "Do you handle advertising approvals?", answer: "We prepare the text and images with the rules in mind and help with the paperwork. The clinic holds the licence and submits as the advertiser." },
    ],
    extra: "calculator",
  },
  {
    slug: "aesthetic-clinic-marketing",
    name: "Aesthetic clinic marketing",
    offer: "growth",
    title: "Aesthetic clinic marketing in the UAE and UK",
    description:
      "Marketing for aesthetic clinics in the UAE and UK: skin laser, injectables and hair restoration, with careful claims, practitioner credentials and consultation-first pages.",
    heading: "Aesthetic marketing that earns trust before the first visit.",
    intro:
      "Patients choosing an aesthetic clinic ask who will treat them, what it will look like and whether it is safe. Good marketing answers that before it offers anything.",
    problem: {
      title: "A crowded feed and strict rules",
      text: [
        "Many aesthetic clinics post the same before and after images and the same offers. It is hard to tell them apart, and some of those posts are not allowed at all.",
        "The clinics that stand out show their practitioners, explain what a treatment can and cannot do, and make the consultation the first step.",
      ],
    },
    points: {
      title: "What we focus on, by treatment",
      items: [
        { title: "Skin laser", text: "Courses need several visits. We plan pages and reminders around the whole course, not only the first session." },
        { title: "Injectables", text: "The practitioner is the message: qualifications, approach and what happens at a consultation." },
        { title: "Hair restoration", text: "Patients research for months. Clear articles and an assessment step suit them better than a discount." },
        { title: "Reviews and photos", text: "Only real ones, with written consent, and only where the rules allow them." },
      ],
    },
    limits: {
      title: "Rules we plan around",
      items: [
        "In the UK, prescription-only medicines such as botulinum toxin cannot be advertised to the public. We promote the consultation instead",
        "In the UAE, health advertising needs a licence from the health regulator before it runs",
        "No pressure tactics such as countdown offers on medical treatments",
        "Rules change, so we check the current version before each campaign and suggest your own adviser confirms it",
      ],
    },
    faqs: [
      { question: "Can we advertise anti-wrinkle injections in the UK?", answer: "You cannot advertise a prescription-only medicine to the public, and that includes naming it. You can promote a consultation about your concerns. We write pages and adverts on that basis." },
      { question: "Can we use before and after photos?", answer: "It depends on the treatment, the country and the consent you hold. We check each image before it is used and leave out any we are unsure of." },
      { question: "Do you run our Instagram?", answer: "Yes, as part of the monthly service. We plan posts around your practitioners and real questions from patients, and you approve them before they go out." },
    ],
  },
];
