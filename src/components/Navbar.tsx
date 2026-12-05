import { Search, Heart, ShoppingBag, Menu } from 'lucide-react';
import { PRIMARY_NAV_LINKS, BRAND_META } from '../config/navigation';
import { useStore } from '../context/StoreContext';

interface NavbarProps {
  isPastHero: boolean;
  onOpenMobileMenu: () => void;
}

export function Navbar({ isPastHero, onOpenMobileMenu }: NavbarProps) {
  const { bagCount, wishlist, openBag, openWishlist, openSearch } = useStore();

  const handleNavClick = (href: string) => {
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        isPastHero
          ? 'bg-[#F7F5F0]/95 backdrop-blur-md text-[#252525] border-b border-[#25282D]/10'
          : 'bg-gradient-to-b from-[#25282D]/70 to-transparent text-[#F0EDE7]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6 sm:gap-8">
        {/* Zone 1: Single-line serif wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-serif text-xl sm:text-2xl tracking-[0.22em] font-medium whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#27374D]"
        >
          {BRAND_META.name}
        </a>

        {/* Zone 2: Concise single-line editorial links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {PRIMARY_NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className={`text-[13px] tracking-[0.12em] uppercase whitespace-nowrap shrink-0 py-1 border-b border-transparent transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#27374D] ${
                isPastHero
                  ? 'text-[#252525]/80 hover:text-[#252525] hover:border-[#27374D]'
                  : 'text-[#F0EDE7]/85 hover:text-[#F0EDE7] hover:border-[#D9CCB8]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Compact Search + Wishlist + Shopping Bag */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search fragrances"
            className={`p-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#27374D] ${
              isPastHero
                ? 'text-[#252525]/80 hover:text-[#252525]'
                : 'text-[#F0EDE7]/85 hover:text-[#F0EDE7]'
            }`}
          >
            <Search className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={openWishlist}
            aria-label={`Open wishlist (${wishlist.length} saved)`}
            className={`flex items-center gap-1.5 px-2 py-2 text-[13px] tracking-[0.08em] uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#27374D] ${
              isPastHero
                ? 'text-[#252525]/80 hover:text-[#252525]'
                : 'text-[#F0EDE7]/85 hover:text-[#F0EDE7]'
            }`}
          >
            <Heart className="w-[17px] h-[17px]" aria-hidden="true" />
            <span className="hidden md:inline">Wishlist</span>
            {wishlist.length > 0 && (
              <span className="tabular-nums text-[11px] opacity-80">
                ({wishlist.length})
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={openBag}
            aria-label={`Open shopping bag (${bagCount} items)`}
            className={`flex items-center gap-1.5 px-2.5 py-2 text-[13px] tracking-[0.08em] uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#27374D] ${
              isPastHero
                ? 'text-[#252525] hover:text-[#27374D]'
                : 'text-[#F0EDE7] hover:text-[#D9CCB8]'
            }`}
          >
            <ShoppingBag className="w-[17px] h-[17px]" aria-hidden="true" />
            <span className="hidden sm:inline">Bag</span>
            <span className="tabular-nums text-[12px]">({bagCount})</span>
          </button>

          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className={`lg:hidden p-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#27374D] ${
              isPastHero ? 'text-[#252525]' : 'text-[#F0EDE7]'
            }`}
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
