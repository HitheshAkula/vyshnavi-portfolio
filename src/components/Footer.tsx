import { portfolioConfig } from "@/config/portfolio";

export function Footer() {
  const { personal, footer, contact } = portfolioConfig;
  const currentYear = new Date().getFullYear();

  const socialItems = [
    contact.links.linkedin
      ? { label: "LinkedIn", href: contact.links.linkedin }
      : null,
    contact.links.github
      ? { label: "GitHub", href: contact.links.github }
      : null,
    contact.links.instagram
      ? { label: "Instagram", href: contact.links.instagram }
      : null,
    contact.links.email
      ? { label: "Email", href: `mailto:${contact.links.email}` }
      : null,
  ].filter((item): item is { label: string; href: string } => Boolean(item));

  return (
    <footer className="bg-charcoal text-ivory border-t border-gold/25">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14 py-14">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-end">
          {/* Identity */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3.5">
              <span className="flex h-9 w-9 items-center justify-center border border-gold/55 font-serif text-[11px] tracking-[0.2em] text-gold pl-[0.2em]">
                {personal.monogram}
              </span>
              <span className="font-serif text-2xl text-ivory">
                {personal.fullName}
              </span>
            </div>
            <p className="mt-3 text-[11px] uppercase tracking-[0.24em] text-gold/80">
              {footer.pillars}
            </p>
          </div>

          {/* Closing Statement */}
          <p className="text-center font-serif italic text-lg sm:text-xl text-rose/90">
            {footer.closingStatement}
          </p>

          {/* Optional social links */}
          {socialItems.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-5">
              {socialItems.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    link.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="text-[11px] uppercase tracking-[0.2em] text-ivory/70 transition hover:text-gold"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-ivory/10 pt-6 text-[11px] text-ivory/45 sm:flex-row">
          <p>
            &copy; {currentYear} {personal.fullName}. All rights reserved.
          </p>
          <p>{personal.concept}</p>
        </div>
      </div>
    </footer>
  );
}
