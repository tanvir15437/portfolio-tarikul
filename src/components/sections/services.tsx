import Container from "@/components/shared/container";
import SectionTitle from "@/components/shared/section-title";
import { SERVICES } from "@/lib/constants";

export default function Services() {
  return (
    <section id="services" className="bg-primary-900 py-20 md:py-28">
      <Container>
        <SectionTitle
          eyebrow="Services"
          title="How I can help."
          description="From the first sketch to the final hand-off, I cover the whole product design process."
          tone="light"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {SERVICES.map((service, i) => (
            <div
              key={service.title}
              className="rounded-[1.75rem] border border-white/10 bg-white/5 p-8 transition-colors hover:bg-white/10 md:p-10"
            >
              <p className="text-sm font-semibold text-primary-100">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 text-2xl font-bold text-white">{service.title}</h3>
              <p className="mt-3 text-primary-100">{service.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
