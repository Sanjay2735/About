import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { brandInfo } from '../data/about';

export function Navbar() {
  const { pathname } = useLocation();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-nav text-cream shadow-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Brand mark */}
        <Link to="/about" className="flex items-center gap-3 focus:outline-none">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-blush/60 bg-maroon/40 text-xs font-serif tracking-wider text-cream">
            AI
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-lg tracking-[0.18em] text-cream">
              {brandInfo.name}
            </span>
            <span className="mt-1 text-[9px] font-medium tracking-[0.22em] text-cream/75">
              {brandInfo.tagline}
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {brandInfo.navLinks.map((item) => {
            const isActive =
              item.to === '/about'
                ? pathname === '/about' || pathname === '/'
                : pathname === item.to;

            if (item.hasDropdown) {
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    aria-expanded={servicesOpen}
                    className="flex items-center gap-1 text-xs font-medium tracking-[0.16em] text-cream/85 transition-colors hover:text-blush"
                  >
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>

                  {servicesOpen && (
                    <div className="absolute left-0 top-full pt-3">
                      <ul className="w-44 rounded-xl border border-blush/20 bg-nav py-2 shadow-xl">
                        {brandInfo.servicesDropdown.map((service) => (
                          <li key={service}>
                            <a
                              href="#services"
                              onClick={() => setServicesOpen(false)}
                              className="block px-4 py-2 text-xs tracking-[0.12em] text-cream/85 transition-colors hover:bg-maroon/60 hover:text-blush"
                            >
                              {service}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                to={item.to}
                className={`relative text-xs font-medium tracking-[0.16em] transition-colors hover:text-blush ${
                  isActive ? 'text-cream' : 'text-cream/80'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-1.5 left-0 h-[1.5px] w-full bg-cream" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA button */}
        <div className="hidden md:block">
          <Link
            to={brandInfo.ctaTo}
            className="inline-flex items-center gap-2 rounded-full bg-blush px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-ink transition-transform hover:-translate-y-0.5 hover:bg-cream"
          >
            {brandInfo.ctaLabel}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 text-cream md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-cream/10 bg-nav px-6 pb-6 pt-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {brandInfo.navLinks.map((item) =>
              item.hasDropdown ? (
                <a
                  key={item.label}
                  href="#services"
                  onClick={() => setMobileOpen(false)}
                  className="text-xs font-medium tracking-[0.16em] text-cream/90"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="text-xs font-medium tracking-[0.16em] text-cream/90"
                >
                  {item.label}
                </Link>
              ),
            )}
            <Link
              to={brandInfo.ctaTo}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-blush px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-ink"
            >
              {brandInfo.ctaLabel}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
