import { useEffect, useState } from 'react';
import { X, Minus, Plus, MessageSquare } from 'lucide-react';
import {
  type PerfumeItem,
  type PerfumeVariant,
  formatUzs,
} from '../data/perfumes';

interface ProductDetailModalProps {
  perfume: PerfumeItem | null;
  onClose: () => void;
  onAddToCart: (perfume: PerfumeItem, variant: PerfumeVariant, quantity: number) => void;
  onAskStylist: (perfume: PerfumeItem) => void;
}

export function ProductDetailModal({
  perfume,
  onClose,
  onAddToCart,
  onAskStylist,
}: ProductDetailModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (perfume) {
      setSelectedVariantId(perfume.variants[0]?.id || '');
      setQuantity(1);
    }
  }, [perfume]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (perfume) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [perfume, onClose]);

  if (!perfume) return null;

  const activeVariant =
    perfume.variants.find((v) => v.id === selectedVariantId) || perfume.variants[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#FAF9F6] border border-[#E6E1D8] rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
        <div className="sticky top-0 z-10 bg-[#FAF9F6]/95 backdrop-blur-sm px-6 py-4 border-b border-[#E6E1D8] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#8E6C3E]">
            <span>{perfume.brand}</span>
            <span aria-hidden="true">·</span>
            <span>{perfume.collectionType}</span>
            <span aria-hidden="true">·</span>
            <span>{perfume.gender}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Oynani yopish"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#57534E] hover:text-[#181715] hover:bg-[#EFECE5] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Left: Imagery + 3-Part Scent Storytelling */}
          <div className="md:col-span-6 space-y-6">
            <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#EFECE5] border border-[#E6E1D8]">
              <img
                src={perfume.image}
                alt={`${perfume.brand} ${perfume.name}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8E6C3E] mb-1.5">
                  1. Asosiy notalari
                </h4>
                <dl className="space-y-1.5 text-sm">
                  <div className="flex gap-2">
                    <dt className="text-[#78716C] shrink-0">Yuqori:</dt>
                    <dd className="text-[#181715]">{perfume.notes.top.join(', ')}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-[#78716C] shrink-0">Yurak:</dt>
                    <dd className="text-[#181715]">{perfume.notes.heart.join(', ')}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-[#78716C] shrink-0">Baza:</dt>
                    <dd className="text-[#181715]">{perfume.notes.base.join(', ')}</dd>
                  </div>
                </dl>
              </div>

              <div className="pt-3 border-t border-[#E6E1D8]">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8E6C3E] mb-1">
                  2. Qanday taassurot uyg'otadi
                </h4>
                <p className="text-sm text-[#181715] leading-relaxed">
                  {perfume.impression}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E6E1D8]">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8E6C3E] mb-1">
                  3. Turg'unligi va shleyfi
                </h4>
                <p className="text-sm text-[#181715]">{perfume.longevity}</p>
                <p className="text-xs text-[#57534E] mt-1">{perfume.sillage}</p>
              </div>
            </div>
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="md:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs text-[#57534E] mb-1">
                {perfume.concentration} · {perfume.family}
              </p>
              <h3 id="pdp-title" className="font-serif text-3xl font-semibold text-[#181715]">
                {perfume.brand} {perfume.name}
              </h3>

              <div className="mt-4 p-4 bg-[#FFFFFF] border border-[#E6E1D8] rounded-md">
                <p className="text-xs text-[#78716C] mb-1">Tanlangan hajm narxi</p>
                <p className="text-2xl font-semibold text-[#181715] tabular-nums">
                  {formatUzs(activeVariant.priceUzs * quantity)}
                </p>
                <p className="text-xs text-[#57534E] mt-1">
                  100% original flakondan · Mavjud
                </p>
              </div>

              {/* Variant Selector */}
              <div className="mt-6">
                <span className="block text-xs font-medium text-[#57534E] mb-2.5">
                  Hajm va formatni tanlang
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  {perfume.variants.map((variant) => {
                    const isSelected = variant.id === activeVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`p-3 text-left rounded-md border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#181715] text-[#FAF9F6] border-[#181715]'
                            : 'bg-[#FFFFFF] text-[#181715] border-[#D6CFC4] hover:border-[#8E6C3E]'
                        }`}
                      >
                        <p className="text-xs font-semibold">{variant.label}</p>
                        <p
                          className={`text-xs mt-1 tabular-nums ${
                            isSelected ? 'text-[#D4B483]' : 'text-[#57534E]'
                          }`}
                        >
                          {formatUzs(variant.priceUzs)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Gift Note */}
              <div className="mt-6 pt-4 border-t border-[#E6E1D8]">
                <p className="text-xs font-medium text-[#57534E] mb-1">
                  Sovg'a va tadbirlar uchun
                </p>
                <p className="text-xs text-[#181715] leading-relaxed">
                  {perfume.giftNote}
                </p>
              </div>
            </div>

            {/* Purchase Actions */}
            <div className="mt-8 pt-6 border-t border-[#E6E1D8] space-y-3">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-[#D6CFC4] bg-[#FFFFFF] rounded-md">
                  <button
                    type="button"
                    aria-label="Soni kamaytirish"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-11 inline-flex items-center justify-center text-[#181715] hover:bg-[#F2EFE9] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="w-10 text-center text-sm font-medium tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Soni oshirish"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-10 h-11 inline-flex items-center justify-center text-[#181715] hover:bg-[#F2EFE9] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(perfume, activeVariant, quantity);
                    onClose();
                  }}
                  className="flex-1 py-3 px-5 min-h-[44px] bg-[#181715] hover:bg-[#2C2A26] text-[#FAF9F6] text-sm font-medium rounded-md transition-colors cursor-pointer"
                >
                  Savatga qo'shish
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onAskStylist(perfume);
                }}
                className="w-full py-2.5 px-4 min-h-[40px] inline-flex items-center justify-center gap-2 border border-[#D6CFC4] hover:border-[#8E6C3E] text-[#181715] text-xs font-medium rounded-md transition-colors cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#8E6C3E]" aria-hidden="true" />
                <span>Stilistdan bu atir haqida so'rash</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
