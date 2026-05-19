import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { Benefits } from "@/components/Benefits";
import { CinematicShowcase } from "@/components/CinematicShowcase";
import { About } from "@/components/About";
import { Cta } from "@/components/Cta";

import { benefits } from "@/components/data";

export default function Home() {
  return (
    <Container>
      <Hero />

      <Benefits data={benefits} />

      <CinematicShowcase />

      <About />

      <Cta />
    </Container>
  );
}
