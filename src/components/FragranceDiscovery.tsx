import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  FRAGRANCE_FAMILIES,
  FragranceFamily,
  PRODUCTS,
} from '../data/products';
import { useStore } from '../context/StoreContext';

export function FragranceDiscovery() {
  const [activeFamily, setActiveFamily] = useState<FragranceFamily>('Oriental');
  const { openProductDetails } = useStore();

  const currentProfile =
    FRAGRANCE_FAMILIES.find((f) => f.family === activeFamily) ??
    FRAGRANCE_FAMILIES[0];

  const matchingProducts = PRODUCTS.filter((p) => p.family === activeFamily);

  return (
    <section
      id="discover"
      className="bg-[#F7F5F0] text-[#252525] py-20 sm:py-24 border-b border-[#25282D]/10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left selector index */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs tracking-[0.22em] uppercase text-[#6E747B]">
                05 · Olfactory Discovery
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl leading-[1.12] font-normal text-[#252525]">
                Explore by personality.
              </h2>
              <p className="text-sm text-[#6E747B] leading-relaxed max-w-md">
                Select a fragrance family to understand its character and discover the
                corresponding ROYALASH composition.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Fragrance families"
              className="divide-y divide-[#25282D]/10 border-y border-[#25282D]/10"
            >
              {FRAGRANCE_FAMILIES.map((item) => {
                const isSelected = item.family === activeFamily;
                return (
                  <button
                    key={item.family}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFamily(item.family)}
                    className={`w-full py-3.5 px-2 flex items-center justify-between text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#27374D] ${
                      isSelected
                        ? 'text-[#27374D] bg-[#D9CCB8]/20'
                        : 'text-[#252525]/75 hover:text-[#252525]'
                    }`}
                  >
                    <span className="font-serif text-xl sm:text-2xl font-normal">
                      {item.family}
                    </span>
                    <span className="text-xs tracking-[0.12em] uppercase text-[#6E747B]">
                      {item.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right compact discovery panel */}
          <div
            role="tabpanel"
            aria-label={`${currentProfile.family} fragrance family details`}
            className="lg:col-span-7 bg-[#F0EDE7] border border-[#25282D]/10 p-7 sm:p-10 space-y-7"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#25282D]/10 pb-5">
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#6E747B] mb-1">
                  Fragrance Personality
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl font-normal text-[#252525]">
                  {currentProfile.family}
                </h3>
              </div>
              <span className="text-xs text-[#6E747B]">{currentProfile.mood}</span>
            </div>

            <p className="text-[15px] leading-[1.75] text-[#252525]/85">
              {currentProfile.description}
            </p>

            <div className="space-y-2">
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#6E747B]">
                Defining Accords
              </p>
              <p className="text-sm text-[#252525]">
                {currentProfile.keyAccords.join(' · ')}
              </p>
            </div>

            <div className="pt-4 border-t border-[#25282D]/10">
              {matchingProducts.length > 0 ? (
                <div className="space-y-3">
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#6E747B]">
                    In This Family
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {matchingProducts.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => openProductDetails(product.id)}
                        className="group flex items-center gap-4 p-3 bg-[#F7F5F0] border border-[#25282D]/10 hover:border-[#27374D] transition-colors text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#27374D]"
                      >
                        <div className="w-20 aspect-[16/10] overflow-hidden bg-[#EAE5DC] shrink-0">
                          <img
                            src={product.image}
                            alt={product.imageAlt}
                            width={1376}
                            height={768}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-serif text-lg text-[#252525] truncate">
                            {product.name}
                          </p>
                          <p className="text-xs text-[#6E747B] tabular-nums">
                            ${product.price} · {product.sizes[0].label}
                          </p>
                        </div>
                        <ArrowRight
                          className="w-4 h-4 text-[#6E747B] group-hover:text-[#27374D] shrink-0"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-sm text-[#6E747B]">
                    Our Floral study appears as an inner chord within Noir Sovereign and
                    Ambre Lumière.
                  </p>
                  <a
                    href="#collections"
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .getElementById('collections')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#27374D] border-b border-[#27374D]/40 pb-0.5 whitespace-nowrap shrink-0"
                  >
                    <span>View All Editions</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
