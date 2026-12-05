import { useEffect, useRef } from 'react';
import { X, ShoppingBag, Trash2 } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';

export function WishlistDrawer() {
  const {
    wishlist,
    isWishlistOpen,
    closeWishlist,
    toggleWishlist,
    moveWishlistToBag,
    openProductDetails,
  } = useStore();

  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isWishlistOpen) return;
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeWishlist();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isWishlistOpen, closeWishlist]);

  if (!isWishlistOpen) return null;

  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Wishlist"
      className="fixed inset-0 z-50 flex justify-end bg-[#25282D]/60 backdrop-blur-xs"
      onClick={closeWishlist}
    >
      <div
        className="w-full max-w-md bg-[#F7F5F0] text-[#252525] h-full flex flex-col justify-between shadow-2xl border-l border-[#25282D]/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#25282D]/10 flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl font-normal text-[#252525]">
              Saved Fragrances
            </h2>
            <p className="text-xs text-[#6E747B] tabular-nums">
              {savedProducts.length} {savedProducts.length === 1 ? 'edition' : 'editions'}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeWishlist}
            aria-label="Close wishlist"
            className="p-2 text-[#252525]/75 hover:text-[#252525] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#27374D]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {savedProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
              <p className="font-serif text-2xl text-[#252525]">
                No saved compositions yet.
              </p>
              <p className="text-sm text-[#6E747B] max-w-xs">
                Use the heart icon on any fragrance to curate your personal wishlist.
              </p>
              <button
                type="button"
                onClick={closeWishlist}
                className="px-6 py-3 bg-[#27374D] text-[#F0EDE7] text-xs tracking-[0.16em] uppercase cursor-pointer"
              >
                Browse Collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#25282D]/10">
              {savedProducts.map((product) => (
                <li key={product.id} className="py-5 first:pt-0 flex gap-4">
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

                  <div className="flex-1 min-w-0 space-y-2.5">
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
                          {product.family} · ${product.price}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        aria-label={`Remove ${product.name} from wishlist`}
                        className="p-1 text-[#6E747B] hover:text-[#252525] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => moveWishlistToBag(product.id)}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#27374D] text-[#F0EDE7] text-[11px] tracking-[0.14em] uppercase hover:bg-[#25282D] transition-colors cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Move to Bag</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
