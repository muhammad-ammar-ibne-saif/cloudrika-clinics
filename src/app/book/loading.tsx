import Container from "@/components/ui/Container";
import LogoMark from "@/components/ui/LogoMark";

export default function BookLoading() {
  return (
    <Container className="flex min-h-screen flex-col items-center justify-center gap-5">
      <LogoMark size={72} motion="loading" />
      <p role="status" className="text-lg text-mute">
        Finding open times
      </p>
    </Container>
  );
}
