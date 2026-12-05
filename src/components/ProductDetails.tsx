import { useEffect, useRef, useState } from 'react';
import { X, Heart, Minus, Plus, ArrowLeft } from 'lucide-react';
import { PRODUCTS, Product } from '../data/products';
import { useStore } from '../context/StoreContext';

export function ProductDetails() {
  const {
    selectedProduct,
    closeProductDetails,
    openProductDetails,
    addToBag,
    toggleWishlist,
    isInWishlist,
  } = useStore();

  const [selectedSizeLabel, setSelectedSizeLabel] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!selectedProduct) return;
    setSelectedSizeLabel(selectedProduct.sizes[0]?.label ?? '50 ml');
    setQuantity(1);
    scrollRef.current?.scrollTo({ top: 0 });
    closeBtnRef.current?.focus();

    const previousTitle = document.title;
    document.title = `${selectedProduct.name} — ROYALASH`;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeProductDetails();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.title = previousTitle;
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedProduct, closeProductDetails]);

  if (!selectedProduct) return null;

  const currentSize =
    selectedProduct.sizes.find((s) => s.label === selectedSizeLabel) ??
    selectedProduct.sizes[0];
  const saved = isInWishlist(selectedProduct.id);
  const relatedProducts: Product[] = PRODUCTS.filter(
    (p) => p.id !== selectedProduct.id
  ).slice(0, 3);

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: selectedProduct.name,
    description: selectedProduct.shortDescription,
    brand: {
      '@type': 'Brand',
      name: 'ROYALASH',
    },
    category: selectedProduct.family,
  };

  return (
    <div
      ref={scrollRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${selectedProduct.name} details`}
      className="fixed inset-0 z-50 bg-[#F7F5F0] text-[#252525] overflow-y-auto"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      {/* Top return bar */}
      <div className="sticky top-0 z-20 bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#25282D]/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between">
          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeProductDetails}
            className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#252525] hover:text-[#27374D] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#27374D]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Collection</span>
          </button>

          <span className="font-serif text-lg tracking-[0.2em] text-[#252525]">
            ROYALASH
          </span>

          <button
            type="button"
            onClick={closeProductDetails}
            aria-label="Close product details"
            className="p-2 text-[#252525]/75 hover:text-[#252525] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#27374D]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Product Layout */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left: Large Studio Photography */}
          <div className="lg:col-span-7 space-y-6">
            <div className="relative bg-[#EAE5DC] aspect-[16/10] overflow-hidden">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.imageAlt}
                width={1376}
                height={768}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Olfactory Pyramid */}
            <div className="bg-[#F0EDE7] border border-[#25282D]/10 p-6 sm:p-8 space-y-5">
              <p className="text-xs tracking-[0.2em] uppercase text-[#6E747B]">
                Olfactory Architecture
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <h3 className="text-[11px] tracking-[0.16em] uppercase text-[#6E747B] mb-2">
                    Top Notes
                  </h3>
                  <ul className="space-y-1 text-sm text-[#252525]">
                    {selectedProduct.topNotes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-[11px] tracking-[0.16em] uppercase text-[#6E747B] mb-2">
                    Heart Notes
                  </h3>
                  <ul className="space-y-1 text-sm text-[#252525]">
                    {selectedProduct.middleNotes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-[11px] tracking-[0.16em] uppercase text-[#6E747B] mb-2">
                    Base Notes
                  </h3>
                  <ul className="space-y-1 text-sm text-[#252525]">
                    {selectedProduct.baseNotes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-7 bg-[#F0EDE7] border border-[#25282D]/10 p-7 sm:p-9">
            <div className="space-y-2 border-b border-[#25282D]/10 pb-6">
              <div className="flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#6E747B]">
                <span>{selectedProduct.family}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProduct.concentration}</span>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#252525]">
                  {selectedProduct.name}
                </h1>
                <span className="font-serif text-2xl sm:text-3xl text-[#252525] tabular-nums shrink-0">
                  ${currentSize.price}
                </span>
              </div>
              <p className="text-xs text-[#6E747B]">{selectedProduct.edition}</p>
            </div>

            <p className="text-[15px] leading-[1.75] text-[#252525]/85">
              {selectedProduct.editorialNote}
            </p>

            {/* Size selector */}
            <div className="space-y-2.5">
              <span className="block text-[11px] tracking-[0.18em] uppercase text-[#6E747B]">
                Bottle Volume
              </span>
              <div className="grid grid-cols-2 gap-3">
                {selectedProduct.sizes.map((size) => {
                  const active = size.label === currentSize.label;
                  return (
                    <button
                      key={size.label}
                      type="button"
                      onClick={() => setSelectedSizeLabel(size.label)}
                      aria-pressed={active}
                      className={`py-3 px-4 border text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#27374D] ${
                        active
                          ? 'border-[#27374D] bg-[#27374D] text-[#F0EDE7]'
                          : 'border-[#25282D]/20 bg-[#F7F5F0] text-[#252525] hover:border-[#27374D]'
                      }`}
                    >
                      <span className="block text-xs tracking-[0.14em] uppercase tabular-nums">
                        {size.label}
                      </span>
                      <span
                        className={`block text-xs tabular-nums mt-0.5 ${
                          active ? 'text-[#D9CCB8]' : 'text-[#6E747B]'
                        }`}
                      >
                        ${size.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity selector */}
            <div className="space-y-2.5">
              <span className="block text-[11px] tracking-[0.18em] uppercase text-[#6E747B]">
                Quantity
              </span>
              <div className="inline-flex items-center border border-[#25282D]/20 bg-[#F7F5F0]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-3 text-[#252525] hover:bg-[#EAE5DC] transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="w-12 text-center text-sm tabular-nums text-[#252525]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="p-3 text-[#252525] hover:bg-[#EAE5DC] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Primary Add to Bag & Wishlist */}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() =>
                  addToBag(selectedProduct.id, currentSize.label, quantity, true)
                }
                className="flex-1 py-3.5 px-6 bg-[#27374D] text-[#F0EDE7] text-xs tracking-[0.18em] uppercase font-medium hover:bg-[#25282D] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#27374D] tabular-nums"
              >
                Add to Bag — ${currentSize.price * quantity}
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(selectedProduct.id)}
                aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                aria-pressed={saved}
                className="px-4 border border-[#25282D]/20 bg-[#F7F5F0] text-[#252525] hover:border-[#27374D] transition-colors cursor-pointer flex items-center justify-center"
              >
                <Heart
                  className={`w-4 h-4 ${
                    saved ? 'fill-[#27374D] text-[#27374D]' : 'text-[#252525]'
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <p className="text-[11px] text-[#6E747B] leading-relaxed border-t border-[#25282D]/10 pt-4">
              Frontend demonstration catalog: selections persist in your browser bag and
              wishlist. No live payment is processed.
            </p>
          </div>
        </div>

        {/* Related Fragrances */}
        <div className="mt-20 pt-12 border-t border-[#25282D]/12">
          <div className="flex items-baseline justify-between mb-8">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#252525]">
              Further Editions from the House
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {relatedProducts.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => openProductDetails(rel.id)}
                className="group text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#27374D]"
              >
                <div className="aspect-[16/10] bg-[#EAE5DC] overflow-hidden mb-3.5">
                  <img
                    src={rel.image}
                    alt={rel.imageAlt}
                    width={1376}
                    height={768}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-serif text-xl text-[#252525] group-hover:text-[#27374D] transition-colors">
                    {rel.name}
                  </span>
                  <span className="text-sm tabular-nums text-[#6E747B]">
                    ${rel.price}
                  </span>
                </div>
                <span className="text-xs text-[#6E747B]">{rel.family}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
