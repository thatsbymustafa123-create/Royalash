import { Heart } from 'lucide-react';
import { Product } from '../data/products';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
  variant?: 'light' | 'compact';
}

export function ProductCard({ product, variant = 'light' }: ProductCardProps) {
  const { openProductDetails, addToBag, toggleWishlist, isInWishlist } = useStore();
  const saved = isInWishlist(product.id);
  const isCompact = variant === 'compact';

  return (
    <article className="group flex flex-col h-full">
      {/* Studio photograph frame — consistent 16:10 preserving full bottle geometry */}
      <div className="relative overflow-hidden bg-[#EAE5DC] aspect-[16/10]">
        <button
          type="button"
          onClick={() => openProductDetails(product.id)}
          aria-label={`View details for ${product.name}`}
          className="block w-full h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#27374D]"
        >
          <img
            src={product.image}
            alt={product.imageAlt}
            width={1376}
            height={768}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        </button>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center bg-[#F7F5F0]/90 text-[#252525] hover:bg-[#F7F5F0] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#27374D]"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              saved ? 'fill-[#27374D] text-[#27374D]' : 'text-[#252525]/75'
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Product copy & metadata */}
      <div className={`flex flex-col flex-1 justify-between ${isCompact ? 'pt-3.5' : 'pt-5'}`}>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[11px] tracking-[0.14em] uppercase text-[#6E747B]">
            <span>{product.family}</span>
            <span aria-hidden="true">·</span>
            <span>{product.concentration}</span>
          </div>

          <div className="flex items-baseline justify-between gap-3">
            <h3
              className={`font-serif font-normal text-[#252525] ${
                isCompact ? 'text-xl' : 'text-2xl'
              }`}
            >
              <button
                type="button"
                onClick={() => openProductDetails(product.id)}
                className="text-left hover:text-[#27374D] transition-colors cursor-pointer"
              >
                {product.name}
              </button>
            </h3>
            <span className="text-[15px] font-medium text-[#252525] tabular-nums shrink-0">
              ${product.price}
            </span>
          </div>

          {!isCompact && (
            <p className="text-sm leading-relaxed text-[#6E747B] line-clamp-2">
              {product.shortDescription}
            </p>
          )}
        </div>

        {/* Clean rectangular editorial actions */}
        <div className={`grid grid-cols-2 gap-2.5 ${isCompact ? 'mt-4' : 'mt-6'}`}>
          <button
            type="button"
            onClick={() => openProductDetails(product.id)}
            className="py-2.5 px-3 border border-[#25282D]/20 text-[#252525] text-[11px] tracking-[0.14em] uppercase hover:border-[#27374D] hover:text-[#27374D] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#27374D] whitespace-nowrap"
          >
            View Details
          </button>
          <button
            type="button"
            onClick={() => addToBag(product.id, product.sizes[0].label, 1, true)}
            className="py-2.5 px-3 bg-[#27374D] text-[#F0EDE7] text-[11px] tracking-[0.14em] uppercase hover:bg-[#25282D] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#27374D] whitespace-nowrap"
          >
            Add to Bag
          </button>
        </div>
      </div>
    </article>
  );
}
