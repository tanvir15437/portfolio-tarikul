import Logo from "@/components/shared/logo";
import Container from "@/components/shared/container";
import { Dribbble, Download, LinkedIn } from "@/components/shared/icons";
import { CV_URL, SOCIAL_LINKS } from "@/lib/constants";

const socialIcons = { Dribbble, LinkedIn } as const;

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-background/80 backdrop-blur-md">
      <Container className="grid h-18 grid-cols-[1fr_auto_1fr] items-center gap-4">
        <Logo />

        <nav
          aria-label="Social links"
          className="flex items-center gap-5 md:gap-7"
        >
          {SOCIAL_LINKS.map((link) => {
            const Icon = socialIcons[link.label as keyof typeof socialIcons];
            return (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-primary"
              >
                {Icon && <Icon width={18} height={18} />}
                <span className="hidden md:inline">{link.label}</span>
              </a>
            );
          })}
        </nav>

        <a
          href={CV_URL}
          download
          className="inline-flex items-center gap-2 justify-self-end rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700 md:px-5"
        >
          <Download width={16} height={16} />
          <span>
            <span className="hidden sm:inline">Download </span>CV
          </span>
        </a>
      </Container>
    </header>
  );
}
