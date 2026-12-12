export type GenderCategory = 'Erkaklar' | 'Ayollar' | 'Unisex';
export type ScentDirection =
  | 'Salqin & Sitrusli'
  | 'Shirin & Vanilli'
  | "Yog'ochli & Achchiq"
  | 'Gulli'
  | 'Sharqona & Ud';

export type FormatType = 'raspiv' | 'tester' | 'original';

export interface PerfumeVariant {
  id: string;
  label: string;
  volumeMl: number;
  type: FormatType;
  priceUzs: number;
  inStock: boolean;
}

export interface PerfumeItem {
  id: string;
  brand: string;
  name: string;
  concentration: string;
  collectionType: 'Niche' | 'Original';
  gender: GenderCategory;
  family: ScentDirection;
  occasions: string[];
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  impression: string;
  longevity: string;
  sillage: string;
  giftNote: string;
  image: string;
  variants: PerfumeVariant[];
}

export interface StoreInfo {
  name: string;
  address: string;
  hours: string;
  delivery: string;
  payment: string;
  contact: string;
}

export const DEFAULT_STORE_INFO: StoreInfo = {
  name: 'Aromé Toshkent',
  address: "Toshkent sh., Amir Temur shoh ko'chasi, 45-uy (Mo'ljal: Minor metro bekati)",
  hours: 'Har kuni 10:00 dan 22:00 gacha',
  delivery: 'Toshkent bo‘ylab 2 soat ichida (Yandex orqali), viloyatlarga BTS / Fargo pochta orqali 1–2 kunda',
  payment: 'Naqd, Click, Payme, Uzum Nasiya',
  contact: '+998 90 123 45 67 · @arome_toshkent',
};

export const PERFUME_CATALOG: PerfumeItem[] = [
  {
    id: 'creed-aventus',
    brand: 'Creed',
    name: 'Aventus',
    concentration: 'Eau de Parfum',
    collectionType: 'Niche',
    gender: 'Erkaklar',
    family: 'Salqin & Sitrusli',
    occasions: ['Kundalik / Ofis', 'Maxsus uchrashuv', "Sovg'a"],
    notes: {
      top: ['Bergamot', 'Qora smorodina', 'Ananas', 'Olma'],
      heart: ['Qayin yog‘ochi', 'Pachuli', 'Marokash yasmini'],
      base: ['Mushk', 'Eman moxi', 'Ambergis', 'Vanil'],
    },
    impression:
      "Toza, salqin, dadil va o'ziga ishongan yetakchi insonlar hidi.",
    longevity: 'Terida 8–10 soat, kiyimda 24 soatdan ortiq',
    sillage: "O'rtacha-kuchli, olijanob va esda qoluvchi shleyf",
    giftNote:
      "25–50 yoshdagi muvaffaqiyatli va didli erkaklar uchun xato qilmaydigan klassik sovg'a.",
    image: '/src/assets/images/perfume_citrus_aqua_1797089839267.jpg',
    variants: [
      { id: 'creed-aventus-10', label: '10 ml Raspiv', volumeMl: 10, type: 'raspiv', priceUzs: 360000, inStock: true },
      { id: 'creed-aventus-20', label: '20 ml Raspiv', volumeMl: 20, type: 'raspiv', priceUzs: 690000, inStock: true },
      { id: 'creed-aventus-30', label: '30 ml Raspiv', volumeMl: 30, type: 'raspiv', priceUzs: 990000, inStock: true },
      { id: 'creed-aventus-100-orig', label: '100 ml Original Flakon', volumeMl: 100, type: 'original', priceUzs: 3950000, inStock: true },
    ],
  },
  {
    id: 'mfk-baccarat-540',
    brand: 'Maison Francis Kurkdjian',
    name: 'Baccarat Rouge 540',
    concentration: 'Eau de Parfum',
    collectionType: 'Niche',
    gender: 'Unisex',
    family: 'Shirin & Vanilli',
    occasions: ['Kechki bazm', 'Maxsus uchrashuv', "Sovg'a"],
    notes: {
      top: ['Za‘faron (Shafran)', 'Yasmin guli'],
      heart: ['Embervud (Yog‘ochli anbar)', 'Ambergis'],
      base: ['Qarag‘ay smolasi', 'Oq kedr', 'Karamelga o‘xshash shirin iliqlik'],
    },
    impression:
      'Hashamatli, olovli-shirin va darhol e’tiborni tortadigan magnitik aura.',
    longevity: 'Terida 12+ soat, kiyimda bir necha kun saqlanadi',
    sillage: 'Juda kuchli, xonani to‘ldiruvchi billur shleyf',
    giftNote:
      'Hashamatli va zamonaviy did egalariga (ayollar ham, erkaklar ham sevib ishlatadi) ideal tanlov.',
    image: '/src/assets/images/perfume_oud_amber_1797089839071.jpg',
    variants: [
      { id: 'mfk-br540-10', label: '10 ml Raspiv', volumeMl: 10, type: 'raspiv', priceUzs: 340000, inStock: true },
      { id: 'mfk-br540-20', label: '20 ml Raspiv', volumeMl: 20, type: 'raspiv', priceUzs: 650000, inStock: true },
      { id: 'mfk-br540-30', label: '30 ml Raspiv', volumeMl: 30, type: 'raspiv', priceUzs: 940000, inStock: true },
      { id: 'mfk-br540-70-orig', label: '70 ml Original Flakon', volumeMl: 70, type: 'original', priceUzs: 3450000, inStock: true },
    ],
  },
  {
    id: 'lv-imagination',
    brand: 'Louis Vuitton',
    name: 'Imagination',
    concentration: 'Eau de Parfum',
    collectionType: 'Niche',
    gender: 'Unisex',
    family: 'Salqin & Sitrusli',
    occasions: ['Kundalik / Ofis', 'Maxsus uchrashuv', "Sovg'a"],
    notes: {
      top: ['Sitsiliya sitroni', 'Kalabriya bergamoti', 'Neroli'],
      heart: ['Seylon dolchini', 'Nigeriya zanjabili', 'Tunis nerolisi'],
      base: ['Xitoy qora choyi', 'Ambroksan', 'G‘ayok yog‘ochi'],
    },
    impression:
      'Musaffo tong havosi, qora choy va qimmatbaho sitruslarning nihoyatda ozoda uyg‘unligi.',
    longevity: 'Terida 9–11 soat, kiyimda 24 soatgacha',
    sillage: 'Toza, havodor va atrofdagilarga yoqimli shleyf',
    giftNote:
      'Issiq ob-havoda ham, ofisda ham charchatmaydigan, juda xavfsiz va obro‘li sovg‘a.',
    image: '/src/assets/images/perfume_citrus_aqua_1797089839267.jpg',
    variants: [
      { id: 'lv-imagination-10', label: '10 ml Raspiv', volumeMl: 10, type: 'raspiv', priceUzs: 410000, inStock: true },
      { id: 'lv-imagination-20', label: '20 ml Raspiv', volumeMl: 20, type: 'raspiv', priceUzs: 790000, inStock: true },
      { id: 'lv-imagination-30', label: '30 ml Raspiv', volumeMl: 30, type: 'raspiv', priceUzs: 1150000, inStock: true },
      { id: 'lv-imagination-100-orig', label: '100 ml Original Flakon', volumeMl: 100, type: 'original', priceUzs: 4650000, inStock: true },
    ],
  },
  {
    id: 'dior-sauvage-elixir',
    brand: 'Dior',
    name: 'Sauvage Elixir',
    concentration: 'Elixir',
    collectionType: 'Original',
    gender: 'Erkaklar',
    family: "Yog'ochli & Achchiq",
    occasions: ['Kechki bazm', 'Maxsus uchrashuv', "Sovg'a"],
    notes: {
      top: ['Dolchin', 'Muskat yong‘og‘i', 'Kardamon', 'Greypfrut'],
      heart: ['Fransuz lavandasi'],
      base: ['Qizilmiya (Lakritsa)', 'Sandal yog‘ochi', 'Ambra', 'Vetiver'],
    },
    impression:
      'Jiddiy, viqorli, kechki libos bilan uyg‘unlashadigan chuqur ziravorli joziba.',
    longevity: 'Terida 12–14 soat, kiyimda 2–3 kungacha',
    sillage: 'Juda zich va kuchli, atigi 1–2 sepish yetarli',
    giftNote:
      'Kuchli xarakterga ega erkaklar va kechki tadbirlar uchun mukammal tanlov.',
    image: '/src/assets/images/perfume_woody_spice_1797089840149.jpg',
    variants: [
      { id: 'sauvage-elixir-10', label: '10 ml Raspiv', volumeMl: 10, type: 'raspiv', priceUzs: 290000, inStock: true },
      { id: 'sauvage-elixir-20', label: '20 ml Raspiv', volumeMl: 20, type: 'raspiv', priceUzs: 560000, inStock: true },
      { id: 'sauvage-elixir-60-orig', label: '60 ml Original Flakon', volumeMl: 60, type: 'original', priceUzs: 2450000, inStock: true },
      { id: 'sauvage-elixir-60-test', label: '60 ml Original Tester', volumeMl: 60, type: 'tester', priceUzs: 2050000, inStock: true },
    ],
  },
  {
    id: 'tom-ford-oud-wood',
    brand: 'Tom Ford',
    name: 'Oud Wood',
    concentration: 'Eau de Parfum',
    collectionType: 'Niche',
    gender: 'Unisex',
    family: 'Sharqona & Ud',
    occasions: ['Kundalik / Ofis', 'Kechki bazm', "Sovg'a"],
    notes: {
      top: ['Kardamon', 'Pushti qalampir', 'Atirgul yog‘ochi'],
      heart: ['Noyob ud daraxti', 'Sandal yog‘ochi', 'Vetiver'],
      base: ['Tonka loviyasi', 'Vanil', 'Ambra'],
    },
    impression:
      'Tutunli emas, balki baxmaldek yumshoq, aristokratik va tinchlantiruvchi yog‘ochli hashamat.',
    longevity: 'Terida 7–9 soat, kiyimda 16+ soat',
    sillage: 'O‘rtacha, yaqin masofada juda nafis seziladigan shleyf',
    giftNote:
      'Jiddiy biznes uchrashuvlari va sokin hashamatni qadrlovchi insonlar uchun.',
    image: '/src/assets/images/perfume_woody_spice_1797089840149.jpg',
    variants: [
      { id: 'tf-oud-10', label: '10 ml Raspiv', volumeMl: 10, type: 'raspiv', priceUzs: 330000, inStock: true },
      { id: 'tf-oud-20', label: '20 ml Raspiv', volumeMl: 20, type: 'raspiv', priceUzs: 640000, inStock: true },
      { id: 'tf-oud-50-orig', label: '50 ml Original Flakon', volumeMl: 50, type: 'original', priceUzs: 2950000, inStock: true },
      { id: 'tf-oud-100-orig', label: '100 ml Original Flakon', volumeMl: 100, type: 'original', priceUzs: 4300000, inStock: true },
    ],
  },
  {
    id: 'ex-nihilo-fleur-narcotique',
    brand: 'Ex Nihilo',
    name: 'Fleur Narcotique',
    concentration: 'Eau de Parfum',
    collectionType: 'Niche',
    gender: 'Ayollar',
    family: 'Gulli',
    occasions: ['Kundalik / Ofis', 'Maxsus uchrashuv', "Sovg'a"],
    notes: {
      top: ['Lichi', 'Bergamot', 'Shaftoli'],
      heart: ['Pion guli', 'Apelsin guli', 'Yasmin'],
      base: ['Mushk', 'Mox', 'Yog‘ochli notalar'],
    },
    impression:
      'Shabnamli yangi gullar va shirali mevalarning nozik, maftunkor va zamonaviy nafasi.',
    longevity: 'Terida 8–10 soat, kiyimda 24 soatgacha',
    sillage: 'O‘rtacha-kuchli, ortingizdan mayin gul shabadasi qoldiradi',
    giftNote:
      'Yosh va o‘rta yoshdagi nafis ayollar uchun eng sevimli va ishonchli sovg‘a.',
    image: '/src/assets/images/perfume_floral_velvet_1797089839247.jpg',
    variants: [
      { id: 'fleur-10', label: '10 ml Raspiv', volumeMl: 10, type: 'raspiv', priceUzs: 295000, inStock: true },
      { id: 'fleur-20', label: '20 ml Raspiv', volumeMl: 20, type: 'raspiv', priceUzs: 570000, inStock: true },
      { id: 'fleur-30', label: '30 ml Raspiv', volumeMl: 30, type: 'raspiv', priceUzs: 830000, inStock: true },
      { id: 'fleur-100-orig', label: '100 ml Original Flakon', volumeMl: 100, type: 'original', priceUzs: 3490000, inStock: true },
    ],
  },
  {
    id: 'pdm-delina',
    brand: 'Parfums de Marly',
    name: 'Delina',
    concentration: 'Eau de Parfum',
    collectionType: 'Niche',
    gender: 'Ayollar',
    family: 'Gulli',
    occasions: ['Kechki bazm', 'Maxsus uchrashuv', "Sovg'a"],
    notes: {
      top: ['Lichi', 'Reven (Rhubarb)', 'Bergamot'],
      heart: ['Turk atirguli', 'Pion', 'Vanil'],
      base: ['Kashmeran', 'Oq mushk', 'Kedr'],
    },
    impression:
      'Qirollarga xos nozik Turk atirguli va mayin lichi uyg‘unligi — ayollik latofatining timsoli.',
    longevity: 'Terida 10–12 soat, kiyimda 2 kungacha',
    sillage: 'Kuchli, ipakdek mayin va juda jozibador shleyf',
    giftNote:
      'Bayramlar va maxsus kunlarda ayollar qalbini zabt etuvchi eng mashhur nishaviy sovg‘a.',
    image: '/src/assets/images/perfume_floral_velvet_1797089839247.jpg',
    variants: [
      { id: 'delina-10', label: '10 ml Raspiv', volumeMl: 10, type: 'raspiv', priceUzs: 310000, inStock: true },
      { id: 'delina-20', label: '20 ml Raspiv', volumeMl: 20, type: 'raspiv', priceUzs: 600000, inStock: true },
      { id: 'delina-75-orig', label: '75 ml Original Flakon', volumeMl: 75, type: 'original', priceUzs: 3250000, inStock: true },
      { id: 'delina-75-test', label: '75 ml Original Tester', volumeMl: 75, type: 'tester', priceUzs: 2690000, inStock: true },
    ],
  },
  {
    id: 'ysl-libre-intense',
    brand: 'Yves Saint Laurent',
    name: 'Libre Intense',
    concentration: 'Eau de Parfum Intense',
    collectionType: 'Original',
    gender: 'Ayollar',
    family: 'Shirin & Vanilli',
    occasions: ['Kechki bazm', 'Maxsus uchrashuv', "Sovg'a"],
    notes: {
      top: ['Mandarin', 'Bergamot', 'Fransuz lavandasi'],
      heart: ['Orxideya', 'Apelsin guli', 'Yasmin'],
      base: ['Madagaskar vanili', 'Tonka loviyasi', 'Ambergis'],
    },
    impression:
      'Iliq vanil va orxideya bilan boyitilgan, erkin va o‘ziga ishongan ayollar ifori.',
    longevity: 'Terida 9–11 soat, kiyimda 24+ soat',
    sillage: 'O‘rtacha-kuchli, iliq va jozibali kechki shleyf',
    giftNote:
      'Kechki uchrashuvlarni va iliq shirin-gulli hidlarni yoqtiradigan xonimlar uchun.',
    image: '/src/assets/images/perfume_oud_amber_1797089839071.jpg',
    variants: [
      { id: 'libre-10', label: '10 ml Raspiv', volumeMl: 10, type: 'raspiv', priceUzs: 195000, inStock: true },
      { id: 'libre-20', label: '20 ml Raspiv', volumeMl: 20, type: 'raspiv', priceUzs: 375000, inStock: true },
      { id: 'libre-90-orig', label: '90 ml Original Flakon', volumeMl: 90, type: 'original', priceUzs: 1890000, inStock: true },
      { id: 'libre-90-test', label: '90 ml Original Tester', volumeMl: 90, type: 'tester', priceUzs: 1550000, inStock: true },
    ],
  },
  {
    id: 'initio-side-effect',
    brand: 'Initio Parfums Privés',
    name: 'Side Effect',
    concentration: 'Eau de Parfum',
    collectionType: 'Niche',
    gender: 'Unisex',
    family: 'Sharqona & Ud',
    occasions: ['Kechki bazm', 'Maxsus uchrashuv'],
    notes: {
      top: ['Rom akkordi', 'Dolchin'],
      heart: ['Tamaki bargi', 'Za‘faron'],
      base: ['Madagaskar vanili', 'Sandal yog‘ochi', 'G‘edion'],
    },
    impression:
      'Sirli, issiq, baxmaldek chuqur — salqin kechalar va unutilmas uchrashuvlar uchun yaratilgan.',
    longevity: 'Terida 12 soatgacha, kiyimda bir necha kun',
    sillage: 'Kuchli va gipnoz qiluvchi shleyf',
    giftNote:
      'Noodatiy, quyuq va charmli-shirin sharqona hidlarni sevadigan bilarmonlar uchun.',
    image: '/src/assets/images/perfume_oud_amber_1797089839071.jpg',
    variants: [
      { id: 'side-effect-10', label: '10 ml Raspiv', volumeMl: 10, type: 'raspiv', priceUzs: 325000, inStock: true },
      { id: 'side-effect-20', label: '20 ml Raspiv', volumeMl: 20, type: 'raspiv', priceUzs: 620000, inStock: true },
      { id: 'side-effect-90-orig', label: '90 ml Original Flakon', volumeMl: 90, type: 'original', priceUzs: 3550000, inStock: true },
    ],
  },
];

export function formatUzs(amount: number): string {
  return new Intl.NumberFormat('uz-UZ').format(amount).replace(/,/g, ' ') + " so'm";
}
