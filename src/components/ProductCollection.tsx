import { useState, useMemo } from 'react';
import { Heart, ArrowRight } from 'lucide-react';
import { PRODUCTS, FragranceFamily } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';

type FilterValue = 'All' | FragranceFamily;

const FILTER_OPTIONS: FilterValue[] = [
  'All',
  'Oriental',
  'Floral',
  'Gourmand',
  'Woody',
  'Fresh',
];

export function ProductCollection() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('All');
  const [selectedId, setSelectedId] = useState<string>(PRODUCTS[0].id);

  const { openProductDetails, addToBag, toggleWishlist, isInWishlist } = useStore();

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'All') return PRODUCTS;
    return PRODUCTS.filter((p) => p.family === activeFilter);
  }, [activeFilter]);

  const activeProduct = useMemo(() => {
    const found = filteredProducts.find((p) => p.id === selectedId);
    return found ?? filteredProducts[0] ?? PRODUCTS[0];
  }, [filteredProducts, selectedId]);

  const handleFilterChange = (val: FilterValue) => {
    setActiveFilter(val);
    const nextList = val === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.family === val);
    if (nextList.length > 0 && !nextList.some((p) => p.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  return (
    <section
      id="collections"
      className="relative bg-[#25282D] text-[#F0EDE7] py-20 sm:py-28 overflow-hidden"
    >
      {/* Subtle atmospheric overhead light rays inspired by reference luxury stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 65% 40% at 50% 0%, rgba(39, 55, 77, 0.72), transparent 70%), radial-gradient(ellipse 50% 30% at 50% 18%, rgba(217, 204, 184, 0.08), transparent 65%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
        {/* Section Header + Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#F0EDE7]/12">
          <div className="space-y-3 max-w-xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#D9CCB8]">
              03 · Complete Collection
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] font-normal text-[#F0EDE7]">
              The ROYALASH Wardrobe.
            </h2>
            <p className="text-sm text-[#AAAEB2] leading-relaxed">
              Five individual fragrance compositions, each presented in its signature studio
              edition. Select a flacon to inspect its olfactory structure.
            </p>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="group"
            aria-label="Filter fragrances by family"
            className="flex flex-wrap items-center gap-1.5 bg-[#1D2024] p-1 border border-[#F0EDE7]/10 self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleFilterChange(option)}
                  aria-pressed={isSelected}
                  className={`px-3.5 py-2 text-xs tracking-[0.12em] uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D9CCB8] ${
                    isSelected
                      ? 'bg-[#27374D] text-[#F0EDE7]'
                      : 'text-[#AAAEB2] hover:text-[#F0EDE7]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* DESKTOP: Reference-inspired horizontal gallery lineup + reflective stage */}
        <div className="hidden md:block mt-14">
          <div
            className={`grid gap-5 items-end ${
              filteredProducts.length >= 5
                ? 'md:grid-cols-3 lg:grid-cols-5'
                : filteredProducts.length === 1
                ? 'grid-cols-1 max-w-sm'
                : 'md:grid-cols-3'
            }`}
          >
            {filteredProducts.map((product) => {
              const isSelected = product.id === activeProduct.id;
              return (
                <div key={product.id} className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => setSelectedId(product.id)}
                    aria-pressed={isSelected}
                    className={`group relative text-left p-3 transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9CCB8] ${
                      isSelected
                        ? 'border border-[#D9CCB8]/70 bg-[#27374D]/25'
                        : 'border border-[#F0EDE7]/10 bg-[#1F2227]/60 hover:border-[#F0EDE7]/30'
                    }`}
                  >
                    {/* Subtle overhead spotlight gradient when active */}
                    {isSelected && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-3/4 h-10 bg-gradient-to-b from-[#D9CCB8]/20 to-transparent blur-md"
                      />
                    )}

                    <div className="flex items-center justify-between text-[11px] tracking-[0.14em] uppercase text-[#AAAEB2] mb-3">
                      <span>{product.family}</span>
                      <span className="tabular-nums text-[#D9CCB8]">${product.price}</span>
                    </div>

                    <div className="relative aspect-[16/10] overflow-hidden bg-[#1B1E22]">
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        width={1376}
                        height={768}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover object-center transition-all duration-500 ${
                          isSelected
                            ? 'scale-[1.02] opacity-100'
                            : 'opacity-80 group-hover:opacity-100'
                        }`}
                      />
                    </div>

                    <div className="pt-3.5 pb-1 flex items-baseline justify-between gap-2">
                      <h3 className="font-serif text-xl text-[#F0EDE7] font-normal truncate">
                        {product.name}
                      </h3>
                      <span className="text-[11px] text-[#AAAEB2] whitespace-nowrap shrink-0">
                        {product.sizes[0].label}
                      </span>
                    </div>
                  </button>

                  {/* Subtle dark reflective sheen beneath each bottle */}
                  <div
                    aria-hidden="true"
                    className="h-5 mx-2 bg-gradient-to-b from-[#D9CCB8]/10 to-transparent opacity-40 pointer-events-none"
                  />
                </div>
              );
            })}
          </div>

          {/* Active Fragrance Spotlight Strip (inspired by Video 1 bottle detail state) */}
          <div className="mt-10 border-t border-[#F0EDE7]/12 pt-10 grid grid-cols-12 gap-10 items-center">
            <div className="col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#1D2024] border border-[#F0EDE7]/10">
                <img
                  src={activeProduct.image}
                  alt={activeProduct.imageAlt}
                  width={1376}
                  height={768}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            <div className="col-span-7 space-y-6">
              <div className="flex items-start justify-between gap-6">
                <div className="space-y-2">
                  <p className="text-xs tracking-[0.2em] uppercase text-[#D9CCB8]">
                    {activeProduct.edition} · {activeProduct.concentration}
                  </p>
                  <h3 className="font-serif text-3xl lg:text-4xl font-normal text-[#F0EDE7]">
                    {activeProduct.name}
                  </h3>
                </div>
                <p className="font-serif text-2xl text-[#D9CCB8] tabular-nums shrink-0">
                  ${activeProduct.price}
                </p>
              </div>

              <p className="text-[15px] leading-relaxed text-[#F0EDE7]/80 max-w-2xl">
                {activeProduct.editorialNote}
              </p>

              {/* Unboxed olfactory notes row */}
              <div className="grid grid-cols-3 gap-6 py-4 border-y border-[#F0EDE7]/10 text-xs">
                <div>
                  <span className="block tracking-[0.16em] uppercase text-[#AAAEB2] mb-1">
                    Top Notes
                  </span>
                  <span className="text-[#F0EDE7]/90">
                    {activeProduct.topNotes.join(', ')}
                  </span>
                </div>
                <div>
                  <span className="block tracking-[0.16em] uppercase text-[#AAAEB2] mb-1">
                    Heart Notes
                  </span>
                  <span className="text-[#F0EDE7]/90">
                    {activeProduct.middleNotes.join(', ')}
                  </span>
                </div>
                <div>
                  <span className="block tracking-[0.16em] uppercase text-[#AAAEB2] mb-1">
                    Base Notes
                  </span>
                  <span className="text-[#F0EDE7]/90">
                    {activeProduct.baseNotes.join(', ')}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openProductDetails(activeProduct.id)}
                  className="inline-flex items-center gap-2.5 px-6 py-3 border border-[#D9CCB8]/50 text-[#F0EDE7] text-xs tracking-[0.16em] uppercase hover:bg-[#D9CCB8] hover:text-[#252525] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Inspect Composition</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    addToBag(activeProduct.id, activeProduct.sizes[0].label, 1, true)
                  }
                  className="px-6 py-3 bg-[#D9CCB8] text-[#252525] text-xs tracking-[0.16em] uppercase font-medium hover:bg-[#F0EDE7] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Add to Bag — ${activeProduct.price}
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(activeProduct.id)}
                  aria-label={
                    isInWishlist(activeProduct.id)
                      ? `Remove ${activeProduct.name} from wishlist`
                      : `Save ${activeProduct.name} to wishlist`
                  }
                  className="p-3 border border-[#F0EDE7]/15 text-[#F0EDE7] hover:border-[#D9CCB8] transition-colors cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      isInWishlist(activeProduct.id)
                        ? 'fill-[#D9CCB8] text-[#D9CCB8]'
                        : 'text-[#F0EDE7]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE: Clean two-column product grid with light editorial cards */}
        <div className="md:hidden mt-10 grid grid-cols-2 gap-4">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-[#F7F5F0] text-[#252525] p-2.5 flex flex-col"
            >
              <ProductCard product={product} variant="compact" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
