import { useEffect, useRef } from 'react';
import { X, Search, Heart, ShoppingBag } from 'lucide-react';
import { PRIMARY_NAV_LINKS, BRAND_META } from '../config/navigation';
import { useStore } from '../context/StoreContext';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNavigation({ isOpen, onClose }: MobileNavigationProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const { bagCount, wishlist, openBag, openWishlist, openSearch } = useStore();

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLinkClick = (href: string) => {
    onClose();
    const id = href.replace('#', '');
    window.setTimeout(() => {
      const target = document.getElementById(id);
      target?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-50 bg-[#25282D] text-[#F0EDE7] flex flex-col justify-between p-6 sm:p-10"
    >
      <div className="flex items-center justify-between border-b border-[#F0EDE7]/15 pb-5">
        <span className="font-serif text-xl tracking-[0.22em] text-[#F0EDE7]">
          {BRAND_META.name}
        </span>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="p-2.5 text-[#F0EDE7] hover:text-[#D9CCB8] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9CCB8]"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Mobile primary navigation" className="my-auto py-8">
        <ul className="space-y-6">
          {PRIMARY_NAV_LINKS.map((link, idx) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="flex items-baseline gap-4 group py-1"
              >
                <span className="text-xs tabular-nums text-[#D9CCB8]/70">
                  0{idx + 1}.
                </span>
                <span className="font-serif text-3xl text-[#F0EDE7] group-hover:text-[#D9CCB8] transition-colors">
                  {link.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-[#F0EDE7]/15 pt-6 space-y-5">
        <div className="grid grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              openSearch();
            }}
            className="flex items-center justify-center gap-2 py-3 border border-[#F0EDE7]/20 text-xs tracking-[0.12em] uppercase text-[#F0EDE7] hover:border-[#D9CCB8] transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span>Search</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              openWishlist();
            }}
            className="flex items-center justify-center gap-2 py-3 border border-[#F0EDE7]/20 text-xs tracking-[0.12em] uppercase text-[#F0EDE7] hover:border-[#D9CCB8] transition-colors cursor-pointer"
          >
            <Heart className="w-4 h-4" aria-hidden="true" />
            <span className="tabular-nums">Saved ({wishlist.length})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              openBag();
            }}
            className="flex items-center justify-center gap-2 py-3 bg-[#D9CCB8] text-[#252525] text-xs tracking-[0.12em] uppercase font-medium hover:bg-[#F0EDE7] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span className="tabular-nums">Bag ({bagCount})</span>
          </button>
        </div>

        <p className="text-xs tracking-[0.16em] uppercase text-[#AAAEB2] text-center">
          {BRAND_META.tagline}
        </p>
      </div>
    </div>
  );
}
