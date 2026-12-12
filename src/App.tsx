import { useEffect, useState } from 'react';
import {
  DEFAULT_STORE_INFO,
  type PerfumeItem,
  type PerfumeVariant,
  type StoreInfo,
} from './data/perfumes';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { StylistStudio } from './components/StylistStudio';
import { CatalogSection } from './components/CatalogSection';
import { BoutiqueInfoSection } from './components/BoutiqueInfoSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer, type CartItem } from './components/CartDrawer';

const STORE_STORAGE_KEY = 'arome_store_info_v1';
const CART_STORAGE_KEY = 'arome_cart_v1';

export default function App() {
  const [storeInfo, setStoreInfo] = useState<StoreInfo>(() => {
    try {
      const saved = localStorage.getItem(STORE_STORAGE_KEY);
      if (saved) return { ...DEFAULT_STORE_INFO, ...JSON.parse(saved) };
    } catch {
      // ignore storage errors
    }
    return DEFAULT_STORE_INFO;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [selectedPerfume, setSelectedPerfume] = useState<PerfumeItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [queuedQuestion, setQueuedQuestion] = useState<{ id: number; text: string } | null>(
    null
  );
  const [toastText, setToastText] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORE_STORAGE_KEY, JSON.stringify(storeInfo));
    } catch {
      // ignore storage errors
    }
  }, [storeInfo]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    if (!toastText) return;
    const t = setTimeout(() => setToastText(null), 2600);
    return () => clearTimeout(t);
  }, [toastText]);

  const handleAddToCart = (
    perfume: PerfumeItem,
    variant: PerfumeVariant,
    quantity = 1
  ) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.variant.id === variant.id);
      if (existing) {
        return prev.map((i) =>
          i.variant.id === variant.id ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { perfume, variant, quantity }];
    });
    setToastText(`${perfume.brand} ${perfume.name} (${variant.label}) savatga qo'shildi`);
  };

  const handleUpdateQuantity = (variantId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.variant.id === variantId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (variantId: string) => {
    setCart((prev) => prev.filter((item) => item.variant.id !== variantId));
  };

  const handleAskStylistAboutPerfume = (perfume: PerfumeItem) => {
    const el = document.getElementById('stilist');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setQueuedQuestion({
      id: Date.now(),
      text: `${perfume.brand} ${perfume.name} atiri haqida batafsil aytib bering: notalari qanday ochiladi, qaysi mavsum va vaziyatlarga ko'proq mos keladi hamda 10 ml raspivdan boshlashga arziydimi?`,
    });
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#181715]">
      <Header
        storeName={storeInfo.name}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        <HeroSection storeName={storeInfo.name} />

        <StylistStudio
          storeInfo={storeInfo}
          onSelectPerfume={(perfume) => setSelectedPerfume(perfume)}
          onQuickAddVariant={(perfume, variant) => handleAddToCart(perfume, variant, 1)}
          queuedQuestion={queuedQuestion}
        />

        <CatalogSection
          onSelectPerfume={(perfume) => setSelectedPerfume(perfume)}
          onQuickAddVariant={(perfume, variant) => handleAddToCart(perfume, variant, 1)}
        />

        <BoutiqueInfoSection
          storeInfo={storeInfo}
          onUpdateStoreInfo={(next) => setStoreInfo(next)}
        />
      </main>

      <footer className="bg-[#FAF9F6] py-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#57534E]">
          <div>
            <p className="font-serif text-lg font-semibold text-[#181715]">
              {storeInfo.name}
            </p>
            <p className="mt-1">{storeInfo.address}</p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#stilist" className="hover:text-[#181715] transition-colors">
              AI Stilist
            </a>
            <a href="#katalog" className="hover:text-[#181715] transition-colors">
              Katalog
            </a>
            <a href="#raspiv" className="hover:text-[#181715] transition-colors">
              Raspiv
            </a>
            <a href="#dokon" className="hover:text-[#181715] transition-colors">
              Do'kon
            </a>
          </div>
        </div>
      </footer>

      <ProductDetailModal
        perfume={selectedPerfume}
        onClose={() => setSelectedPerfume(null)}
        onAddToCart={handleAddToCart}
        onAskStylist={handleAskStylistAboutPerfume}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        storeInfo={storeInfo}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />

      {toastText && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 px-4 py-3 bg-[#181715] text-[#FAF9F6] text-xs font-medium rounded-md shadow-lg border border-[#2C2A26] flex items-center gap-3"
        >
          <span>{toastText}</span>
          <button
            type="button"
            onClick={() => {
              setToastText(null);
              setIsCartOpen(true);
            }}
            className="text-[#D4B483] hover:underline cursor-pointer whitespace-nowrap"
          >
            Savatni ochish
          </button>
        </div>
      )}
    </div>
  );
}
