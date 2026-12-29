import { Link } from 'react-router-dom';
import { Instagram, Mail, Phone } from 'lucide-react';
import { aboutData, brandInfo } from '../data/about';

export function Footer() {
  return (
    <footer className="bg-nav text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3 lg:px-10">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-blush/60 bg-maroon/40 text-xs font-serif tracking-wider text-cream">
              AI
            </span>
            <div>
              <p className="font-serif text-lg tracking-[0.18em]">
                {brandInfo.name}
              </p>
              <p className="text-[9px] tracking-[0.22em] text-cream/70">
                {brandInfo.tagline}
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/75">
            {aboutData.footer.summary}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-blush">
            NAVIGATION
          </p>
          <ul className="mt-5 space-y-3 text-sm text-cream/80">
            <li>
              <Link to="/" className="transition-colors hover:text-blush">
                Home
              </Link>
            </li>
            <li>
              <a href="#services" className="transition-colors hover:text-blush">
                Services
              </a>
            </li>
            <li>
              <Link to="/about" className="transition-colors hover:text-blush">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition-colors hover:text-blush">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-blush">
            CONTACT &amp; CONNECT
          </p>
          <ul className="mt-5 space-y-3 text-sm text-cream/80">
            <li>
              <a
                href={brandInfo.phonePrimaryHref}
                className="inline-flex items-center gap-2.5 transition-colors hover:text-blush"
              >
                <Phone className="h-4 w-4 text-blush" />
                <span>{brandInfo.phonePrimary}</span>
              </a>
            </li>
            <li>
              <a
                href={brandInfo.phoneSecondaryHref}
                className="inline-flex items-center gap-2.5 transition-colors hover:text-blush"
              >
                <Phone className="h-4 w-4 text-blush" />
                <span>{brandInfo.phoneSecondary}</span>
              </a>
            </li>
            <li>
              <a
                href={brandInfo.emailHref}
                className="inline-flex items-center gap-2.5 transition-colors hover:text-blush"
              >
                <Mail className="h-4 w-4 text-blush" />
                <span>{brandInfo.email}</span>
              </a>
            </li>
            <li>
              <a
                href={brandInfo.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 transition-colors hover:text-blush"
              >
                <Instagram className="h-4 w-4 text-blush" />
                <span>{brandInfo.instagramHandle}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10 py-6 text-center text-xs tracking-[0.12em] text-cream/60">
        {aboutData.footer.copyright}
      </div>
    </footer>
  );
}
