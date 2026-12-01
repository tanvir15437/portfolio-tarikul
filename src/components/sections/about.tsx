import Container from "@/components/shared/container";
import SectionTitle from "@/components/shared/section-title";

const highlights = [
  { title: "User-centred", text: "Every decision starts with the people using the product." },
  { title: "Detail-oriented", text: "Spacing, states and edge cases are part of the design." },
  { title: "Collaborative", text: "I work closely with PMs and developers from day one." },
];

export default function About() {
  return (
    <section id="about" className="bg-surface py-20 md:py-28">
      <Container className="grid gap-12 md:grid-cols-2 md:gap-20">
        <SectionTitle eyebrow="About me" title="Design that solves real problems." />

        <div>
          <p className="text-lg text-muted">
            I&apos;m a UI/UX & Product Designer with 2+ years of experience designing digital
            products for web and mobile. I enjoy taking messy, complex problems and shaping
            them into experiences that feel simple and clear.
          </p>

          <ul className="mt-10 space-y-6">
            {highlights.map((item) => (
              <li key={item.title} className="flex gap-4">
                <span className="mt-1.5 size-2.5 shrink-0 rounded-full bg-primary" />
                <div>
                  <p className="font-semibold text-ink">{item.title}</p>
                  <p className="text-muted">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
