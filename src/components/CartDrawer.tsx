import { useEffect, useState } from 'react';
import { X, Minus, Plus, Trash2, CheckCircle2 } from 'lucide-react';
import {
  type PerfumeItem,
  type PerfumeVariant,
  type StoreInfo,
  formatUzs,
} from '../data/perfumes';

export interface CartItem {
  perfume: PerfumeItem;
  variant: PerfumeVariant;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  storeInfo: StoreInfo;
  onUpdateQuantity: (variantId: string, delta: number) => void;
  onRemoveItem: (variantId: string) => void;
  onClearCart: () => void;
}

const DELIVERY_OPTIONS = [
  { id: 'toshkent', label: 'Toshkent (Yandex · 2 soatda)', fee: 0 },
  { id: 'viloyat', label: 'Viloyatlar (BTS / Fargo · 1–2 kun)', fee: 35000 },
  { id: 'pickup', label: "Do'kondan olib ketish", fee: 0 },
] as const;

const PAYMENT_OPTIONS = ['Click', 'Payme', 'Uzum Nasiya', 'Naqd'] as const;

export function CartDrawer({
  isOpen,
  onClose,
  items,
  storeInfo,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [deliveryId, setDeliveryId] = useState<'toshkent' | 'viloyat' | 'pickup'>('toshkent');
  const [paymentMethod, setPaymentMethod] = useState<string>('Click');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [orderConfirmation, setOrderConfirmation] = useState<{
    orderNumber: string;
    total: number;
    payment: string;
    deliveryLabel: string;
  } | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKey);
      return () => window.removeEventListener('keydown', handleKey);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.variant.priceUzs * item.quantity,
    0
  );
  const selectedDelivery =
    DELIVERY_OPTIONS.find((d) => d.id === deliveryId) || DELIVERY_OPTIONS[0];
  const total = subtotal + (items.length > 0 ? selectedDelivery.fee : 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const orderNum = `AT-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderConfirmation({
      orderNumber: orderNum,
      total,
      payment: paymentMethod,
      deliveryLabel: selectedDelivery.label,
    });
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Savat va buyurtma"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setOrderConfirmation(null);
          onClose();
        }
      }}
    >
      <div className="w-full max-w-md bg-[#FAF9F6] h-full border-l border-[#E6E1D8] flex flex-col shadow-2xl">
        <div className="px-6 py-4 border-b border-[#E6E1D8] flex items-center justify-between">
          <h2 className="font-serif text-2xl font-semibold text-[#181715]">
            Savat
          </h2>
          <button
            type="button"
            aria-label="Savatni yopish"
            onClick={() => {
              setOrderConfirmation(null);
              onClose();
            }}
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#57534E] hover:text-[#181715] hover:bg-[#EFECE5] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orderConfirmation ? (
            <div className="py-8 space-y-5">
              <div className="flex items-center gap-3 text-[#181715]">
                <CheckCircle2 className="w-7 h-7 text-[#8E6C3E] shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#8E6C3E] font-medium">
                    Buyurtma tasdiqlandi
                  </p>
                  <h3 className="font-serif text-2xl font-semibold">
                    Buyurtma #{orderConfirmation.orderNumber}
                  </h3>
                </div>
              </div>
              <p className="text-sm text-[#57534E] leading-relaxed">
                Rahmat, {customerName || 'hurmatli mijoz'}! Buyurtmangiz {storeInfo.name}{' '}
                maslahatchilariga yuborildi. Tez orada {customerPhone} raqamingizga bog'lanib
                yetkazib berishni tasdiqlaymiz.
              </p>
              <div className="p-4 bg-[#FFFFFF] border border-[#E6E1D8] rounded-md space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#57534E]">Yetkazib berish:</span>
                  <span className="text-[#181715] font-medium">
                    {orderConfirmation.deliveryLabel}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#57534E]">To'lov turi:</span>
                  <span className="text-[#181715] font-medium">
                    {orderConfirmation.payment}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#E6E1D8] text-sm">
                  <span className="font-semibold text-[#181715]">Jami:</span>
                  <span className="font-semibold text-[#181715] tabular-nums">
                    {formatUzs(orderConfirmation.total)}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setOrderConfirmation(null);
                  onClose();
                }}
                className="w-full py-3 bg-[#181715] text-[#FAF9F6] text-sm font-medium rounded-md hover:bg-[#2C2A26] cursor-pointer"
              >
                Xaridni davom ettirish
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-serif text-2xl text-[#181715] mb-2">
                Savatingiz hozircha bo'sh
              </p>
              <p className="text-sm text-[#57534E] mb-6">
                Katalogdan yoqqan atiringizni tanlang yoki AI Stilistdan tavsiya oling.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-xs font-medium bg-[#181715] text-[#FAF9F6] rounded-md cursor-pointer"
              >
                Katalogga qaytish
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <ul className="divide-y divide-[#E6E1D8]">
                {items.map((item) => (
                  <li key={item.variant.id} className="py-4 flex gap-3.5">
                    <img
                      src={item.perfume.image}
                      alt={`${item.perfume.brand} ${item.perfume.name}`}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 object-cover rounded bg-[#EFECE5] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[11px] uppercase tracking-wider text-[#8E6C3E]">
                            {item.perfume.brand}
                          </p>
                          <p className="text-sm font-semibold text-[#181715] truncate">
                            {item.perfume.name}
                          </p>
                          <p className="text-xs text-[#57534E]">{item.variant.label}</p>
                        </div>
                        <button
                          type="button"
                          aria-label="O'chirish"
                          onClick={() => onRemoveItem(item.variant.id)}
                          className="p-1.5 text-[#78716C] hover:text-[#991B1B] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#D6CFC4] bg-[#FFFFFF] rounded">
                          <button
                            type="button"
                            aria-label="Kamaytirish"
                            onClick={() => onUpdateQuantity(item.variant.id, -1)}
                            className="w-7 h-7 inline-flex items-center justify-center text-[#181715] hover:bg-[#F2EFE9] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" aria-hidden="true" />
                          </button>
                          <span className="w-7 text-center text-xs font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Oshirish"
                            onClick={() => onUpdateQuantity(item.variant.id, 1)}
                            className="w-7 h-7 inline-flex items-center justify-center text-[#181715] hover:bg-[#F2EFE9] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" aria-hidden="true" />
                          </button>
                        </div>
                        <span className="text-sm font-semibold text-[#181715] tabular-nums">
                          {formatUzs(item.variant.priceUzs * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Checkout Form */}
              <form id="checkout-form" onSubmit={handleCheckout} className="space-y-4 pt-4 border-t border-[#E6E1D8]">
                <div>
                  <span className="block text-xs font-medium text-[#57534E] mb-2">
                    Yetkazib berish usuli
                  </span>
                  <div className="space-y-1.5">
                    {DELIVERY_OPTIONS.map((opt) => (
                      <label
                        key={opt.id}
                        className={`flex items-center justify-between p-2.5 rounded-md border text-xs cursor-pointer ${
                          deliveryId === opt.id
                            ? 'bg-[#FFFFFF] border-[#181715] text-[#181715]'
                            : 'bg-transparent border-[#E6E1D8] text-[#57534E]'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="delivery"
                            checked={deliveryId === opt.id}
                            onChange={() => setDeliveryId(opt.id)}
                            className="accent-[#181715]"
                          />
                          <span>{opt.label}</span>
                        </span>
                        <span className="tabular-nums font-medium">
                          {opt.fee === 0 ? 'Bepul' : formatUzs(opt.fee)}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#57534E] mb-2">
                    To'lov turi
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {PAYMENT_OPTIONS.map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`py-2 px-3 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                          paymentMethod === method
                            ? 'bg-[#181715] text-[#FAF9F6] border-[#181715]'
                            : 'bg-[#FFFFFF] text-[#57534E] border-[#D6CFC4] hover:border-[#8E6C3E]'
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ismingiz"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#D6CFC4] rounded-md text-[#181715] placeholder:text-[#9A948B] focus:outline-none focus:border-[#8E6C3E]"
                  />
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Telefon raqamingiz (+998 ...)"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#D6CFC4] rounded-md text-[#181715] placeholder:text-[#9A948B] focus:outline-none focus:border-[#8E6C3E]"
                  />
                  {deliveryId !== 'pickup' && (
                    <input
                      type="text"
                      required
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="Yetkazib berish manzili"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#D6CFC4] rounded-md text-[#181715] placeholder:text-[#9A948B] focus:outline-none focus:border-[#8E6C3E]"
                    />
                  )}
                </div>
              </form>
            </div>
          )}
        </div>

        {items.length > 0 && !orderConfirmation && (
          <div className="p-6 border-t border-[#E6E1D8] bg-[#FFFFFF] space-y-3">
            <div className="flex items-center justify-between text-xs text-[#57534E]">
              <span>Mahsulotlar</span>
              <span className="tabular-nums">{formatUzs(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-[#57534E]">
              <span>Yetkazib berish</span>
              <span className="tabular-nums">
                {selectedDelivery.fee === 0 ? 'Bepul' : formatUzs(selectedDelivery.fee)}
              </span>
            </div>
            <div className="flex items-center justify-between text-base font-semibold text-[#181715] pt-2 border-t border-[#E6E1D8]">
              <span>Jami to'lov</span>
              <span className="tabular-nums">{formatUzs(total)}</span>
            </div>
            <button
              type="submit"
              form="checkout-form"
              className="w-full py-3.5 min-h-[44px] bg-[#181715] hover:bg-[#2C2A26] text-[#FAF9F6] text-sm font-medium rounded-md transition-colors cursor-pointer"
            >
              Buyurtmani rasmiylashtirish
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
