import Container from "@/components/shared/container";
import Logo from "@/components/shared/logo";
import { CURRENT_YEAR, SITE_NAME, SOCIAL_LINKS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col items-center justify-between gap-6 py-10 md:flex-row">
        <Logo />
        <p className="text-sm text-muted">
          © {CURRENT_YEAR} {SITE_NAME}. All rights reserved.
        </p>
        <div className="flex gap-6">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}
