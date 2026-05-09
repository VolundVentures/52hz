import Hero from "@/components/hero";
import Marquee from "@/components/marquee";
import Services from "@/components/services";
import Works from "@/components/works";
import Identities from "@/components/identities";
import About from "@/components/about";
import Process from "@/components/process";
import Testimonials from "@/components/testimonials";
import CTA from "@/components/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Works />
      <Identities />
      <Services />
      <About />
      <Process />
      <Testimonials />
      <CTA />
    </>
  );
}
