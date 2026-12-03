import Image from "next/image";
import type { CaseImage, CaseSection as Section } from "@/types";

const pad = (n: number) => String(n).padStart(2, "0");

function CaseImg({ image, sizes }: { image: CaseImage; sizes: string }) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      className="h-auto w-full bg-surface"
    />
  );
}

// One block of a case study: title on the left, story on the right, images full width below
export default function CaseSection({
  section,
  number,
}: {
  section: Section;
  number: number;
}) {
  return (
    <section className="border-t border-line py-14 md:py-20">
      <div className="grid gap-8 lg:grid-cols-[4fr_8fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-display text-xl font-medium text-primary">
            {pad(number)}
          </p>
          <h2 className="mt-2 font-display text-4xl leading-none font-medium text-ink uppercase md:text-5xl">
            {section.title}
          </h2>
          {section.tag && (
            <span className="mt-4 inline-block rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary">
              {section.tag}
            </span>
          )}
        </div>

        <div className="min-w-0">
          {section.lead && (
            <p className="text-xl leading-snug font-medium text-ink md:text-2xl">
              {section.lead}
            </p>
          )}
          {section.body && (
            <div className="mt-4 max-w-2xl space-y-4 first:mt-0">
              {section.body.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          )}

          {section.points && (
            <ul className="mt-6 grid gap-x-8 gap-y-3 first:mt-0 sm:grid-cols-2">
              {section.points.map((point) => (
                <li key={point} className="flex gap-3 text-base text-ink">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
                  {point}
                </li>
              ))}
            </ul>
          )}

          {section.compare && (
            <div className="mt-6 grid gap-3 first:mt-0 sm:grid-cols-2">
              <div className="bg-surface p-6">
                <p className="text-sm font-semibold text-muted uppercase">
                  Before
                </p>
                <ul className="mt-4 space-y-2 text-muted">
                  {section.compare.before.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-primary p-6 text-white">
                <p className="text-sm font-semibold text-primary-100 uppercase">
                  After
                </p>
                <ul className="mt-4 space-y-2">
                  {section.compare.after.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {section.steps && (
            <ol className="mt-6 space-y-12 first:mt-0">
              {section.steps.map((step, i) => (
                <li key={step.title}>
                  <h3 className="flex items-baseline gap-3 text-xl font-semibold tracking-tight text-ink md:text-2xl">
                    <span className="font-display text-lg font-medium text-primary">
                      {pad(i + 1)}
                    </span>
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
                    {step.text}
                  </p>
                  {step.image && (
                    <div className="mt-6">
                      <CaseImg
                        image={step.image}
                        sizes="(min-width: 1024px) 800px, 100vw"
                      />
                    </div>
                  )}
                </li>
              ))}
            </ol>
          )}

          {section.note && (
            <p className="mt-6 text-sm text-muted italic">{section.note}</p>
          )}
        </div>
      </div>

      {section.images && (
        <div className="mt-10 space-y-6 md:mt-14">
          {section.images.map((image) => (
            <CaseImg
              key={image.src}
              image={image}
              sizes="(min-width: 1440px) 1240px, 100vw"
            />
          ))}
        </div>
      )}
    </section>
  );
}
