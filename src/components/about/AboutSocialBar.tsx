import { Instagram, Mail, Phone } from 'lucide-react';
import { aboutData, contactDetails } from '../../data/aboutData';

export function AboutSocialBar() {
  return (
    <div className="border-t border-cream/15 bg-nav py-6 text-cream">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 lg:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blush">
          {aboutData.socialBar.label}
        </p>
        <div className="flex flex-wrap items-center gap-6 text-sm text-cream">
          <a
            href={contactDetails.instagram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-blush"
          >
            <Instagram className="h-4 w-4 text-blush" />
            <span>{contactDetails.instagramHandle}</span>
          </a>
          <a
            href={contactDetails.phonePrimaryHref}
            className="inline-flex items-center gap-2 transition-colors hover:text-blush"
          >
            <Phone className="h-4 w-4 text-blush" />
            <span>{contactDetails.phonePrimary}</span>
          </a>
          <a
            href={contactDetails.emailHref}
            className="inline-flex items-center gap-2 transition-colors hover:text-blush"
          >
            <Mail className="h-4 w-4 text-blush" />
            <span>{contactDetails.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
