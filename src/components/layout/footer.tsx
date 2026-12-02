import type { ComponentType, SVGProps } from "react";
import Container from "@/components/shared/container";
import { Dribbble, LinkedIn, Mail, WhatsApp } from "@/components/shared/icons";
import Logo from "@/components/shared/logo";
import {
  CONTACT_EMAIL,
  CURRENT_YEAR,
  DRIBBBLE_URL,
  LINKEDIN_URL,
  SITE_NAME,
  WHATSAPP_NUMBER,
  WHATSAPP_URL,
} from "@/lib/constants";

type ContactLink = {
  label: string; // what is shown
  href: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  external: boolean; // opens in a new tab
};

const CONTACT_LINKS: ContactLink[] = [
  {
    label: WHATSAPP_NUMBER,
    href: WHATSAPP_URL,
    Icon: WhatsApp,
    external: true,
  },
  {
    label: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    Icon: Mail,
    external: false,
  },
  { label: "Dribbble", href: DRIBBBLE_URL, Icon: Dribbble, external: true },
  { label: "LinkedIn", href: LINKEDIN_URL, Icon: LinkedIn, external: true },
];

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="py-12 md:py-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <Logo />
          <ul className="flex flex-wrap gap-3">
            {CONTACT_LINKS.map(({ label, href, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-line px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-primary hover:bg-primary hover:text-white"
                >
                  <Icon
                    width={16}
                    height={16}
                    className="text-primary transition-colors group-hover:text-white"
                  />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-10 border-t border-line pt-6 text-sm text-muted">
          © {CURRENT_YEAR} {SITE_NAME}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
