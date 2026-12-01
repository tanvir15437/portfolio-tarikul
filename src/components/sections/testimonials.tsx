import Container from "@/components/shared/container";
import SectionTitle from "@/components/shared/section-title";
import { Quote } from "@/components/shared/icons";
import { TESTIMONIALS } from "@/lib/constants";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28">
      <Container>
        <SectionTitle
          eyebrow="Testimonials"
          title="Kind words from clients."
          align="center"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, i) => (
            <figure
              key={i}
              className="flex flex-col rounded-[1.75rem] border border-line bg-white p-8"
            >
              <Quote width={32} height={32} className="text-primary" />
              <blockquote className="mt-5 flex-1 text-ink">
                {item.quote}
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <span className="size-11 rounded-full bg-gradient-to-br from-primary-500 to-primary-900" />
                <span>
                  <span className="block font-semibold text-ink">
                    {item.name}
                  </span>
                  <span className="block text-sm text-muted">{item.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
