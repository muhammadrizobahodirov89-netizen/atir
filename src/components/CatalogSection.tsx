import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  PERFUME_CATALOG,
  type PerfumeItem,
  type PerfumeVariant,
  formatUzs,
} from '../data/perfumes';

interface CatalogSectionProps {
  onSelectPerfume: (perfume: PerfumeItem) => void;
  onQuickAddVariant: (perfume: PerfumeItem, variant: PerfumeVariant) => void;
}

const FILTER_TABS = ['Barchasi', 'Erkaklar', 'Ayollar', 'Unisex', 'Niche'] as const;
type FilterTab = (typeof FILTER_TABS)[number];

const SCENT_FAMILIES = [
  'Barcha yo‘nalishlar',
  'Salqin & Sitrusli',
  'Shirin & Vanilli',
  "Yog'ochli & Achchiq",
  'Gulli',
  'Sharqona & Ud',
] as const;

export function CatalogSection({
  onSelectPerfume,
  onQuickAddVariant,
}: CatalogSectionProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>('Barchasi');
  const [selectedFamily, setSelectedFamily] = useState<string>('Barcha yo‘nalishlar');
  const [searchQuery, setSearchQuery] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredPerfumes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PERFUME_CATALOG.filter((item) => {
      if (activeTab === 'Niche' && item.collectionType !== 'Niche') return false;
      if (
        (activeTab === 'Erkaklar' || activeTab === 'Ayollar' || activeTab === 'Unisex') &&
        item.gender !== activeTab
      ) {
        return false;
      }
      if (selectedFamily !== 'Barcha yo‘nalishlar' && item.family !== selectedFamily) {
        return false;
      }
      if (q) {
        const haystack = [
          item.brand,
          item.name,
          item.family,
          ...item.notes.top,
          ...item.notes.heart,
          ...item.notes.base,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [activeTab, selectedFamily, searchQuery]);

  return (
    <section id="katalog" className="border-b border-[#E6E1D8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-[#8E6C3E] mb-2">
              Saralangan Kolleksiya
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#181715]">
              Original, Niche va Raspiv katalogi
            </h2>
          </div>
          <p className="text-sm text-[#57534E] tabular-nums">
            Ko'rsatilmoqda: {filteredPerfumes.length} ta atir
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-[#E6E1D8]">
          <div
            role="tablist"
            aria-label="Katalog toifalari"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EFECE5] rounded-lg w-fit"
          >
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeTab === tab
                    ? 'bg-[#FFFFFF] text-[#181715] shadow-xs'
                    : 'text-[#57534E] hover:text-[#181715]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <select
              aria-label="Hid yo'nalishi bo'yicha saralash"
              value={selectedFamily}
              onChange={(e) => setSelectedFamily(e.target.value)}
              className="px-3.5 py-2.5 min-h-[40px] text-xs font-medium bg-[#FFFFFF] border border-[#D6CFC4] rounded-md text-[#181715] focus:outline-none focus:border-[#8E6C3E]"
            >
              {SCENT_FAMILIES.map((fam) => (
                <option key={fam} value={fam}>
                  {fam}
                </option>
              ))}
            </select>

            <div className="relative">
              <Search
                className="w-4 h-4 text-[#8A837A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Brend, nom yoki nota qidirish..."
                aria-label="Atir qidirish"
                className="w-full sm:w-64 pl-9 pr-3.5 py-2 min-h-[40px] text-xs bg-[#FFFFFF] border border-[#D6CFC4] rounded-md text-[#181715] placeholder:text-[#9A948B] focus:outline-none focus:border-[#8E6C3E]"
              />
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredPerfumes.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-serif text-2xl text-[#181715] mb-2">
              Ushbu mezon bo'yicha atir topilmadi
            </p>
            <p className="text-sm text-[#57534E] mb-6">
              Filtrlarni tozalab ko'ring yoki AI Stilistdan shaxsiy tavsiya so'rang.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab('Barchasi');
                setSelectedFamily('Barcha yo‘nalishlar');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 text-xs font-medium bg-[#181715] text-[#FAF9F6] rounded-md hover:bg-[#2C2A26] transition-colors cursor-pointer"
            >
              Filtrlarni tozalash
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPerfumes.map((perfume) => {
              const starterVariant = perfume.variants[0];
              const previewNotes = [
                ...perfume.notes.top.slice(0, 2),
                ...perfume.notes.base.slice(0, 2),
              ].join(', ');
              const imgFailed = failedImages[perfume.id];

              return (
                <article
                  key={perfume.id}
                  className="group bg-[#FFFFFF] border border-[#E6E1D8] rounded-lg overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <button
                    type="button"
                    onClick={() => onSelectPerfume(perfume)}
                    className="block w-full aspect-[4/3] bg-[#EFECE5] overflow-hidden cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E6C3E]"
                  >
                    {!imgFailed ? (
                      <img
                        src={perfume.image}
                        alt={`${perfume.brand} ${perfume.name} flakoni`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [perfume.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F2EFE9] to-[#E5DED3]">
                        <span className="font-serif text-xl text-[#181715]">
                          {perfume.brand}
                        </span>
                        <span className="text-xs text-[#57534E] mt-1">{perfume.name}</span>
                      </div>
                    )}
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Clean unboxed metadata */}
                      <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#8E6C3E] mb-1.5">
                        <span>{perfume.brand}</span>
                        <span aria-hidden="true">·</span>
                        <span>{perfume.collectionType}</span>
                        <span aria-hidden="true">·</span>
                        <span>{perfume.gender}</span>
                      </div>

                      <h3 className="font-serif text-2xl font-semibold text-[#181715] leading-tight">
                        <button
                          type="button"
                          onClick={() => onSelectPerfume(perfume)}
                          className="text-left hover:text-[#8E6C3E] transition-colors cursor-pointer"
                        >
                          {perfume.name}
                        </button>
                      </h3>

                      <p className="text-xs text-[#57534E] mt-2 line-clamp-1">
                        {previewNotes}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#F0ECE4] flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[11px] text-[#78716C]">
                          {starterVariant.label} dan
                        </p>
                        <p className="text-[15px] font-semibold text-[#181715] tabular-nums">
                          {formatUzs(starterVariant.priceUzs)}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onSelectPerfume(perfume)}
                          className="px-3.5 py-2 min-h-[38px] text-xs font-medium border border-[#D6CFC4] text-[#181715] rounded-md hover:border-[#8E6C3E] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Batafsil
                        </button>
                        <button
                          type="button"
                          onClick={() => onQuickAddVariant(perfume, starterVariant)}
                          className="px-3.5 py-2 min-h-[38px] text-xs font-medium bg-[#181715] text-[#FAF9F6] rounded-md hover:bg-[#2C2A26] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Savatga
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
