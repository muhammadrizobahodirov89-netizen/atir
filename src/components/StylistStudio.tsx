import { useEffect, useRef, useState } from 'react';
import { Send, RotateCcw, ArrowUpRight, Plus } from 'lucide-react';
import {
  PERFUME_CATALOG,
  type PerfumeItem,
  type PerfumeVariant,
  type StoreInfo,
  formatUzs,
} from '../data/perfumes';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  recommendedIds?: string[];
  suggestedFollowUps?: string[];
}

export interface TasteProfile {
  recipient: "O'zimga" | "Sovg'aga";
  gender: 'Erkaklar' | 'Ayollar' | 'Unisex';
  scentDirection: string;
  occasion: string;
  formatPreference: string;
  budget: string;
  recipientAgeOrTrait: string;
}

interface StylistStudioProps {
  storeInfo: StoreInfo;
  onSelectPerfume: (perfume: PerfumeItem) => void;
  onQuickAddVariant: (perfume: PerfumeItem, variant: PerfumeVariant) => void;
  queuedQuestion: { id: number; text: string } | null;
}

const INITIAL_FOLLOW_UPS = [
  "O'zimga kundalik ofis uchun salqin va toza atir kerak",
  "Kechki bazmga o'tkirroq va uzoq turadigan hid izlayapman",
  "Ayollar uchun bayramga nafis sovg'a tanlab bering",
];

const DIRECTION_OPTIONS = [
  'Salqin & Sitrusli',
  'Shirin & Vanilli',
  "Yog'ochli & Achchiq",
  'Gulli',
  'Sharqona & Ud',
];

const OCCASION_OPTIONS = ['Kundalik / Ofis', 'Kechki bazm', 'Maxsus uchrashuv'];

const FORMAT_OPTIONS = ['10–30 ml Raspiv', 'Original Flakon', 'Tester'];

const BUDGET_OPTIONS = ["350 ming so'mgacha", "1 mln so'mgacha", 'Cheklanmagan'];

export function StylistStudio({
  storeInfo,
  onSelectPerfume,
  onQuickAddVariant,
  queuedQuestion,
}: StylistStudioProps) {
  const [profile, setProfile] = useState<TasteProfile>({
    recipient: "O'zimga",
    gender: 'Unisex',
    scentDirection: 'Salqin & Sitrusli',
    occasion: 'Kundalik / Ofis',
    formatPreference: '10–30 ml Raspiv',
    budget: 'Cheklanmagan',
    recipientAgeOrTrait: '',
  });

  const buildInitialMessage = (shopName: string): ChatMessage => ({
    id: 'greeting',
    role: 'model',
    text: `Assalomu alaykum! Men ${shopName} parfyumeriya butigining bosh parfyumer-stilistiman.\n\nSizga xarakteringiz va didingizga to'liq mos keladigan original yoki nishaviy atirni tanlashda mamnuniyat bilan yordam beraman. Boshlashimiz uchun ayting-chi: atirni o'zingiz uchun qidiryapsizmi yoki sovg'agarmi? Qanday yo'nalishdagi hidlar (salqin, shirin, yog'ochli yoki gulli) ko'proq yoqadi va qayerga sepishni rejalashtiryapsiz?`,
    recommendedIds: [],
    suggestedFollowUps: INITIAL_FOLLOW_UPS,
  });

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    buildInitialMessage(storeInfo.name),
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const chatScrollRef = useRef<HTMLDivElement>(null);
  const lastProcessedQueueId = useRef<number | null>(null);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'greeting') {
        return [buildInitialMessage(storeInfo.name)];
      }
      return prev;
    });
  }, [storeInfo.name]);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const sendMessage = async (textToSend: string, includeProfile = false) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    setErrorMsg(null);
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInputText('');
    setIsLoading(true);

    try {
      const apiMessages = nextMessages.map((m) => ({
        role: m.role,
        text: m.text,
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: apiMessages,
          storeInfo,
          profileContext: includeProfile ? profile : undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Stilist javob bera olmadi. Qaytadan urinib ko'ring.");
      }

      const modelMsg: ChatMessage = {
        id: `model-${Date.now()}`,
        role: 'model',
        text: data.replyText,
        recommendedIds: data.recommendedIds || [],
        suggestedFollowUps: data.suggestedFollowUps || [],
      };

      setMessages((prev) => [...prev, modelMsg]);
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Tarmoq xatoligi. Iltimos, qayta urinib ko'ring.";
      setErrorMsg(msg);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (queuedQuestion && queuedQuestion.id !== lastProcessedQueueId.current) {
      lastProcessedQueueId.current = queuedQuestion.id;
      void sendMessage(queuedQuestion.text, false);
    }
  });

  const handleProfileSubmit = () => {
    const giftPart =
      profile.recipient === "Sovg'aga" && profile.recipientAgeOrTrait.trim()
        ? ` Sovg'a oluvchi haqida: ${profile.recipientAgeOrTrait.trim()}.`
        : '';
    const prompt = `${profile.recipient} uchun ${profile.gender.toLowerCase()} toifasida, "${profile.scentDirection}" yo'nalishidagi atir izlayapman. Asosan "${profile.occasion}" uchun sepiladi. Afzal format: ${profile.formatPreference}, byudjet: ${profile.budget}.${giftPart} Menga mos variantlarni notalari va turg'unligi bilan tavsiya qiling.`;
    void sendMessage(prompt, true);
  };

  const handleResetChat = () => {
    setErrorMsg(null);
    setMessages([buildInitialMessage(storeInfo.name)]);
  };

  const lastModelMsg = [...messages].reverse().find((m) => m.role === 'model');
  const activeFollowUps = lastModelMsg?.suggestedFollowUps || [];

  return (
    <section id="stilist" className="border-b border-[#E6E1D8] bg-[#F5F2EC]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-[#8E6C3E] mb-2">
              Shaxsiy Maslahat Xonasi
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#181715] text-balance">
              Parfyumer-Stilist bilan individual tanlov
            </h2>
          </div>
          <p className="text-sm text-[#57534E] max-w-[44ch]">
            Didingizni belgilang yoki to'g'ridan-to'g'ri savol yozing — stilistimiz faqat
            mavjud asl kolleksiyadan mos variantlarni tahlil qilib beradi.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left column: Taste & Occasion Profiler */}
          <div className="lg:col-span-5 bg-[#FAF9F6] border border-[#E6E1D8] rounded-lg p-6 flex flex-col justify-between">
            <div className="space-y-5">
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#181715] mb-1">
                  Did va maqsad profili
                </h3>
                <p className="text-xs text-[#57534E]">
                  Parametrlarni tanlang va bir tugma bilan tavsiya oling
                </p>
              </div>

              {/* Recipient */}
              <div>
                <span className="block text-xs font-medium text-[#57534E] mb-2">
                  Kim uchun?
                </span>
                <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#EFECE5] rounded-md">
                  {(["O'zimga", "Sovg'aga"] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setProfile((p) => ({ ...p, recipient: option }))}
                      className={`py-2 px-3 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                        profile.recipient === option
                          ? 'bg-[#FFFFFF] text-[#181715] shadow-xs'
                          : 'text-[#57534E] hover:text-[#181715]'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Conditional Gift Input */}
              {profile.recipient === "Sovg'aga" && (
                <div>
                  <label
                    htmlFor="gift-trait"
                    className="block text-xs font-medium text-[#57534E] mb-1.5"
                  >
                    Sovg'a oluvchining yoshi va fe'l-atvori
                  </label>
                  <input
                    id="gift-trait"
                    type="text"
                    value={profile.recipientAgeOrTrait}
                    onChange={(e) =>
                      setProfile((p) => ({ ...p, recipientAgeOrTrait: e.target.value }))
                    }
                    placeholder="Masalan: 32 yosh, jiddiy va sokin tabiatli"
                    className="w-full px-3 py-2.5 text-sm bg-[#FFFFFF] border border-[#D6CFC4] rounded-md text-[#181715] placeholder:text-[#9A948B] focus:outline-none focus:border-[#8E6C3E]"
                  />
                </div>
              )}

              {/* Gender */}
              <div>
                <span className="block text-xs font-medium text-[#57534E] mb-2">
                  Toifa
                </span>
                <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#EFECE5] rounded-md">
                  {(['Erkaklar', 'Ayollar', 'Unisex'] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setProfile((p) => ({ ...p, gender: option }))}
                      className={`py-2 px-2 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                        profile.gender === option
                          ? 'bg-[#FFFFFF] text-[#181715] shadow-xs'
                          : 'text-[#57534E] hover:text-[#181715]'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scent Direction */}
              <div>
                <span className="block text-xs font-medium text-[#57534E] mb-2">
                  Yoqtirgan hid yo'nalishi
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {DIRECTION_OPTIONS.map((dir) => (
                    <button
                      key={dir}
                      type="button"
                      onClick={() => setProfile((p) => ({ ...p, scentDirection: dir }))}
                      className={`py-1.5 px-3 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                        profile.scentDirection === dir
                          ? 'bg-[#181715] text-[#FAF9F6] border-[#181715]'
                          : 'bg-[#FFFFFF] text-[#57534E] border-[#E6E1D8] hover:border-[#8E6C3E] hover:text-[#181715]'
                      }`}
                    >
                      {dir}
                    </button>
                  ))}
                </div>
              </div>

              {/* Occasion */}
              <div>
                <span className="block text-xs font-medium text-[#57534E] mb-2">
                  Qayerga sepish uchun?
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {OCCASION_OPTIONS.map((occ) => (
                    <button
                      key={occ}
                      type="button"
                      onClick={() => setProfile((p) => ({ ...p, occasion: occ }))}
                      className={`py-1.5 px-3 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                        profile.occasion === occ
                          ? 'bg-[#181715] text-[#FAF9F6] border-[#181715]'
                          : 'bg-[#FFFFFF] text-[#57534E] border-[#E6E1D8] hover:border-[#8E6C3E] hover:text-[#181715]'
                      }`}
                    >
                      {occ}
                    </button>
                  ))}
                </div>
              </div>

              {/* Format & Budget */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="profile-format"
                    className="block text-xs font-medium text-[#57534E] mb-1.5"
                  >
                    Qulay format
                  </label>
                  <select
                    id="profile-format"
                    value={profile.formatPreference}
                    onChange={(e) =>
                      setProfile((p) => ({ ...p, formatPreference: e.target.value }))
                    }
                    className="w-full px-3 py-2 text-xs font-medium bg-[#FFFFFF] border border-[#D6CFC4] rounded-md text-[#181715] focus:outline-none focus:border-[#8E6C3E]"
                  >
                    {FORMAT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="profile-budget"
                    className="block text-xs font-medium text-[#57534E] mb-1.5"
                  >
                    Byudjet mo'ljali
                  </label>
                  <select
                    id="profile-budget"
                    value={profile.budget}
                    onChange={(e) =>
                      setProfile((p) => ({ ...p, budget: e.target.value }))
                    }
                    className="w-full px-3 py-2 text-xs font-medium bg-[#FFFFFF] border border-[#D6CFC4] rounded-md text-[#181715] focus:outline-none focus:border-[#8E6C3E]"
                  >
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E6E1D8]">
              <button
                type="button"
                disabled={isLoading}
                onClick={handleProfileSubmit}
                className="w-full py-3 px-4 min-h-[44px] bg-[#8E6C3E] hover:bg-[#7A5B32] disabled:opacity-50 text-[#FAF9F6] text-sm font-medium rounded-md transition-colors cursor-pointer"
              >
                {isLoading ? 'Stilist tahlil qilmoqda...' : "Profil bo'yicha tavsiya olish"}
              </button>
            </div>
          </div>

          {/* Right column: Conversational AI Perfumer-Stylist */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E6E1D8] rounded-lg flex flex-col h-[600px] lg:h-[640px]">
            {/* Chat Header */}
            <div className="px-5 py-4 border-b border-[#E6E1D8] flex items-center justify-between gap-4">
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#181715]">
                  Bosh Parfyumer-Stilist
                </h3>
                <p className="text-xs text-[#57534E]">
                  {storeInfo.name} · Individual konsultatsiya
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetChat}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#57534E] hover:text-[#181715] border border-[#E6E1D8] rounded-md hover:bg-[#FAF9F6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Yangi suhbat</span>
              </button>
            </div>

            {/* Chat Messages */}
            <div
              ref={chatScrollRef}
              className="flex-1 overflow-y-auto px-5 py-5 space-y-5 bg-[#FAF9F6]/60"
            >
              {messages.map((msg) => {
                const recommendedPerfumes = (msg.recommendedIds || [])
                  .map((id) => PERFUME_CATALOG.find((p) => p.id === id))
                  .filter((p): p is PerfumeItem => Boolean(p));

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.role === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[88%] rounded-lg px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                        msg.role === 'user'
                          ? 'bg-[#181715] text-[#FAF9F6]'
                          : 'bg-[#FFFFFF] text-[#181715] border border-[#E6E1D8]'
                      }`}
                    >
                      {msg.text}
                    </div>

                    {/* Grounded Catalog Recommendations */}
                    {msg.role === 'model' && recommendedPerfumes.length > 0 && (
                      <div className="mt-3 w-full max-w-[92%] space-y-2">
                        <p className="text-[11px] font-medium uppercase tracking-wider text-[#8E6C3E]">
                          Tavsiya etilgan atirlar
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {recommendedPerfumes.map((perfume) => {
                            const starterVariant = perfume.variants[0];
                            return (
                              <div
                                key={perfume.id}
                                className="flex items-center gap-3 p-2.5 bg-[#FFFFFF] border border-[#E6E1D8] rounded-md"
                              >
                                <img
                                  src={perfume.image}
                                  alt={`${perfume.brand} ${perfume.name}`}
                                  referrerPolicy="no-referrer"
                                  className="w-14 h-14 object-cover rounded bg-[#EFECE5] shrink-0"
                                />
                                <div className="min-w-0 flex-1">
                                  <p className="text-[11px] text-[#57534E] truncate">
                                    {perfume.brand} · {perfume.gender}
                                  </p>
                                  <p className="text-sm font-semibold text-[#181715] truncate">
                                    {perfume.name}
                                  </p>
                                  <p className="text-xs text-[#8E6C3E] tabular-nums">
                                    {starterVariant.label}: {formatUzs(starterVariant.priceUzs)}
                                  </p>
                                  <div className="mt-1.5 flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => onSelectPerfume(perfume)}
                                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#181715] hover:text-[#8E6C3E] underline underline-offset-2 cursor-pointer"
                                    >
                                      <span>Batafsil</span>
                                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                                    </button>
                                    <span className="text-[#D6CFC4]" aria-hidden="true">
                                      ·
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => onQuickAddVariant(perfume, starterVariant)}
                                      className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[#8E6C3E] hover:text-[#181715] cursor-pointer"
                                    >
                                      <Plus className="w-3 h-3" aria-hidden="true" />
                                      <span>Savatga</span>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex items-start">
                  <div className="bg-[#FFFFFF] border border-[#E6E1D8] rounded-lg px-4 py-3 text-sm text-[#57534E]">
                    Stilist notalarni tanlamoqda...
                  </div>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] rounded-md px-4 py-3 text-xs"
                >
                  {errorMsg}
                </div>
              )}
            </div>

            {/* Suggested Follow-Ups */}
            {activeFollowUps.length > 0 && !isLoading && (
              <div className="px-5 py-2.5 border-t border-[#E6E1D8] bg-[#FAF9F6] flex flex-wrap gap-1.5">
                {activeFollowUps.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => void sendMessage(suggestion, false)}
                    className="text-left text-xs px-3 py-1.5 bg-[#FFFFFF] border border-[#D6CFC4] hover:border-[#8E6C3E] text-[#181715] rounded-md transition-colors cursor-pointer"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            {/* Chat Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage(inputText, false);
              }}
              className="p-4 border-t border-[#E6E1D8] bg-[#FFFFFF] flex items-center gap-3 rounded-b-lg"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Did, byudjet yoki yoqtirgan atiringiz haqida yozing..."
                aria-label="Stilistga xabar yozish"
                className="flex-1 px-3.5 py-2.5 min-h-[44px] text-sm bg-[#FAF9F6] border border-[#D6CFC4] rounded-md text-[#181715] placeholder:text-[#9A948B] focus:outline-none focus:border-[#8E6C3E]"
              />
              <button
                type="submit"
                disabled={isLoading || !inputText.trim()}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] bg-[#181715] hover:bg-[#2C2A26] disabled:opacity-40 text-[#FAF9F6] text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span className="hidden sm:inline">Yuborish</span>
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
