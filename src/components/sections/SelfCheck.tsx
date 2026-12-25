"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import Container from "@/components/ui/Container";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import Gauge from "@/components/vectors/Gauge";
import { AUDIT_FORM_ID } from "@/lib/content";
import { checks, encodeAnswers, scoreAnswers } from "@/lib/diagnostic";
import Words from "@/motion/Words";
import Reveal from "@/motion/Reveal";
import { freshStart, type Progress } from "./checkProgress";

const CheckSteps = dynamic(() => import("./CheckSteps"));

type State = Progress & { open: boolean };

export default function SelfCheck() {
  const [{ open, step, answers }, setState] = useState<State>({ ...freshStart, open: false });
  const toAudit = useRef(false);
  const result = scoreAnswers(answers);
  const answered = Object.keys(answers).length;

  const goToAudit = () => {
    toAudit.current = true;
    setState({ step, answers, open: false });
  };

  const afterClose = (event: Event) => {
    if (!toAudit.current) return;
    event.preventDefault();
    toAudit.current = false;
    document.getElementById("audit")?.scrollIntoView();
    document.getElementById("name")?.focus({ preventScroll: true });
  };

  return (
    <section id="check" className="scroll-mt-16 py-16 sm:py-24">
      <Container>
        <Reveal className="grid items-center gap-8 rounded-[2rem] border-2 border-sky-deep px-6 py-9 sm:px-12 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          <div>
            <Words text="What’s your clinic’s score?" />
            <p className="mt-3 text-lg text-mute">Eight quick questions. Two minutes.</p>
            <Dialog open={open} onOpenChange={(next) => setState({ step, answers, open: next })}>
              <DialogTrigger asChild>
                <Button className="mt-6">
                  {result.complete ? "See my result" : answered > 0 ? "Continue the self-check" : "Start the self-check"}
                </Button>
              </DialogTrigger>
              <DialogContent aria-describedby={undefined} onCloseAutoFocus={afterClose} className={step < checks.length ? "" : "max-w-5xl"}>
                <DialogTitle className="sr-only">Clinic self-check</DialogTitle>
                <CheckSteps progress={{ step, answers }} onChange={(next) => setState({ ...next, open: true })} onAudit={goToAudit} />
              </DialogContent>
            </Dialog>
          </div>
          <Gauge score={result.complete ? result.overall : null} />
        </Reveal>
        <input type="hidden" form={AUDIT_FORM_ID} name="startWith" value={result.complete ? result.startWith : ""} />
        <input type="hidden" form={AUDIT_FORM_ID} name="checkAnswers" value={encodeAnswers(answers)} />
      </Container>
    </section>
  );
}
