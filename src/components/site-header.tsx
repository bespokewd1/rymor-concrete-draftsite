import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import logoCharcoal from "@/assets/rymor-logo-charcoal.png.asset.json";
import logoWhite from "@/assets/rymor-logo-white.png.asset.json";
import { business, serviceSections } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

export function SiteHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  const solid = scrolled || menuOpen;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
          solid
            ? "border-ink/10 bg-background/95 text-ink backdrop-blur-md"
            : "border-cream/15 bg-transparent text-cream",
        )}
      >
        <div className="site-container flex h-[84px] items-center justify-between gap-5 lg:h-[96px]">
          <Link to="/" aria-label="Rymor Concrete Co. home" className="relative z-50 shrink-0">
            <img
              src={solid ? logoCharcoal.url : logoWhite.url}
              width="548"
              height="236"
              className="h-auto w-[152px] sm:w-[174px]"
              alt="Rymor Concrete Co."
            />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {navigation.map((item) => {
              const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
              if (item.to === "/services") {
                const servicesActive = active || pathname === "/residential-concrete" || pathname === "/commercial-concrete";
                const closeServices = () => setServicesOpen(false);
                const itemClass = "block px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-card hover:text-orange focus-visible:bg-card focus-visible:text-orange";
                return (
                  <div
                    key={item.to}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={closeServices}
                    onFocus={() => setServicesOpen(true)}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) closeServices();
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Escape") closeServices();
                    }}
                  >
                    <Link
                      to="/services"
                      aria-haspopup="true"
                      aria-expanded={servicesOpen}
                      onClick={closeServices}
                      className={cn(
                        "nav-link relative inline-flex items-center gap-1.5 py-3 text-[13px] font-semibold tracking-wide",
                        servicesActive && "nav-link-active text-orange",
                      )}
                    >
                      {item.label}
                      <ChevronDown className={cn("size-3.5 transition-transform", servicesOpen && "rotate-180")} aria-hidden="true" />
                    </Link>
                    {servicesOpen ? (
                      <div className="absolute left-1/2 top-full w-80 -translate-x-1/2 pt-2">
                        <div className="border border-ink/15 bg-background py-3 text-ink" data-testid="services-menu">
                          <p className="eyebrow px-5 pb-2 pt-1 text-concrete">Our services</p>
                          {serviceSections.map((section) => (
                            <Link key={section.id} to="/services" hash={section.id} onClick={closeServices} className={itemClass}>
                              {section.title}
                            </Link>
                          ))}
                          <div className="mx-5 my-2 border-t border-ink/10" />
                          <Link to="/residential-concrete" onClick={closeServices} className={itemClass}>Residential Concrete</Link>
                          <Link to="/commercial-concrete" onClick={closeServices} className={itemClass}>Commercial Concrete</Link>
                          <Link to="/services" onClick={closeServices} className={cn(itemClass, "font-semibold text-orange")}>View all services</Link>
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              }
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "nav-link relative py-3 text-[13px] font-semibold tracking-wide",
                    active && "nav-link-active text-orange",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <a
              href={business.phoneHref}
              className="hidden items-center gap-2 text-sm font-semibold xl:flex"
            >
              <Phone className="size-4 text-orange" aria-hidden="true" />
              {business.phoneDisplay}
            </a>
            <Link to="/contact" className="button-primary">
              Request a Quote
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="relative z-50 flex items-center gap-2 lg:hidden">
            <a
              href={business.phoneHref}
              aria-label={`Call ${business.phoneDisplay}`}
              className="flex size-11 items-center justify-center border border-current/25"
            >
              <Phone className="size-5" aria-hidden="true" />
            </a>
            <button
              type="button"
              className="flex size-11 items-center justify-center border border-current/25"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div
          id="mobile-navigation"
          className="fixed inset-0 z-40 overflow-y-auto bg-background pb-28 pt-28 text-ink lg:hidden"
        >
          <nav className="site-container" aria-label="Mobile navigation">
            <div className="border-t border-ink/15">
              {navigation.map((item, index) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group flex items-center justify-between border-b border-ink/15 py-5 font-display text-3xl font-semibold tracking-tight"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="text-xs font-medium text-orange">0{index + 1}</span>
                    {item.label}
                  </span>
                  <ArrowUpRight className="size-6 text-orange transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <Link to="/residential-concrete" className="border border-ink/15 p-4 text-sm font-semibold">
                Residential Concrete
              </Link>
              <Link to="/commercial-concrete" className="border border-ink/15 p-4 text-sm font-semibold">
                Commercial Concrete
              </Link>
            </div>
            <div className="mt-10 border-l-2 border-orange pl-5">
              <p className="eyebrow text-concrete">Talk to our team</p>
              <a href={business.phoneHref} className="mt-2 block font-display text-2xl font-semibold">
                {business.phoneDisplay}
              </a>
              <a href={`mailto:${business.email}`} className="mt-2 block text-sm text-concrete-dark">
                {business.email}
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </>
  );
}
