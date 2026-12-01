import Container from "@/components/shared/container";
import SectionTitle from "@/components/shared/section-title";
import { Plus } from "@/components/shared/icons";
import { FAQS } from "@/lib/constants";

export default function FaqSection() {
  return (
    <section id="faq" className="py-20 md:py-28">
      <Container className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <SectionTitle
          eyebrow="FAQ"
          title="Questions, answered."
          description="Can't find what you're looking for? Just send me an email."
        />

        <div className="divide-y divide-line border-y border-line">
          {FAQS.map((faq, i) => (
            // <details> opens and closes on click without any JavaScript
            <details key={faq.question} className="group py-6" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary-50 text-primary transition-transform group-open:rotate-45">
                  <Plus width={18} height={18} />
                </span>
              </summary>
              <p className="mt-4 pr-14 text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
