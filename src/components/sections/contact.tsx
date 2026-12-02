import Container from "@/components/shared/container";
import { ArrowUpRight } from "@/components/shared/icons";
import { CONTACT_EMAIL } from "@/lib/constants";

export default function Contact() {
  return (
    <section id="contact" className="pb-20 md:pb-28">
      <Container>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-primary px-6 py-16 text-center md:px-16 md:py-24">
          <div
            aria-hidden
            className="absolute -top-32 -right-32 size-96 rounded-full bg-primary-500 opacity-60 blur-3xl"
          />
          <div
            aria-hidden
            className="absolute -bottom-40 -left-24 size-96 rounded-full bg-primary-900 opacity-50 blur-3xl"
          />

          <div className="relative">
            <p className="text-sm font-semibold tracking-wide text-primary-100 uppercase">
              Contact
            </p>
            <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-white md:text-6xl">
              Let&apos;s build something great together.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-primary-100">
              Have a project in mind or just want to say hi? My inbox is always
              open.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-10 inline-flex max-w-full items-center gap-2 rounded-full bg-white px-5 py-4 text-sm font-semibold break-all text-primary transition-colors hover:bg-primary-50 sm:px-8 sm:text-base"
            >
              {CONTACT_EMAIL} <ArrowUpRight width={18} height={18} />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
