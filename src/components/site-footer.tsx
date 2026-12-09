import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import logoWhite from "@/assets/rymor-logo-white.png.asset.json";
import { agency, business, serviceAreas, serviceSections } from "@/lib/site-data";

const quickLinks = [
  ["Home", "/"],
  ["Services", "/services"],
  ["Projects", "/projects"],
  ["About", "/about"],
  ["Contact", "/contact"],
] as const;

const pageSearchLinks = [
  ["Residential Concrete Contractor Edmonton", "/residential-concrete"],
  ["Commercial Concrete Contractor Edmonton", "/commercial-concrete"],
  ["Concrete Project Gallery Edmonton", "/projects"],
  ["About Rymor Concrete Co.", "/about"],
  ["Request a Concrete Quote", "/contact"],
] as const;

const tagClass =
  "inline-flex border border-cream/20 px-3 py-2 text-xs leading-4 text-cream/65 transition-colors hover:border-orange hover:text-orange";

const socialClass = "inline-flex size-11 items-center justify-center border border-cream/25";

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 10.2v3.9h5.5c-.24 1.4-1.7 4.1-5.5 4.1a6.2 6.2 0 0 1 0-12.4c1.9 0 3.2.8 3.9 1.5l2.7-2.6C16.9 3.1 14.7 2 12 2a10 10 0 1 0 0 20c5.8 0 9.6-4 9.6-9.8 0-.7-.1-1.2-.2-1.7H12Z" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-night pb-24 text-cream md:pb-0">
      <div className="site-container py-16 sm:py-20">
        <div className="grid gap-12 border-b border-cream/15 pb-14 md:grid-cols-2 lg:grid-cols-[1.25fr_0.75fr_1fr_1fr] lg:gap-10">
          <div>
            <Link to="/" aria-label="Rymor Concrete Co. home">
              <img
                src={logoWhite.url}
                width="548"
                height="236"
                className="h-auto w-[190px]"
                alt="Rymor Concrete Co."
                loading="lazy"
              />
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-6 text-cream/60">
              Quality residential and commercial concrete services backed by over 20 years of industry experience.
            </p>
            <ul className="mt-7 flex gap-2" aria-label="Social profiles">
              <li>
                <a
                  href={business.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className={`${socialClass} transition-colors hover:border-orange hover:bg-orange`}
                  aria-label="Visit Rymor Concrete on Facebook"
                >
                  <Facebook className="size-5" aria-hidden="true" />
                </a>
              </li>
              {/* Not linked until the business supplies these profiles. */}
              <li className={socialClass} aria-hidden="true" data-testid="social-static">
                <Instagram className="size-5" />
              </li>
              <li className={socialClass} aria-hidden="true" data-testid="social-static">
                <GoogleIcon className="size-5" />
              </li>
              <li className={socialClass} aria-hidden="true" data-testid="social-static">
                <Linkedin className="size-5" />
              </li>
            </ul>
          </div>

          <div>
            <h2 className="eyebrow text-orange">Quick Links</h2>
            <ul className="mt-6 space-y-3">
              {quickLinks.map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-cream/70 transition-colors hover:text-orange">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="eyebrow text-orange">Services</h2>
            <ul className="mt-6 space-y-3">
              {serviceSections.map((section) => (
                <li key={section.id}>
                  <Link to="/services" hash={section.id} className="text-sm leading-5 text-cream/70 transition-colors hover:text-orange">
                    {section.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="eyebrow text-orange">Contact</h2>
            <div className="mt-6 space-y-4 text-sm">
              <a href={business.phoneHref} className="flex items-center gap-3 text-cream/80 hover:text-orange">
                <Phone className="size-4 shrink-0 text-orange" aria-hidden="true" />
                {business.phoneDisplay}
              </a>
              <a href={`mailto:${business.email}`} className="flex items-center gap-3 break-all text-cream/80 hover:text-orange">
                <Mail className="size-4 shrink-0 text-orange" aria-hidden="true" />
                {business.email}
              </a>
              <p className="flex items-center gap-3 text-cream/60">
                <MapPin className="size-4 shrink-0 text-orange" aria-hidden="true" />
                Edmonton, Alberta, Canada
              </p>
            </div>
            <Link to="/contact" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-orange">
              Start your project <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <nav className="border-b border-cream/15 py-8" aria-label="Concrete services and service areas">
          <h2 className="eyebrow mb-4 text-cream/40">Concrete services in the Edmonton area</h2>
          <ul className="flex flex-wrap gap-2">
            {serviceSections.map((section) => (
              <li key={section.id}>
                <Link to="/services" hash={section.id} className={tagClass}>{section.searchLabel}</Link>
              </li>
            ))}
            {pageSearchLinks.map(([label, to]) => (
              <li key={to}>
                <Link to={to} className={tagClass}>{label}</Link>
              </li>
            ))}
          </ul>
          <h2 className="eyebrow mb-4 mt-8 text-cream/40">Proudly serving</h2>
          <ul className="flex flex-wrap gap-2">
            {serviceAreas.map((area) => (
              <li key={area}>
                <Link to="/services" className={tagClass}>Concrete Contractor {area}, AB</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-2 pt-7 text-xs text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Rymor Concrete Co. All Rights Reserved.</p>
          <p>Residential & Commercial Concrete · Edmonton Region</p>
        </div>
        <p className="mt-6 border-t border-cream/10 pt-5 text-center text-[11px] tracking-wide text-cream/40">
          Digital Marketing by{" "}
          {agency.url ? (
            <a href={agency.url} target="_blank" rel="noopener" className="font-medium text-cream/60 underline-offset-4 transition-colors hover:text-orange hover:underline">
              {agency.name}
            </a>
          ) : (
            <span className="font-medium text-cream/60">{agency.name}</span>
          )}
        </p>
      </div>
    </footer>
  );
}

export function MobileContactBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-cream/20 bg-night text-cream md:hidden">
      <a href={business.phoneHref} className="flex min-h-16 items-center justify-center gap-2 border-r border-cream/20 text-sm font-semibold">
        <Phone className="size-4 text-orange" aria-hidden="true" /> Call Now
      </a>
      <Link to="/contact" className="flex min-h-16 items-center justify-center gap-2 bg-orange text-sm font-semibold text-night">
        Request Quote <ArrowUpRight className="size-4" aria-hidden="true" />
      </Link>
    </div>
  );
}
