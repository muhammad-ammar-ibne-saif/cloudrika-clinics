import Icon from "@/components/ui/Icon";

type Message = { from: "patient" | "clinic"; text: string; time: string; delay: number };

const thread: readonly Message[] = [
  { from: "patient", text: "Hi, how much does an implant cost?", time: "11:42 pm", delay: 500 },
  {
    from: "clinic",
    text: "Thanks for asking. The price depends on your scan, so Dr. Rana offers a free consultation first. Is the missing tooth at the front or the back?",
    time: "11:42 pm",
    delay: 1700,
  },
  { from: "patient", text: "Back, lower left", time: "11:43 pm", delay: 3200 },
  {
    from: "clinic",
    text: "Thank you. I have Thursday 10:30 am or Friday 4:00 pm. Which suits you?",
    time: "11:43 pm",
    delay: 4300,
  },
  { from: "patient", text: "Thursday please", time: "11:44 pm", delay: 5600 },
];

const bubble: Record<Message["from"], string> = {
  patient: "ml-auto rounded-br-md bg-white text-ink",
  clinic: "mr-auto rounded-bl-md bg-ink text-white",
};

export default function ChatDemo() {
  return (
    <figure className="m-0">
      <div className="rounded-[2rem] bg-curing p-4 text-white sm:p-6">
        <div className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gingiva text-base font-bold text-ink">
            M
          </span>
          <div>
            <p className="text-base font-semibold leading-tight">Marina Smile Clinic</p>
            <p className="text-sm text-white/80">Clinic closed. Assistant replying.</p>
          </div>
        </div>
        <ol aria-label="Sample WhatsApp conversation" className="mt-5 flex flex-col gap-3">
          {thread.map((message) => (
            <li
              key={message.delay}
              style={{ animationDelay: `${message.delay}ms` }}
              className={`max-w-[82%] animate-bubble rounded-2xl px-4 py-1 text-[13px] leading-snug ${bubble[message.from]}`}
            >
              {message.text}
              <span
                className={`mt-1 block text-right text-xs ${message.from === "patient" ? "text-ink/50" : "text-white/60"}`}
              >
                {message.time}
              </span>
            </li>
          ))}
          <li
            style={{ animationDelay: "6900ms" }}
            className="flex animate-bubble items-center gap-2 self-center rounded-full bg-gingiva px-4 py-2.5 text-sm font-semibold text-ink"
          >
            <Icon name="check" size={18} />
            Booked for Thursday 10:30 am with Dr. Rana
          </li>
        </ol>
      </div>
      <figcaption className="mt-3 text-sm text-mute">
        Sample conversation. The clinic and doctor are fictional.
      </figcaption>
    </figure>
  );
}
