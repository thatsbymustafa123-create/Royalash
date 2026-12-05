import { useState } from 'react';
import { X } from 'lucide-react';
import { PRIMARY_NAV_LINKS, BRAND_META } from '../config/navigation';
import { NewsletterSection } from './NewsletterSection';

type LegalDoc = 'privacy' | 'terms' | null;

export function Footer() {
  const [legalDoc, setLegalDoc] = useState<LegalDoc>(null);

  const handleScrollLink = (href: string) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#25282D] text-[#F0EDE7] pt-16 sm:pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <NewsletterSection />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#F0EDE7]/12">
          {/* Brand identity */}
          <div className="lg:col-span-5 space-y-4">
            <p className="font-serif text-2xl sm:text-3xl tracking-[0.2em] text-[#F0EDE7]">
              {BRAND_META.name}
            </p>
            <p className="font-serif italic text-lg text-[#D9CCB8]">
              {BRAND_META.tagline}
            </p>
            <p className="text-xs text-[#AAAEB2] max-w-xs leading-relaxed">
              Contemporary luxury perfumery. A portfolio e-commerce showcase crafted with
              restraint, atmosphere, and editorial precision.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#AAAEB2]">
              Navigation
            </p>
            <ul className="space-y-2.5 text-sm">
              {PRIMARY_NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleScrollLink(link.href);
                    }}
                    className="text-[#F0EDE7]/80 hover:text-[#D9CCB8] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-4 space-y-3">
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#AAAEB2]">
              House Contact
            </p>
            <ul className="space-y-2.5 text-sm text-[#F0EDE7]/80">
              <li>
                <a
                  href={`mailto:${BRAND_META.contactEmail}`}
                  className="hover:text-[#D9CCB8] transition-colors"
                >
                  {BRAND_META.contactEmail}
                </a>
              </li>
              <li className="text-[#AAAEB2]">{BRAND_META.contactHours}</li>
              <li>
                <a
                  href={BRAND_META.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#D9CCB8] transition-colors"
                >
                  Instagram · {BRAND_META.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#AAAEB2]">
          <p>{BRAND_META.copyright}</p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="/royalash-source.zip"
              download="royalash-source.zip"
              className="text-[#D9CCB8] hover:text-[#F0EDE7] transition-colors"
            >
              Download Source (.zip)
            </a>
            <button
              type="button"
              onClick={() => setLegalDoc('privacy')}
              className="hover:text-[#F0EDE7] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalDoc('terms')}
              className="hover:text-[#F0EDE7] transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Accessible Legal Notice Dialog */}
      {legalDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={legalDoc === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
          className="fixed inset-0 z-50 bg-[#25282D]/75 backdrop-blur-xs flex items-center justify-center p-5"
          onClick={() => setLegalDoc(null)}
        >
          <div
            className="bg-[#F7F5F0] text-[#252525] max-w-lg w-full p-7 sm:p-9 space-y-5 border border-[#25282D]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#25282D]/10 pb-4">
              <h3 className="font-serif text-2xl font-normal">
                {legalDoc === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                aria-label="Close legal dialog"
                className="p-1.5 text-[#252525]/70 hover:text-[#252525] cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            {legalDoc === 'privacy' ? (
              <p className="text-sm leading-relaxed text-[#6E747B]">
                ROYALASH is a frontend luxury e-commerce showcase. Shopping bag and
                wishlist selections are stored locally in your browser via localStorage
                and are never transmitted to an external server or third party.
              </p>
            ) : (
              <p className="text-sm leading-relaxed text-[#6E747B]">
                This website is an interactive frontend portfolio demonstration for
                ROYALASH. Displayed prices, bottle capacities, and fragrance descriptions
                are demonstration catalog content; no real transactions or shipments are
                processed.
              </p>
            )}
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                className="px-6 py-2.5 bg-[#27374D] text-[#F0EDE7] text-xs tracking-[0.16em] uppercase cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
