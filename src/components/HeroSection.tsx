import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  storeName: string;
}

const HERO_IMAGE = '/src/assets/images/hero_perfume_atelier_1797089841026.jpg';

export function HeroSection({ storeName }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="border-b border-[#E6E1D8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center py-2">
            <p className="text-xs font-medium tracking-wider uppercase text-[#8E6C3E] mb-4">
              {storeName} · 100% Original va Nishaviy Parfyumeriya
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-[#181715] text-balance mb-6">
              Sizning xarakteringizga mos noyob atirlar
            </h1>
            <p className="text-base sm:text-[17px] leading-relaxed text-[#57534E] max-w-[54ch] mb-8">
              Did, kayfiyat va tadbirga qarab shaxsiy parfyumer-stilist yordamida ideal
              iforni toping. Katta flakon xarid qilishdan avval 10, 20 yoki 30 ml
              raspiv formatida sinab ko'ring.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#stilist"
                className="inline-flex items-center gap-2.5 px-6 py-3 min-h-[44px] bg-[#181715] text-[#FAF9F6] text-sm font-medium rounded-md hover:bg-[#2C2A26] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E6C3E]"
              >
                <span>AI Stilist bilan tanlash</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#katalog"
                className="inline-flex items-center px-6 py-3 min-h-[44px] border border-[#D6CFC4] text-[#181715] text-sm font-medium rounded-md hover:border-[#8E6C3E] hover:bg-[#F2EFE9] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E6C3E]"
              >
                Katalogni ko'rish
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[440px] rounded-lg overflow-hidden bg-[#ECE7DE] border border-[#E6E1D8]">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Shisha parfyum flakonlari, anbar smolasi va bergamot po'stlog'i"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full lg:h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EFECE6] to-[#E2DBD0]">
                  <span className="font-serif text-3xl text-[#181715]">{storeName}</span>
                  <span className="text-sm text-[#57534E] mt-2">
                    Original va Nishaviy Atirlar To'plami
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs text-[#FAF9F6]/90">
                <span>Original Flakon · Tester · Raspiv</span>
                <span className="tabular-nums">10 ml — 100 ml</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column boutique trust strip */}
        <div className="mt-10 pt-8 border-t border-[#E6E1D8] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs font-medium text-[#8E6C3E] mb-1 tabular-nums">01. Kafolat</p>
            <p className="text-sm font-semibold text-[#181715]">100% Original va Niche</p>
            <p className="text-xs text-[#57534E] mt-1">
              Analog yoki nusxa emas, faqat asl brend flakonlari
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#8E6C3E] mb-1 tabular-nums">02. Tanishuv</p>
            <p className="text-sm font-semibold text-[#181715]">10, 20, 30 ml Raspiv</p>
            <p className="text-xs text-[#57534E] mt-1">
              Asl flakondan steril shisha atomayzerga quyib beriladi
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#8E6C3E] mb-1 tabular-nums">03. Tezkorlik</p>
            <p className="text-sm font-semibold text-[#181715]">2 soatda Toshkent</p>
            <p className="text-xs text-[#57534E] mt-1">
              Yandex ekspress, viloyatlarga BTS/Fargo 1–2 kunda
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#8E6C3E] mb-1 tabular-nums">04. Qulaylik</p>
            <p className="text-sm font-semibold text-[#181715]">Moslashuvchan to'lov</p>
            <p className="text-xs text-[#57534E] mt-1">
              Click, Payme, Uzum Nasiya va naqd to'lov qabul qilinadi
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
