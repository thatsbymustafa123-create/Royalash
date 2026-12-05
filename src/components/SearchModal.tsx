import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';

export function SearchModal() {
  const { isSearchOpen, closeSearch, openProductDetails } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isSearchOpen) return;
    setQuery('');
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearch();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isSearchOpen, closeSearch]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter((p) => {
      const haystack = [
        p.name,
        p.edition,
        p.family,
        p.concentration,
        p.shortDescription,
        ...p.topNotes,
        ...p.middleNotes,
        ...p.baseNotes,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search ROYALASH fragrances"
      className="fixed inset-0 z-50 bg-[#25282D]/70 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-5"
      onClick={closeSearch}
    >
      <div
        className="w-full max-w-2xl bg-[#F7F5F0] text-[#252525] border border-[#25282D]/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#25282D]/12">
          <Search className="w-4 h-4 text-[#6E747B] shrink-0" aria-hidden="true" />
          <label htmlFor="royalash-search-input" className="sr-only">
            Search fragrances by name, family, or note
          </label>
          <input
            ref={inputRef}
            id="royalash-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by fragrance name, family, or note (e.g. Saffron, Cedar, Noir)..."
            className="flex-1 bg-transparent text-sm text-[#252525] placeholder:text-[#6E747B] focus:outline-none"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="p-1.5 text-[#6E747B] hover:text-[#252525] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-5">
          {results.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#6E747B]">
              No fragrances matched &ldquo;{query}&rdquo;. Try searching for Noir, Ambre,
              Woody, or Bergamot.
            </p>
          ) : (
            <ul className="divide-y divide-[#25282D]/10">
              {results.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => openProductDetails(product.id)}
                    className="w-full py-3.5 px-2 flex items-center gap-4 hover:bg-[#F0EDE7] transition-colors text-left cursor-pointer"
                  >
                    <div className="w-20 aspect-[16/10] bg-[#EAE5DC] overflow-hidden shrink-0">
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        width={1376}
                        height={768}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-serif text-xl text-[#252525]">
                          {product.name}
                        </span>
                        <span className="text-sm tabular-nums text-[#252525]">
                          ${product.price}
                        </span>
                      </div>
                      <p className="text-xs text-[#6E747B] truncate">
                        {product.family} · {product.topNotes.join(', ')}
                      </p>
                    </div>
                    <ArrowRight
                      className="w-4 h-4 text-[#6E747B] shrink-0"
                      aria-hidden="true"
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
