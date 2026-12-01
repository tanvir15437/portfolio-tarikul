import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Work from "@/components/sections/work";
import Services from "@/components/sections/services";
import Testimonials from "@/components/sections/testimonials";
import Resume from "@/components/sections/resume";
import FaqSection from "@/components/sections/faq";
import Contact from "@/components/sections/contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Work />
      <Services />
      <Testimonials />
      <Resume />
      <FaqSection />
      <Contact />
    </main>
  );
}
