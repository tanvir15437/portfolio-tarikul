import Hero from "@/components/sections/hero";
import Work from "@/components/sections/work";
import Services from "@/components/sections/services";
import Process from "@/components/sections/process";
import Testimonials from "@/components/sections/testimonials";
import Resume from "@/components/sections/resume";
import FaqSection from "@/components/sections/faq";
import Contact from "@/components/sections/contact";

export default function Home() {
  return (
    <main>
      <Hero />
      {/* Hidden for now: put <About /> back here to show it again */}
      <Work />
      <Services />
      <Process />
      <Resume />
      <Testimonials />
      <FaqSection />
      <Contact />
    </main>
  );
}
