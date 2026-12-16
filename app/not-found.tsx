import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { StatusPill } from "@/components/ui/StatusPill";
import { Button } from "@/components/ui/Button";
import { images } from "@/content/images";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[92vh] items-center overflow-hidden bg-navy pb-20 pt-44 text-ivory">
      <Image src={images.hero404} alt="" fill priority placeholder="blur" sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-navy/80" />
      <Container className="text-center">
        <StatusPill dark status="red">
          Report on hold
        </StatusPill>
        <p className="tabular mt-8 font-display text-[clamp(6rem,20vw,12rem)] font-semibold leading-none">
          4<span className="accent-glow">0</span>4
        </p>
        <h1 className="mt-4 font-display text-display-md font-semibold">This page didn&apos;t pass the checks</h1>
        <p className="mx-auto mt-5 max-w-lg text-lg text-navy-200">The link may be old or mistyped. Let&apos;s get you back to data that adds up.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/projects" variant="outline-dark">
            See my projects
          </Button>
        </div>
      </Container>
    </section>
  );
}
