import { useState } from 'react';
import { Pencil, Check, X } from 'lucide-react';
import { DEFAULT_STORE_INFO, type StoreInfo } from '../data/perfumes';

interface BoutiqueInfoSectionProps {
  storeInfo: StoreInfo;
  onUpdateStoreInfo: (next: StoreInfo) => void;
}

const RASPIV_IMAGE = '/src/assets/images/perfume_raspiv_discovery_1797089840763.jpg';

export function BoutiqueInfoSection({
  storeInfo,
  onUpdateStoreInfo,
}: BoutiqueInfoSectionProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<StoreInfo>(storeInfo);
  const [imgError, setImgError] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateStoreInfo({
      name: draft.name.trim() || DEFAULT_STORE_INFO.name,
      address: draft.address.trim() || DEFAULT_STORE_INFO.address,
      hours: draft.hours.trim() || DEFAULT_STORE_INFO.hours,
      delivery: draft.delivery.trim() || DEFAULT_STORE_INFO.delivery,
      payment: draft.payment.trim() || DEFAULT_STORE_INFO.payment,
      contact: draft.contact.trim() || DEFAULT_STORE_INFO.contact,
    });
    setIsEditing(false);
  };

  return (
    <>
      {/* Raspiv Craft & Discovery Section */}
      <section id="raspiv" className="border-b border-[#E6E1D8] bg-[#FAF9F6]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] lg:h-full rounded-lg overflow-hidden bg-[#EFECE5] border border-[#E6E1D8]">
                {!imgError ? (
                  <img
                    src={RASPIV_IMAGE}
                    alt="10 ml, 20 ml va 30 ml raspiv shisha atomayzerlari"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-8 text-center">
                    <span className="font-serif text-2xl text-[#181715]">
                      10 ml · 20 ml · 30 ml Raspiv
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-wider uppercase text-[#8E6C3E] mb-2">
                Tanishib Ko'rish Madaniyati
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#181715] text-balance mb-5">
                Raspiv — qimmatbaho atirni oqilona tanlash usuli
              </h2>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed mb-6">
                Katta flakon xarid qilishdan avval atirning teringizda qanday ochilishini
                sinab ko'ring. Biz 100% original flakonlardan 10 ml, 20 ml va 30 ml hajmdagi
                steril shisha atomayzerlarga aniq o'lchov bilan quyib beramiz.
              </p>

              <div className="space-y-4 pt-4 border-t border-[#E6E1D8]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-[#181715]">10 ml Raspiv</p>
                    <p className="text-xs text-[#57534E] mt-0.5">
                      Taxminan 120–140 marta sepishga yetadi — 1 oylik tanishuv uchun ideal
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#8E6C3E] tabular-nums shrink-0">
                    10 ml
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4 pt-3 border-t border-[#F0ECE4]">
                  <div>
                    <p className="text-sm font-semibold text-[#181715]">20 ml va 30 ml Raspiv</p>
                    <p className="text-xs text-[#57534E] mt-0.5">
                      Sayohat, sumka yoki sevimli kundalik atiringizni doim olib yurish uchun
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#8E6C3E] tabular-nums shrink-0">
                    20–30 ml
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4 pt-3 border-t border-[#F0ECE4]">
                  <div>
                    <p className="text-sm font-semibold text-[#181715]">Original Tester va Flakon</p>
                    <p className="text-xs text-[#57534E] mt-0.5">
                      Sovg'a va kolleksiya uchun muhrlangan zavod qadoqlari hamda testerlar
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#8E6C3E] tabular-nums shrink-0">
                    50–100 ml
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Store Information & Editable Requisites */}
      <section id="dokon" className="border-b border-[#E6E1D8] bg-[#F5F2EC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium tracking-wider uppercase text-[#8E6C3E] mb-2">
                Butik Ma'lumotlari
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#181715]">
                {storeInfo.name} — manzil va yetkazib berish
              </h2>
            </div>

            {!isEditing && (
              <button
                type="button"
                onClick={() => {
                  setDraft(storeInfo);
                  setIsEditing(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-medium bg-[#FFFFFF] border border-[#D6CFC4] hover:border-[#8E6C3E] text-[#181715] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Pencil className="w-3.5 h-3.5 text-[#8E6C3E]" aria-hidden="true" />
                <span>Do'kon ma'lumotlarini tahrirlash</span>
              </button>
            )}
          </div>

          {!isEditing ? (
            <div className="bg-[#FFFFFF] border border-[#E6E1D8] rounded-lg divide-y divide-[#E6E1D8]">
              <div className="p-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6">
                <span className="md:col-span-3 text-xs font-medium uppercase tracking-wider text-[#8E6C3E]">
                  Mahsulot turlari
                </span>
                <span className="md:col-span-9 text-sm text-[#181715]">
                  100% Original brendlar, Niche (Nisheviy) parfyumeriya va Raspiv (10 ml dan boshlab)
                </span>
              </div>
              <div className="p-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6">
                <span className="md:col-span-3 text-xs font-medium uppercase tracking-wider text-[#8E6C3E]">
                  Manzil
                </span>
                <span className="md:col-span-9 text-sm text-[#181715]">
                  {storeInfo.address}
                </span>
              </div>
              <div className="p-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6">
                <span className="md:col-span-3 text-xs font-medium uppercase tracking-wider text-[#8E6C3E]">
                  Ish vaqti
                </span>
                <span className="md:col-span-9 text-sm text-[#181715] tabular-nums">
                  {storeInfo.hours}
                </span>
              </div>
              <div className="p-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6">
                <span className="md:col-span-3 text-xs font-medium uppercase tracking-wider text-[#8E6C3E]">
                  Yetkazib berish
                </span>
                <span className="md:col-span-9 text-sm text-[#181715]">
                  {storeInfo.delivery}
                </span>
              </div>
              <div className="p-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6">
                <span className="md:col-span-3 text-xs font-medium uppercase tracking-wider text-[#8E6C3E]">
                  To'lov turlari
                </span>
                <span className="md:col-span-9 text-sm text-[#181715]">
                  {storeInfo.payment}
                </span>
              </div>
              <div className="p-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6">
                <span className="md:col-span-3 text-xs font-medium uppercase tracking-wider text-[#8E6C3E]">
                  Buyurtma va aloqa
                </span>
                <span className="md:col-span-9 text-sm font-medium text-[#181715] tabular-nums">
                  {storeInfo.contact}
                </span>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSave}
              className="bg-[#FFFFFF] border border-[#E6E1D8] rounded-lg p-6 space-y-4"
            >
              <p className="text-xs text-[#57534E]">
                Bu ma'lumotlar ham vitrinada, ham AI Parfyumer-Stilist javoblarida avtomatik
                yangilanadi.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">
                    Do'kon nomi
                  </label>
                  <input
                    type="text"
                    value={draft.name}
                    onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D6CFC4] rounded-md text-[#181715] focus:outline-none focus:border-[#8E6C3E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">
                    Aloqa (Telefon / Telegram)
                  </label>
                  <input
                    type="text"
                    value={draft.contact}
                    onChange={(e) => setDraft({ ...draft, contact: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D6CFC4] rounded-md text-[#181715] focus:outline-none focus:border-[#8E6C3E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">
                    Manzil va mo'ljal
                  </label>
                  <input
                    type="text"
                    value={draft.address}
                    onChange={(e) => setDraft({ ...draft, address: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D6CFC4] rounded-md text-[#181715] focus:outline-none focus:border-[#8E6C3E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">
                    Ish vaqti
                  </label>
                  <input
                    type="text"
                    value={draft.hours}
                    onChange={(e) => setDraft({ ...draft, hours: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D6CFC4] rounded-md text-[#181715] focus:outline-none focus:border-[#8E6C3E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">
                    Yetkazib berish shartlari
                  </label>
                  <input
                    type="text"
                    value={draft.delivery}
                    onChange={(e) => setDraft({ ...draft, delivery: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D6CFC4] rounded-md text-[#181715] focus:outline-none focus:border-[#8E6C3E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">
                    To'lov turlari
                  </label>
                  <input
                    type="text"
                    value={draft.payment}
                    onChange={(e) => setDraft({ ...draft, payment: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D6CFC4] rounded-md text-[#181715] focus:outline-none focus:border-[#8E6C3E]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border border-[#D6CFC4] text-[#57534E] hover:text-[#181715] rounded-md cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Bekor qilish</span>
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-medium bg-[#181715] text-[#FAF9F6] hover:bg-[#2C2A26] rounded-md cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Saqlash</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
