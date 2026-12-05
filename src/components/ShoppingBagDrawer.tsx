import { useEffect, useRef } from 'react';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';

export function ShoppingBagDrawer() {
  const {
    bag,
    bagCount,
    bagSubtotal,
    isBagOpen,
    closeBag,
    updateBagQuantity,
    removeFromBag,
    openProductDetails,
  } = useStore();

  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isBagOpen) return;
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBag();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isBagOpen, closeBag]);

  if (!isBagOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      className="fixed inset-0 z-50 flex justify-end bg-[#25282D]/60 backdrop-blur-xs"
      onClick={closeBag}
    >
      <div
        className="w-full max-w-md bg-[#F7F5F0] text-[#252525] h-full flex flex-col justify-between shadow-2xl border-l border-[#25282D]/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#25282D]/10 flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl font-normal text-[#252525]">
              Shopping Bag
            </h2>
            <p className="text-xs text-[#6E747B] tabular-nums">
              {bagCount} {bagCount === 1 ? 'selection' : 'selections'}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeBag}
            aria-label="Close shopping bag"
            className="p-2 text-[#252525]/75 hover:text-[#252525] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#27374D]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {bag.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
              <p className="font-serif text-2xl text-[#252525]">Your bag is empty.</p>
              <p className="text-sm text-[#6E747B] max-w-xs">
                Explore the ROYALASH wardrobe to select your signature fragrance edition.
              </p>
              <button
                type="button"
                onClick={closeBag}
                className="px-6 py-3 bg-[#27374D] text-[#F0EDE7] text-xs tracking-[0.16em] uppercase cursor-pointer"
              >
                Explore Fragrances
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#25282D]/10">
              {bag.map((item) => {
                const product = PRODUCTS.find((p) => p.id === item.productId);
                if (!product) return null;

                return (
                  <li
                    key={`${item.productId}-${item.sizeLabel}`}
                    className="py-5 first:pt-0 flex gap-4"
                  >
                    <button
                      type="button"
                      onClick={() => openProductDetails(product.id)}
                      className="w-24 aspect-[16/10] bg-[#EAE5DC] overflow-hidden shrink-0 self-start cursor-pointer"
                    >
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        width={1376}
                        height={768}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>

                    <div className="flex-1 min-w-0 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <button
                            type="button"
                            onClick={() => openProductDetails(product.id)}
                            className="font-serif text-lg text-[#252525] hover:text-[#27374D] text-left cursor-pointer"
                          >
                            {product.name}
                          </button>
                          <p className="text-xs text-[#6E747B] tabular-nums">
                            {item.sizeLabel} · ${item.unitPrice}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromBag(item.productId, item.sizeLabel)}
                          aria-label={`Remove ${product.name} (${item.sizeLabel})`}
                          className="p-1 text-[#6E747B] hover:text-[#252525] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <div className="inline-flex items-center border border-[#25282D]/20 bg-[#F0EDE7]">
                          <button
                            type="button"
                            onClick={() =>
                              updateBagQuantity(
                                item.productId,
                                item.sizeLabel,
                                item.quantity - 1
                              )
                            }
                            aria-label={`Decrease quantity of ${product.name}`}
                            className="p-1.5 text-[#252525] hover:bg-[#D9CCB8]/40 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-8 text-center text-xs tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateBagQuantity(
                                item.productId,
                                item.sizeLabel,
                                item.quantity + 1
                              )
                            }
                            aria-label={`Increase quantity of ${product.name}`}
                            className="p-1.5 text-[#252525] hover:bg-[#D9CCB8]/40 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="text-sm font-medium tabular-nums text-[#252525]">
                          ${item.unitPrice * item.quantity}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer summary */}
        {bag.length > 0 && (
          <div className="px-6 py-5 border-t border-[#25282D]/10 bg-[#F0EDE7] space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="text-xs tracking-[0.16em] uppercase text-[#6E747B]">
                Estimated Subtotal
              </span>
              <span className="font-serif text-2xl tabular-nums text-[#252525]">
                ${bagSubtotal}
              </span>
            </div>

            <p className="text-[11px] leading-relaxed text-[#6E747B]">
              Frontend portfolio demonstration: your bag is saved locally in your browser.
              No live checkout or payment is processed.
            </p>

            <button
              type="button"
              onClick={closeBag}
              className="w-full py-3.5 bg-[#27374D] text-[#F0EDE7] text-xs tracking-[0.18em] uppercase font-medium hover:bg-[#25282D] transition-colors cursor-pointer"
            >
              Continue Exploring
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
