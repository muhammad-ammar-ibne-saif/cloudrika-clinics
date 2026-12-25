import type { Metadata } from "next";
import Pilot from "@/components/sections/Pilot";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "30 day clinic pilot",
  description:
    "A 30 day founding pilot for dental and aesthetic clinics in Dubai, Abu Dhabi and the UK: what happens each week, what you get and what we ask in return.",
  alternates: { canonical: "/pilot" },
};

export default function PilotPage() {
  return (
    <>
      <Container className="pt-6">
        <Breadcrumbs name="Pilot" path="/pilot" />
      </Container>
      <Pilot />
    </>
  );
}
