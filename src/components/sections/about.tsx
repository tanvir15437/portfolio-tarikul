import Image from "next/image";
import Container from "@/components/shared/container";
import { ABOUT } from "@/lib/constants";
import { cn } from "@/lib/utils";

// Three shades of the brand blue, light to dark
const cardStyles = [
  {
    card: "bg-primary-100",
    number: "text-primary-700",
    title: "text-ink",
    text: "text-muted",
  },
  {
    card: "bg-primary",
    number: "text-primary-100",
    title: "text-white",
    text: "text-primary-100",
  },
  {
    card: "bg-primary-900",
    number: "text-primary-100",
    title: "text-white",
    text: "text-primary-100",
  },
];

export default function About() {
  return (
    <section id="about" className="pt-16 pb-20 md:pt-24 md:pb-28">
      <Container>
        {/* Top: headline + intro on the left, label + photo on the right */}
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:gap-x-16 lg:gap-y-6">
          <p className="flex items-center gap-2 text-sm font-semibold text-ink lg:col-start-2 lg:row-start-1 lg:justify-self-end">
            <span className="size-2 rounded-full bg-primary" />
            About me
          </p>

          <div className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <h2 className="max-w-[56rem] font-display text-[1.75rem] leading-[1.1] font-medium text-ink uppercase text-balance sm:text-3xl xl:text-[2.25rem]">
              {ABOUT.headline}
            </h2>
            <p className="mt-6 max-w-xl text-base text-muted md:mt-8">
              {ABOUT.description}
            </p>
          </div>

          {/* PLACEHOLDER: swap for a workspace photo when you have one */}
          <Image
            src="/images/tarikul-islam.png"
            alt="Tarikul Islam"
            width={1000}
            height={1056}
            sizes="(min-width: 1024px) 256px, 100vw"
            className="h-52 w-full rounded-2xl object-cover object-[center_28%] sm:h-44 sm:w-72 lg:col-start-2 lg:row-start-2 lg:w-64 lg:justify-self-end"
          />
        </div>

        {/* Bottom: three cards */}
        <div className="mt-12 grid gap-4 md:mt-16 lg:grid-cols-3">
          {ABOUT.cards.map((item, i) => {
            const style = cardStyles[i % cardStyles.length];
            return (
              <article
                key={item.title}
                className={cn(
                  "flex min-h-[280px] flex-col justify-between gap-10 rounded-[1.75rem] p-6 md:p-8 lg:min-h-[340px]",
                  style.card,
                )}
              >
                <p
                  className={cn("self-end text-sm font-semibold", style.number)}
                >
                  ({String(i + 1).padStart(2, "0")})
                </p>
                <div>
                  <h3
                    className={cn(
                      "font-display text-[2rem] leading-none font-medium whitespace-nowrap uppercase md:text-[2.5rem] lg:text-[1.875rem] xl:text-[clamp(2.1rem,calc(3.125vw-5px),2.5rem)]",
                      style.title,
                    )}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-4 text-[15px] leading-relaxed",
                      style.text,
                    )}
                  >
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
