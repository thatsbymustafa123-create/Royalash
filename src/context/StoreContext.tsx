import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { PRODUCTS, Product } from '../data/products';

export interface BagItem {
  productId: string;
  sizeLabel: string;
  unitPrice: number;
  quantity: number;
}

interface StoreContextValue {
  bag: BagItem[];
  wishlist: string[];
  bagCount: number;
  bagSubtotal: number;
  isBagOpen: boolean;
  isWishlistOpen: boolean;
  isSearchOpen: boolean;
  selectedProduct: Product | null;
  toastMessage: string | null;
  openBag: () => void;
  closeBag: () => void;
  openWishlist: () => void;
  closeWishlist: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openProductDetails: (productId: string) => void;
  closeProductDetails: () => void;
  addToBag: (productId: string, sizeLabel?: string, quantity?: number, openDrawer?: boolean) => void;
  removeFromBag: (productId: string, sizeLabel: string) => void;
  updateBagQuantity: (productId: string, sizeLabel: string, quantity: number) => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  moveWishlistToBag: (productId: string) => void;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const BAG_STORAGE_KEY = 'royalash_bag_v1';
const WISHLIST_STORAGE_KEY = 'royalash_wishlist_v1';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [bag, setBag] = useState<BagItem[]>(() => readStorage<BagItem[]>(BAG_STORAGE_KEY, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>(WISHLIST_STORAGE_KEY, [])
  );
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(() => {
    const hash = window.location.hash;
    if (hash.startsWith('#product/')) {
      const id = hash.replace('#product/', '');
      return PRODUCTS.some((p) => p.id === id) ? id : null;
    }
    return null;
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignore storage quota errors
    }
  }, [bag]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#product/')) {
        const id = hash.replace('#product/', '');
        if (PRODUCTS.some((p) => p.id === id)) {
          setSelectedProductId(id);
          return;
        }
      }
      if (!hash.startsWith('#product/')) {
        setSelectedProductId(null);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const openBag = useCallback(() => {
    setIsWishlistOpen(false);
    setIsSearchOpen(false);
    setIsBagOpen(true);
  }, []);

  const closeBag = useCallback(() => setIsBagOpen(false), []);

  const openWishlist = useCallback(() => {
    setIsBagOpen(false);
    setIsSearchOpen(false);
    setIsWishlistOpen(true);
  }, []);

  const closeWishlist = useCallback(() => setIsWishlistOpen(false), []);

  const openSearch = useCallback(() => {
    setIsBagOpen(false);
    setIsWishlistOpen(false);
    setIsSearchOpen(true);
  }, []);

  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  const openProductDetails = useCallback((productId: string) => {
    setIsSearchOpen(false);
    setIsWishlistOpen(false);
    setIsBagOpen(false);
    setSelectedProductId(productId);
    try {
      window.history.pushState(null, '', `#product/${productId}`);
    } catch {
      window.location.hash = `product/${productId}`;
    }
  }, []);

  const closeProductDetails = useCallback(() => {
    setSelectedProductId(null);
    if (window.location.hash.startsWith('#product/')) {
      try {
        window.history.pushState(null, '', '#collections');
      } catch {
        window.location.hash = '';
      }
    }
  }, []);

  const addToBag = useCallback(
    (productId: string, sizeLabel?: string, quantity = 1, openDrawer = true) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) return;
      const chosenSize =
        product.sizes.find((s) => s.label === sizeLabel) || product.sizes[0];

      setBag((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.productId === productId && item.sizeLabel === chosenSize.label
        );
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return updated;
        }
        return [
          ...prev,
          {
            productId,
            sizeLabel: chosenSize.label,
            unitPrice: chosenSize.price,
            quantity,
          },
        ];
      });

      showToast(`${product.name} (${chosenSize.label}) added to bag`);
      if (openDrawer) {
        setIsWishlistOpen(false);
        setIsSearchOpen(false);
        setIsBagOpen(true);
      }
    },
    [showToast]
  );

  const removeFromBag = useCallback((productId: string, sizeLabel: string) => {
    setBag((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.sizeLabel === sizeLabel)
      )
    );
  }, []);

  const updateBagQuantity = useCallback(
    (productId: string, sizeLabel: string, quantity: number) => {
      if (quantity <= 0) {
        removeFromBag(productId, sizeLabel);
        return;
      }
      setBag((prev) =>
        prev.map((item) =>
          item.productId === productId && item.sizeLabel === sizeLabel
            ? { ...item, quantity }
            : item
        )
      );
    },
    [removeFromBag]
  );

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          if (product) showToast(`${product.name} removed from wishlist`);
          return prev.filter((id) => id !== productId);
        }
        if (product) showToast(`${product.name} saved to wishlist`);
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const moveWishlistToBag = useCallback(
    (productId: string) => {
      addToBag(productId, undefined, 1, false);
      setWishlist((prev) => prev.filter((id) => id !== productId));
    },
    [addToBag]
  );

  const bagCount = bag.reduce((sum, item) => sum + item.quantity, 0);
  const bagSubtotal = bag.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const selectedProduct = PRODUCTS.find((p) => p.id === selectedProductId) ?? null;

  return (
    <StoreContext.Provider
      value={{
        bag,
        wishlist,
        bagCount,
        bagSubtotal,
        isBagOpen,
        isWishlistOpen,
        isSearchOpen,
        selectedProduct,
        toastMessage,
        openBag,
        closeBag,
        openWishlist,
        closeWishlist,
        openSearch,
        closeSearch,
        openProductDetails,
        closeProductDetails,
        addToBag,
        removeFromBag,
        updateBagQuantity,
        toggleWishlist,
        isInWishlist,
        moveWishlistToBag,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
