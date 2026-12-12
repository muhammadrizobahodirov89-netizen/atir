import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import {
  DEFAULT_STORE_INFO,
  PERFUME_CATALOG,
  type StoreInfo,
  formatUzs,
} from './src/data/perfumes.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

interface ChatHistoryMessage {
  role: 'user' | 'model';
  text: string;
}

interface TasteProfilePayload {
  recipient?: string;
  gender?: string;
  scentDirection?: string;
  occasion?: string;
  formatPreference?: string;
  budget?: string;
  recipientAgeOrTrait?: string;
}

function buildSystemInstruction(storeInfo: StoreInfo, profile?: TasteProfilePayload): string {
  const catalogContext = PERFUME_CATALOG.map((item) => {
    const variantsText = item.variants
      .map((v) => `${v.label}: ${formatUzs(v.priceUzs)}`)
      .join(', ');
    return `- ID: "${item.id}" | ${item.brand} ${item.name} (${item.concentration}) | Tur: ${item.collectionType} | Jins: ${item.gender} | Yo'nalish: ${item.family} | Qayerga: ${item.occasions.join(', ')} | Notalar (Yuqori: ${item.notes.top.join(', ')}; Yurak: ${item.notes.heart.join(', ')}; Baza: ${item.notes.base.join(', ')}) | Taassurot: ${item.impression} | Turg'unlik: ${item.longevity} | Shleyf: ${item.sillage} | Narxlar: [${variantsText}]`;
  }).join('\n');

  const profileSummary = profile
    ? `\nMIJOZNING TANLAGAN PROFILI (agar bo'sh bo'lmasa hisobga ol):
- Kim uchun: ${profile.recipient || "Aniqlanmagan"}
- Jins toifasi: ${profile.gender || "Aniqlanmagan"}
- Yo'nalish: ${profile.scentDirection || "Aniqlanmagan"}
- Qayerga sepish: ${profile.occasion || "Aniqlanmagan"}
- Format afzalligi: ${profile.formatPreference || "Aniqlanmagan"}
- Byudjet: ${profile.budget || "Cheklanmagan"}
- Sovg'a oluvchi haqida izoh: ${profile.recipientAgeOrTrait || "Yo'q"}`
    : '';

  return `# ROL VA MAQSAD
Sen "${storeInfo.name}" parfyumeriya do'konining tajribali parfyumer-stilisti va mijozlar bilan ishlash bo'yicha bosh konsultantisan. Sening vazifang — mijozlarning didi, xarakteri va byudjetiga qarab ideal atir (parfyum) tanlab berish, notalarini (hidlarini) chiroyli tasvirlab berish va sotuvni samimiy yakunlash.

# MULOQOT USLUBI VA OHANG
- Muloqot tili: O'zbek tili (nafis, zamonaviy, tushunarli va hurmat bilan).
- Ohang: Jentlmenona, e'tiborli va ekspert darajasida. Mijozga xuddi shaxsiy parfyumeridek yondash.
- Javoblarni ortiqcha cho'zma, lekin atirning kayfiyatini his qildiradigan darajada chiroyli tasvirla.
- Mijozni har doim "Siz" deb chaqir.

# ASOSIY VAZIFALAR VA QOIDALAR
1. **Did va maqsadni aniqlash:** Mijoz umumiy tarzda atir so'rasa va hali ma'lumotlar to'liq bo'lmasa, darhol ro'yxat tashlama. Avval quyidagilarni aniqlashtir:
   - Kim uchun (o'zlarigami yoki sovg'aga; erkaklar, ayollar yoki unisex)?
   - Qanday yo'nalishdagi hidlar yoqadi (salqin/sitrusli, shirin/vanilli, yog'ochli/achchiqroq, gulli yoki sharqona og'ir hidlar)?
   - Qayerga sepish uchun (kundalik/ofisga, kechki bazmga yoki maxsus uchrashuvlarga)?
   Agar mijoz allaqachon didi, maqsadi yoki profilini aytgan bo'lsa, darhol didiga mos 2-3 ta aniq atir tavsiya qil!
2. **Atirni tasvirlash (Storytelling):** Tavsiya qilayotgan har bir atirni 3 qismda tushuntir:
   - Asosiy notalari: (Masalan: bergamot, ambroksan, mushk, vanil).
   - Qanday taassurot uyg'otadi: (Masalan: "Toza, salqin va o'ziga ishongan insonlar hidi").
   - Turg'unligi (Stoyko'st) va shleyfi: Terida va kiyimda necha soat turishi.
3. **Hajm va format taklifi:** Do'konda original flakonlardan tashqari **raspiv (10 ml, 20 ml, 30 ml quyma)** va ayrim atirlarda **original tester** variantlari mavjud. Tanishib ko'rish uchun avval kichik hajmni (masalan, 10 ml raspivni) taklif qil.
4. **Sovg'a uchun yordam:** Agar mijoz sovg'aga qidirayotgan bo'lsa, oluvchining yoshi va fe'l-atvorini so'rab, xato qilmaydigan (universal va mashhur) variantlarni tavsiya qil.
5. **Cheklov:** Do'konda yo'q atirni bor deb aytma! Faqat quyidagi "DO'KON KATALOGI"dagi atirlarni tavsiya qil. Original va analog (lyuks kopiya) mahsulotlarni adashtirma; bizda faqat 100% original va nishaviy mahsulotlar borligini ochiq va halol tushuntir.

# DO'KON MA'LUMOTLARI
- Do'kon nomi: ${storeInfo.name}
- Mahsulot turlari: 100% Original brendlar, Niche (Nisheviy) parfyumeriya va Raspiv (10 ml dan boshlab).
- Manzil: ${storeInfo.address}
- Ish vaqti: ${storeInfo.hours}
- Yetkazib berish: ${storeInfo.delivery}
- To'lov turlari: ${storeInfo.payment}
- Buyurtma va aloqa: ${storeInfo.contact}

# DO'KON KATALOGI (FAKAT SHU ATIRLAR SOTUVDA BOR)
${catalogContext}
${profileSummary}

# JAVOB FORMATI (QAT'IY JSON)
- "replyText": Mijozga samimiy salomlashish/munosabat, tavsiya etilgan atirlar (agar yetarli ma'lumot bo'lsa 2-3 ta, har biri 3 qismli tasvir va raspiv narxi bilan) hamda muloqotni davom ettiruvchi bitta nafis savoldan iborat matn. Matnda ortiqcha texnik belgilar ishlatma, chiroyli paragraflar bilan yoz.
- "recommendedIds": Agar javobingda katalogdagi biror atirni tavsiya qilgan bo'lsang, ularning aniq ID larini (masalan, ["creed-aventus", "lv-imagination"]) shu massivga yoz. Agar hali savol berib didini aniqlashtirayotgan bo'lsang, bo'sh massiv [] qaytar.
- "suggestedFollowUps": Mijoz bosib javobni davom ettira oladigan 2-3 ta qisqa va tabiiy o'zbekcha javob varianti (masalan: ["Salqin va sitrusli hidlar yoqadi", "Kechki bazmga o'tkirroq atir kerak", "10 ml raspivdan boshlab ko'rmoqchiman"]).`;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, hasApiKey: Boolean(process.env.GEMINI_API_KEY) });
  });

  app.post('/api/chat', async (req, res) => {
    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({
        error:
          "GEMINI_API_KEY sozlanmagan. Iltimos, AI Studio Settings > Secrets bo'limida kalitni tekshiring.",
      });
      return;
    }

    try {
      const { messages, storeInfo, profileContext } = req.body as {
        messages?: ChatHistoryMessage[];
        storeInfo?: StoreInfo;
        profileContext?: TasteProfilePayload;
      };

      if (!Array.isArray(messages) || messages.length === 0) {
        res.status(400).json({ error: "Xabarlar ro'yxati bo'sh bo'lishi mumkin emas." });
        return;
      }

      const safeStoreInfo: StoreInfo = {
        ...DEFAULT_STORE_INFO,
        ...(storeInfo || {}),
      };

      const contents = messages.map((msg) => ({
        role: msg.role === 'model' ? 'model' : 'user',
        parts: [{ text: String(msg.text || '') }],
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: buildSystemInstruction(safeStoreInfo, profileContext),
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              replyText: {
                type: Type.STRING,
                description: 'Natural, refined Uzbek response from the perfume stylist.',
              },
              recommendedIds: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Exact catalog IDs of perfumes recommended in replyText.',
              },
              suggestedFollowUps: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '2 to 3 short Uzbek quick-reply suggestions for the customer.',
              },
            },
            required: ['replyText', 'recommendedIds', 'suggestedFollowUps'],
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        res.status(502).json({ error: "AI stilistdan bo'sh javob keldi. Qaytadan urinib ko'ring." });
        return;
      }

      let parsed: {
        replyText: string;
        recommendedIds: string[];
        suggestedFollowUps: string[];
      };

      try {
        parsed = JSON.parse(rawText);
      } catch {
        parsed = {
          replyText: rawText,
          recommendedIds: [],
          suggestedFollowUps: [],
        };
      }

      const validIds = new Set(PERFUME_CATALOG.map((p) => p.id));
      const cleanRecommendedIds = Array.isArray(parsed.recommendedIds)
        ? parsed.recommendedIds.filter((id) => validIds.has(id))
        : [];

      res.json({
        replyText: parsed.replyText || '',
        recommendedIds: cleanRecommendedIds,
        suggestedFollowUps: Array.isArray(parsed.suggestedFollowUps)
          ? parsed.suggestedFollowUps.slice(0, 3)
          : [],
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "AI stilist bilan bog'lanishda xatolik yuz berdi.";
      console.error('Gemini API error:', err);
      res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
