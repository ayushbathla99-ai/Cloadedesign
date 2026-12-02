import { Accent, Arrow, Button, Container, Eyebrow, Heading } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-abyss pb-28 pt-40 text-white">
      <div className="grid-bg mask-fade pointer-events-none absolute inset-0" />
      <div className="splash pointer-events-none absolute inset-0" />
      <Container className="relative max-w-3xl text-center">
        <Eyebrow dark>Page in progress</Eyebrow>
        <Heading as="h1">
          This page is still being <Accent glow>engineered</Accent>.
        </Heading>
        <p className="mx-auto mt-6 max-w-xl text-white/65">
          We&apos;re rebuilding the site one page at a time. Start from the home page, or book a diagnostic and we&apos;ll walk you
          through it live.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button href="/">
            Back to home <Arrow />
          </Button>
          <Button href="/contact" variant="ghost-dark">
            Book a GTM System Audit
          </Button>
        </div>
      </Container>
    </section>
  );
}
