import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="py-32">
      <h1 className="text-5xl font-bold tracking-[-0.03em] sm:text-6xl">This page does not exist.</h1>
      <p className="mt-5 max-w-md text-lg text-mute">The link may be old or mistyped. Start again from the home page.</p>
      <ButtonLink href="/" className="mt-8">
        Go to the home page
      </ButtonLink>
    </Container>
  );
}
