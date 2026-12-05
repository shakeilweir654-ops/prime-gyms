import { Emblem } from "@/components/brand/Emblem";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <Emblem size={56} className="mb-8 opacity-80" />
      <p className="font-heading text-sm font-semibold uppercase tracking-[0.4em] text-prime-grey">
        404
      </p>
      <h1 className="mt-4 font-heading text-3xl font-semibold uppercase tracking-wide text-metal-static sm:text-4xl">
        This page hasn&apos;t been built yet.
      </h1>
      <p className="mt-4 max-w-md text-prime-grey">
        The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get you back on track.
      </p>
      <Button href="/" className="mt-8">
        Back To Home
      </Button>
    </Container>
  );
}
