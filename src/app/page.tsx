import { Contact } from "@/components/sections/Contact";
import { Founder } from "@/components/sections/Founder";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Problem />
      <Services />
      <Process />
      <Founder />
      <Contact />
    </>
  );
}
