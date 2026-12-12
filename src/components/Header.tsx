import { ShoppingBag } from 'lucide-react';

interface HeaderProps {
  storeName: string;
  cartCount: number;
  onOpenCart: () => void;
}

export function Header({ storeName, cartCount, onOpenCart }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E6E1D8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#"
          className="font-serif text-2xl font-semibold tracking-tight text-[#181715] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E6C3E]"
        >
          {storeName}
        </a>

        <nav
          aria-label="Asosiy navigatsiya"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
        >
          <a
            href="#stilist"
            className="hover:text-[#181715] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            AI Stilist
          </a>
          <a
            href="#katalog"
            className="hover:text-[#181715] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            Katalog
          </a>
          <a
            href="#raspiv"
            className="hover:text-[#181715] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            Raspiv
          </a>
          <a
            href="#dokon"
            className="hover:text-[#181715] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            Do'kon
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-sm font-medium bg-[#181715] text-[#FAF9F6] rounded-md hover:bg-[#2C2A26] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E6C3E]"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>Savat</span>
            {cartCount > 0 && (
              <span className="tabular-nums text-[#D4B483]">({cartCount})</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
