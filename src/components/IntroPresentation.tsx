import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Flame,
  Layers,
  Sparkles,
  ZoomIn,
} from 'lucide-react';
import { TILES_DATA } from '../data/tilesData';
import { TileLightbox, type LightboxImageItem } from './TileLightbox';
import type { Language } from '../types';

const INTRO_GALLERY: LightboxImageItem[] = [
  {
    id: 'intro-kubadabad',
    image: '/images/intro/kubadabad-sarayi.jpg',
    title: { tr: 'Kubadabad Sarayı Kazı Alanı', en: 'Kubadabad Palace Site' },
    symbolTag: { tr: 'Beyşehir Gölü Kıyısı • Konya', en: 'Shore of Lake Beyşehir • Konya' },
  },
  {
    id: 'intro-karatay',
    image: '/images/intro/karatay-duvar-panosu.jpg',
    title: {
      tr: 'Yıldız ve Haç Geçmeli Çini Panosu',
      en: 'Interlocking Star & Cross Tile Panel',
    },
    symbolTag: {
      tr: 'Konya Karatay Medresesi Çini Eserler Müzesi',
      en: 'Konya Karatay Madrasa Tile Works Museum',
    },
  },
  {
    id: 'intro-at',
    image: '/images/intro/yildiz-renkler-at.jpg',
    title: { tr: 'Turkuaz Çerçeveli Koşan At Çinisi', en: 'Galloping Horse Star Tile' },
    symbolTag: {
      tr: 'Turkuaz • Kobalt Mavisi • Patlıcan Moru',
      en: 'Turquoise • Cobalt Blue • Aubergine Purple',
    },
  },
  {
    id: 'intro-kartal',
    image: '/images/intro/cift-basli-kartal-muze.jpg',
    title: { tr: 'Çift Başlı Kartal', en: 'Double-Headed Eagle' },
    symbolTag: { tr: 'Güç ve Koruyuculuk', en: 'Power & Protection' },
  },
  {
    id: 'intro-tavus',
    image: '/images/intro/tavus-kusu-muze.jpg',
    title: { tr: 'Tavus Kuşu', en: 'Peacock' },
    symbolTag: { tr: 'Bereket, İyilik ve Zarafet', en: 'Abundance, Goodness & Grace' },
  },
  {
    id: 'intro-hayat-agaci',
    image: '/images/intro/hayat-agaci-muze.jpg',
    title: { tr: 'Hayat Ağacı ve İki Kuş', en: 'Tree of Life & Twin Birds' },
    symbolTag: { tr: 'Bereket ve Sonsuz Hayat', en: 'Abundance & Eternal Life' },
  },
];

interface IntroPresentationProps {
  lang: Language;
  highContrast: boolean;
  onEnterExhibition: () => void;
}

const SLIDE_META: { id: string; shortLabel: Record<Language, string> }[] = [
  { id: 'kubadabad', shortLabel: { tr: '1. Kubadabad Sarayı', en: '1. Kubadabad Palace' } },
  { id: 'cini-nedir', shortLabel: { tr: '2. Çini Sanatı', en: '2. Tile Art' } },
  { id: 'yildizlar', shortLabel: { tr: '3. Sekiz Köşeli Yıldız', en: '3. 8-Pointed Stars' } },
  { id: 'renkler', shortLabel: { tr: '4. Üç Büyülü Renk', en: '4. Three Colors' } },
  { id: 'motifler', shortLabel: { tr: '5. Motiflerin Dili', en: '5. Language of Motifs' } },
  { id: 'sergiye-gecis', shortLabel: { tr: '6. Yıldızlı Sergi', en: '6. Star Exhibition' } },
];

export const IntroPresentation: React.FC<IntroPresentationProps> = ({
  lang,
  highContrast,
  onEnterExhibition,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<LightboxImageItem | null>(null);
  const totalSlides = SLIDE_META.length;
  const isFirst = slideIndex === 0;
  const isLast = slideIndex === totalSlides - 1;

  const openPhoto = (id: string) => {
    const found = INTRO_GALLERY.find((item) => item.id === id) ?? null;
    setLightboxItem(found);
  };

  const goPrev = () => setSlideIndex((i) => Math.max(0, i - 1));
  const goNext = () => {
    if (isLast) {
      onEnterExhibition();
    } else {
      setSlideIndex((i) => Math.min(totalSlides - 1, i + 1));
    }
  };

  useEffect(() => {
    if (lightboxItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight') {
        setSlideIndex((i) => Math.min(totalSlides - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        setSlideIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [totalSlides, lightboxItem]);

  const cardSurface = highContrast
    ? 'bg-zinc-900 border-yellow-700'
    : 'bg-[#fcfaf5] border-[#e2dacb]';

  const calloutSurface = highContrast
    ? 'bg-zinc-950 border-yellow-400 text-yellow-200'
    : 'bg-[#efeae0]/85 border-teal-800 text-stone-900';

  return (
    <section className="space-y-6">
      {/* Üst Başlık ve Konu Şeridi */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span
            className={`text-xs uppercase tracking-[0.2em] font-semibold block ${
              highContrast ? 'text-yellow-300' : 'text-teal-800'
            }`}
          >
            {lang === 'tr'
              ? 'Açılış Sunumu • Geçmişten Geleceğe Çini İzleri'
              : 'Opening Story • Tile Traces from Past to Future'}
          </span>
          <p className="text-xs opacity-70 mt-0.5">
            {lang === 'tr'
              ? `Konu ${slideIndex + 1} / ${totalSlides} — Slaytlar arasında ok tuşlarıyla da geçebilirsiniz`
              : `Topic ${slideIndex + 1} / ${totalSlides} — You can also use arrow keys to navigate`}
          </p>
        </div>

        <button
          type="button"
          onClick={onEnterExhibition}
          className={`self-start sm:self-auto px-3.5 py-1.5 rounded-lg border text-xs font-bold uppercase tracking-wider transition inline-flex items-center gap-1.5 ${
            highContrast
              ? 'border-yellow-400 text-yellow-300 hover:bg-yellow-400/15'
              : 'border-stone-400 bg-white text-stone-800 hover:border-teal-800 hover:text-teal-900'
          }`}
        >
          {lang === 'tr' ? 'Doğrudan Sergiye Geç' : 'Skip to Exhibition'}
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Konu Seçim Adımları */}
      <div className="flex flex-wrap items-center gap-2">
        {SLIDE_META.map((item, idx) => {
          const active = idx === slideIndex;
          const passed = idx < slideIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSlideIndex(idx)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                active
                  ? highContrast
                    ? 'bg-yellow-400 text-black border-yellow-400'
                    : 'bg-teal-800 text-white border-teal-800 shadow-sm'
                  : passed
                  ? highContrast
                    ? 'bg-zinc-900 border-yellow-700 text-yellow-200'
                    : 'bg-[#efeae0] border-[#d6cdbc] text-stone-800 hover:border-teal-800'
                  : highContrast
                  ? 'bg-zinc-950 border-yellow-900 text-yellow-200/70 hover:border-yellow-500'
                  : 'bg-[#fcfaf5] border-[#e2dacb] text-stone-600 hover:border-stone-500'
              }`}
            >
              {item.shortLabel[lang]}
            </button>
          );
        })}
      </div>

      {/* ANA SUNUM KARTI */}
      <div className={`p-6 sm:p-10 rounded-2xl border shadow-sm min-h-[460px] flex flex-col justify-between gap-8 ${cardSurface}`}>
        {/* SLAYT 1: Anadolu Selçuklu ve Kubadabad Sarayı */}
        {slideIndex === 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <span
                  className={`text-xs uppercase tracking-[0.18em] font-semibold block mb-1.5 ${
                    highContrast ? 'text-yellow-300' : 'text-teal-800'
                  }`}
                >
                  {lang === 'tr' ? 'Bölüm 1 • Tarih ve Mekân' : 'Part 1 • History & Place'}
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                  {lang === 'tr'
                    ? 'Anadolu Selçuklu ve Kubadabad Sarayı'
                    : 'Anatolian Seljuks & Kubadabad Palace'}
                </h2>
              </div>

              <p className="text-base sm:text-lg leading-relaxed opacity-90">
                {lang === 'tr'
                  ? 'Bundan yaklaşık 800 yıl önce yani 1200’lü yıllarda bu topraklarda Anadolu Selçuklu Devleti yaşıyordu. Onların Konya’daki Beyşehir Gölü kıyısında, manzarası harika bir yazlık sarayları vardı: Kubadabad Sarayı.'
                  : 'About 800 years ago, in the 1200s, the Anatolian Seljuk State flourished on these lands. On the scenic shore of Lake Beyşehir in Konya stood their magnificent summer palace: Kubadabad Palace.'}
              </p>

              <div className={`p-4 border-l-4 rounded-r-xl text-sm sm:text-base leading-relaxed ${calloutSurface}`}>
                {lang === 'tr'
                  ? 'O zamanlar kamera olmadığı için Selçuklular, duvarlarına bir resimli hikâye kitabı yapmış; kötülüklerden koruyan efsanevi canlıları ve doğadaki hayvanları bu parlak çinilere işlemişler.'
                  : 'Because there were no cameras back then, the Seljuks turned their palace walls into an illustrated storybook—depicting protective mythical creatures and Anatolian wildlife on gleaming tiles.'}
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => openPhoto('intro-kubadabad')}
                  className={`group relative block w-full rounded-2xl overflow-hidden border shadow-sm cursor-zoom-in ${
                    highContrast ? 'border-yellow-700 hover:border-yellow-400' : 'border-[#dfd7c6] hover:border-teal-800'
                  }`}
                >
                  <img
                    src="/images/intro/kubadabad-sarayi.jpg"
                    alt={
                      lang === 'tr'
                        ? 'Beyşehir Gölü kıyısındaki Kubadabad Sarayı kalıntıları'
                        : 'Kubadabad Palace ruins along Lake Beyşehir'
                    }
                    className="w-full aspect-[4/3] object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-stone-950/75 text-white text-[0.6875rem] font-semibold inline-flex items-center gap-1 backdrop-blur-xs">
                    <ZoomIn className="w-3.5 h-3.5" />
                    {lang === 'tr' ? 'Yakından İncele' : 'Zoom'}
                  </span>
                </button>
                <figcaption className="text-xs opacity-70 text-center">
                  {lang === 'tr'
                    ? 'Beyşehir Gölü kıyısındaki Kubadabad Sarayı kazı alanı (Konya)'
                    : 'Kubadabad Palace archaeological site on Lake Beyşehir (Konya)'}
                </figcaption>
              </figure>
            </div>
          </div>
        )}

        {/* SLAYT 2: Çini Sanatı Nedir? */}
        {slideIndex === 1 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <span
                  className={`text-xs uppercase tracking-[0.18em] font-semibold block mb-1.5 ${
                    highContrast ? 'text-yellow-300' : 'text-teal-800'
                  }`}
                >
                  {lang === 'tr' ? 'Bölüm 2 • Geleneksel Sanatımız' : 'Part 2 • Our Traditional Art'}
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                  {lang === 'tr' ? 'Çini Sanatı Nedir?' : 'What Is Tile Art?'}
                </h2>
              </div>

              <p className="text-base sm:text-lg leading-relaxed font-medium">
                {lang === 'tr'
                  ? 'Saray duvarlarını süsleyen bu sanat, bizim en köklü geleneksel Türk sanatlarımızdan biri olan Çini Sanatıdır!'
                  : 'This art adorning the palace walls is Tile Art (Çini)—one of our deepest-rooted traditional Turkish arts!'}
              </p>

              <div className="space-y-3 text-sm sm:text-base leading-relaxed opacity-90">
                <p>
                  <strong className={highContrast ? 'text-yellow-300' : 'text-teal-900'}>
                    {lang === 'tr'
                      ? 'Peki çini nasıl yapılır, neyden üretilir? '
                      : 'How is a tile made, and what is it made from? '}
                  </strong>
                  {lang === 'tr'
                    ? 'Temel ham maddesi doğadan aldığımız kil ve topraktır.'
                    : 'Its core raw material is natural clay and earth.'}
                </p>

                <p>
                  {lang === 'tr'
                    ? 'Ustalar bu kil ve toprağı şekillendirip fırında pişiriyor, sonra da üzerine harika desenler çiziyorlardı. Ama bu fırınlar evimizdeki kek pişirdiğimiz fırınlara hiç benzemez! Evdeki fırınlar en fazla 200–250 dereceye kadar ısınırken, çini fırınları tam 900–1000 dereceye kadar çıkar; yani lavlar kadar çok sıcaktır! Bu yüksek ısı sayesinde toprak taş gibi sağlamlaşır.'
                    : 'Artisans shaped this clay and fired it in kilns, then painted intricate motifs on it. Unlike home ovens that reach 200–250°C, tile kilns reach 900–1000°C—as hot as lava—turning earth as hard as stone.'}
                </p>

                <div className={`p-4 border-l-4 rounded-r-xl ${calloutSurface}`}>
                  {lang === 'tr'
                    ? 'Desenler çizildikten sonra sıra en sihirli dokunuşa gelir. Renklerin hiç solmaması ve yüzeyin cam gibi ışıl ışıl parlaması için üzerine şeffaf bir kaplama sürülüp tekrar o dev fırına verilir. Biz bu cam gibi parlak kaplamaya “Sır” diyoruz.'
                    : 'After the patterns are drawn comes the magical final step: a transparent coating is applied and fired again so the colors never fade and shine like glass. We call this glass-like shine “Sır” (Glaze).'}
                </div>
              </div>
            </div>

            {/* Sağ: 3 Aşamalı Görsel Süreç Kartları */}
            <div className="lg:col-span-5 space-y-3.5">
              {[
                {
                  icon: Layers,
                  step: '01',
                  title: { tr: 'Kil ve Toprak', en: 'Clay & Earth' },
                  desc: {
                    tr: 'Doğadan elde edilen kil ve toprak özenle şekillendirilerek yıldız çini hamuru hazırlanır.',
                    en: 'Natural clay and earth are shaped carefully into eight-pointed star tiles.',
                  },
                },
                {
                  icon: Flame,
                  step: '02',
                  title: { tr: '900–1000°C Çini Fırını', en: '900–1000°C Kiln' },
                  desc: {
                    tr: 'Lavlar kadar sıcak fırınlarda pişirilen toprak taş gibi dayanıklı hâle gelir ve üzerine desenler çizilir.',
                    en: 'Fired at lava-like temperatures, the clay hardens like stone and is painted with motifs.',
                  },
                },
                {
                  icon: Sparkles,
                  step: '03',
                  title: { tr: 'Cam Gibi Parlak “Sır”', en: 'Glass-Like “Glaze”' },
                  desc: {
                    tr: 'Şeffaf kaplama ile yeniden fırınlanan çinilerin renkleri 800 yıl boyunca solmadan parlar.',
                    en: 'A transparent glaze is fired over the art so its colors remain radiant for 800 years.',
                  },
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className={`p-4 rounded-xl border flex items-start gap-3.5 ${
                      highContrast
                        ? 'bg-zinc-950 border-yellow-800'
                        : 'bg-[#f6f3ec] border-[#e2dacb]'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        highContrast
                          ? 'bg-yellow-400 text-black'
                          : 'bg-teal-800 text-white'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-0.5">
                      <div className="text-sm font-bold">{item.title[lang]}</div>
                      <p className="text-xs leading-relaxed opacity-80">{item.desc[lang]}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* SLAYT 3: Karatay Medresesi ve 8 Köşeli Yıldızların Yapbozu */}
        {slideIndex === 2 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <span
                className={`text-xs uppercase tracking-[0.18em] font-semibold block ${
                  highContrast ? 'text-yellow-300' : 'text-teal-800'
                }`}
              >
                {lang === 'tr'
                  ? 'Bölüm 3 • Kubadabad Çinilerinin Özellikleri'
                  : 'Part 3 • Features of Kubadabad Tiles'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                {lang === 'tr'
                  ? 'Karatay Medresesi ve Sekiz Köşeli Yıldızlar'
                  : 'Karatay Museum & Eight-Pointed Stars'}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
              <div className="lg:col-span-6 space-y-4 text-sm sm:text-base leading-relaxed opacity-90">
                <p>
                  {lang === 'tr'
                    ? 'Kubadabad Sarayı’ndaki çiniler çok özeldir. Çünkü o dönemde bugünkü gibi kâğıt veya tuval üzerine resim yapmak yaygın değildi; resim sanatının yerini saray duvarlarındaki bu çiniler tutuyordu.'
                    : 'Kubadabad Palace tiles are extraordinary because painting on paper or canvas was not common back then—these wall tiles served as the paintings of their era.'}
                </p>
                <p>
                  {lang === 'tr'
                    ? 'Peki bu 800 yıllık hazineleri bugün görmek istesek nereye gitmeliyiz biliyor musunuz? Arkeologların kazılarla gün yüzüne çıkardığı bu muhteşem çiniler, günümüzde Konya’daki Karatay Medresesi Çini Eserler Müzesi’nde özenle korunuyor ve sergileniyor. Gelin şimdi o müzedeki çinilerin şifrelerini birlikte çözelim!'
                    : 'Where can we see these 800-year-old treasures today? Excavated by archaeologists, they are carefully preserved and exhibited at the Konya Karatay Madrasa Tile Works Museum. Let’s decode them together!'}
                </p>
                <div className={`p-4 border-l-4 rounded-r-xl space-y-1.5 ${calloutSurface}`}>
                  <p className="font-bold">
                    {lang === 'tr'
                      ? 'Görsele dikkatlice bakın bakalım, bu taşlar sizce neye benziyor?'
                      : 'Look closely at the photo—what shape do these tiles look like?'}
                  </p>
                  <p>
                    {lang === 'tr'
                      ? 'Tam olarak sekiz köşeli yıldız! Ustalar bu yıldızları ve aralarındaki parçaları tıpkı bir yapboz gibi birbirine geçecek şekilde yapmışlar. Duvara yan yana dizildiklerinde hiç boşluk kalmadan koca bir resmi tamamlıyorlar.'
                      : 'Precisely eight-pointed stars! Masters crafted these stars and interlocking cross tiles like a puzzle so that when placed on a wall, they form a seamless picture with no gaps.'}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6">
                <figure className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => openPhoto('intro-karatay')}
                    className={`group relative block w-full rounded-2xl overflow-hidden border shadow-sm cursor-zoom-in ${
                      highContrast ? 'border-yellow-700 hover:border-yellow-400' : 'border-[#dfd7c6] hover:border-teal-800'
                    }`}
                  >
                    <img
                      src="/images/intro/karatay-duvar-panosu.jpg"
                      alt={
                        lang === 'tr'
                          ? 'Konya Karatay Medresesi Çini Eserler Müzesi yıldız ve haç çini duvar panosu'
                          : 'Interlocking star and cross tile panel at Konya Karatay Museum'
                      }
                      className="w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-stone-950/75 text-white text-[0.6875rem] font-semibold inline-flex items-center gap-1 backdrop-blur-xs">
                      <ZoomIn className="w-3.5 h-3.5" />
                      {lang === 'tr' ? 'Yakından İncele' : 'Zoom'}
                    </span>
                  </button>
                  <figcaption className="text-xs opacity-70 text-center">
                    {lang === 'tr'
                      ? 'Konya Karatay Medresesi Çini Eserler Müzesi — Yıldız ve haç geçmeli duvar panosu'
                      : 'Konya Karatay Madrasa Tile Works Museum — Interlocking star-and-cross wall panel'}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        )}

        {/* SLAYT 4: Kubadabad'ın Üç Rengi */}
        {slideIndex === 3 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <span
                  className={`text-xs uppercase tracking-[0.18em] font-semibold block mb-1.5 ${
                    highContrast ? 'text-yellow-300' : 'text-teal-800'
                  }`}
                >
                  {lang === 'tr' ? 'Bölüm 4 • Renklerin Dünyası' : 'Part 4 • World of Colors'}
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                  {lang === 'tr'
                    ? 'Peki bu çiniler hangi renklerle boyanmış dersiniz?'
                    : 'Which Colors Were Used on These Tiles?'}
                </h2>
              </div>

              <p className="text-base sm:text-lg leading-relaxed opacity-90">
                {lang === 'tr'
                  ? 'Baktığınızda en çok üç rengi fark edersiniz: Gölün ve gökyüzünün rengi turkuaz, derin kobalt mavisi ve patlıcan moru.'
                  : 'Three signature colors stand out at first glance: turquoise of lake and sky, deep cobalt blue, and aubergine purple.'}
              </p>

              {/* 3 Büyük Renk Kartı */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  {
                    hex: '#0d9488',
                    name: { tr: 'Turkuaz', en: 'Turquoise' },
                    sub: { tr: 'Göl ve gökyüzü', en: 'Lake & sky' },
                  },
                  {
                    hex: '#1e3a8a',
                    name: { tr: 'Kobalt Mavisi', en: 'Cobalt Blue' },
                    sub: { tr: 'Derin lacivert', en: 'Deep royal blue' },
                  },
                  {
                    hex: '#581c87',
                    name: { tr: 'Patlıcan Moru', en: 'Aubergine' },
                    sub: { tr: 'Özgün saray tonu', en: 'Signature hue' },
                  },
                ].map((c) => (
                  <div
                    key={c.hex}
                    className={`p-3 rounded-xl border text-center space-y-1.5 ${
                      highContrast
                        ? 'bg-zinc-950 border-yellow-800'
                        : 'bg-white border-[#e2dacb]'
                    }`}
                  >
                    <span
                      className="w-8 h-8 rounded-full block mx-auto shadow-inner ring-2 ring-stone-300/60"
                      style={{ backgroundColor: c.hex }}
                    />
                    <div className="text-xs font-bold leading-tight">{c.name[lang]}</div>
                    <div className="text-[0.6875rem] opacity-65">{c.sub[lang]}</div>
                  </div>
                ))}
              </div>

              <p className="text-sm sm:text-base leading-relaxed opacity-85">
                {lang === 'tr'
                  ? 'Şimdi bu turkuaz ve mor yıldızların içine biraz daha yakından bakalım. Selçuklular doğayı ve canlıları çok sevdikleri için bu yıldızların içine hayvan, kuş ve doğa figürleri çizmişler.'
                  : 'Now let’s look even closer inside these turquoise and purple stars. Because the Seljuks deeply loved nature and living creatures, they filled these stars with animals, birds, and natural motifs.'}
              </p>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <figure className="w-full max-w-[400px] space-y-2.5">
                <button
                  type="button"
                  onClick={() => openPhoto('intro-at')}
                  className={`group relative block w-full rounded-2xl overflow-hidden border shadow-sm cursor-zoom-in ${
                    highContrast ? 'border-yellow-700 hover:border-yellow-400' : 'border-[#dfd7c6] hover:border-teal-800'
                  }`}
                >
                  <img
                    src="/images/intro/yildiz-renkler-at.jpg"
                    alt={
                      lang === 'tr'
                        ? 'Turkuaz çerçeveli sekiz köşeli yıldız çinide Koşan At figürü'
                        : 'Galloping Horse eight-pointed star tile with turquoise border'
                    }
                    className="w-full aspect-square object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-stone-950/75 text-white text-[0.6875rem] font-semibold inline-flex items-center gap-1 backdrop-blur-xs">
                    <ZoomIn className="w-3.5 h-3.5" />
                    {lang === 'tr' ? 'Yakından İncele' : 'Zoom'}
                  </span>
                </button>
                <figcaption className="text-xs opacity-70 text-center">
                  {lang === 'tr'
                    ? 'Turkuaz çerçeve içinde kobalt mavisi ve patlıcan moru detaylarıyla Koşan At çinisi'
                    : 'Galloping Horse star tile showcasing turquoise, cobalt blue, and aubergine purple'}
                </figcaption>
              </figure>
            </div>
          </div>
        )}

        {/* SLAYT 5: Motiflerin Dili ve Somut Olmayan Anlamları */}
        {slideIndex === 4 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <span
                className={`text-xs uppercase tracking-[0.18em] font-semibold block ${
                  highContrast ? 'text-yellow-300' : 'text-teal-800'
                }`}
              >
                {lang === 'tr'
                  ? 'Bölüm 5 • Motiflerin Dili ve Somut Olmayan Anlamı'
                  : 'Part 5 • Language of Motifs & Intangible Meaning'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                {lang === 'tr'
                  ? 'Her Figürün Bir Anlamı Var!'
                  : 'Every Figure Carries a Meaning!'}
              </h2>
              <p className="text-sm sm:text-base opacity-85 max-w-3xl">
                {lang === 'tr'
                  ? 'Bu hayvanlar ve ağaçlar sadece boş yerleri doldurmak için çizilmemiştir; hepsinin birer anlamı var!'
                  : 'These animals and trees were never drawn merely to fill empty space—each one carries a deeper cultural meaning!'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Çift Başlı Kartal */}
              <div
                className={`p-4 rounded-xl border space-y-3 ${
                  highContrast ? 'bg-zinc-950 border-yellow-800' : 'bg-white border-[#e2dacb]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => openPhoto('intro-kartal')}
                  className="group relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-stone-950 flex items-center justify-center cursor-zoom-in"
                >
                  <img
                    src="/images/intro/cift-basli-kartal-muze.jpg"
                    alt={lang === 'tr' ? 'Çift Başlı Kartal çinisi' : 'Double-Headed Eagle tile'}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2 right-2 p-1.5 rounded-full bg-stone-950/75 text-white">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </span>
                </button>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold">
                    {lang === 'tr' ? 'Çift Başlı Kartal' : 'Double-Headed Eagle'}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed opacity-85">
                    {lang === 'tr'
                      ? 'Bakın şu görseldeki çift başlı kartal, iki başıyla hem doğuyu hem batıyı gözler; yani gücü ve koruyuculuğu simgeler.'
                      : 'The double-headed eagle watches both East and West, symbolizing strength, vigilance, and protection.'}
                  </p>
                </div>
              </div>

              {/* Tavus Kuşu */}
              <div
                className={`p-4 rounded-xl border space-y-3 ${
                  highContrast ? 'bg-zinc-950 border-yellow-800' : 'bg-white border-[#e2dacb]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => openPhoto('intro-tavus')}
                  className="group relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-stone-900 flex items-center justify-center cursor-zoom-in"
                >
                  <img
                    src="/images/intro/tavus-kusu-muze.jpg"
                    alt={lang === 'tr' ? 'Tavus Kuşu çinisi' : 'Peacock tile'}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2 right-2 p-1.5 rounded-full bg-stone-950/75 text-white">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </span>
                </button>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold">
                    {lang === 'tr' ? 'Tavus Kuşu' : 'Peacock'}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed opacity-85">
                    {lang === 'tr'
                      ? 'Bu görselde yer alan tavus kuşu; bereketi, iyiliği, zarafeti ve sonsuz hayatı anlatır.'
                      : 'The peacock shown here symbolizes abundance, goodness, elegance, and eternal life.'}
                  </p>
                </div>
              </div>

              {/* Hayat Ağacı */}
              <div
                className={`p-4 rounded-xl border space-y-3 ${
                  highContrast ? 'bg-zinc-950 border-yellow-800' : 'bg-white border-[#e2dacb]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => openPhoto('intro-hayat-agaci')}
                  className="group relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-[#0018a8] flex items-center justify-center cursor-zoom-in"
                >
                  <img
                    src="/images/intro/hayat-agaci-muze.jpg"
                    alt={lang === 'tr' ? 'Hayat Ağacı çinisi' : 'Tree of Life tile'}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2 right-2 p-1.5 rounded-full bg-stone-950/75 text-white">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </span>
                </button>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold">
                    {lang === 'tr' ? 'Hayat Ağacı' : 'Tree of Life'}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed opacity-85">
                    {lang === 'tr'
                      ? 'Hayat ağacı ve iki yanındaki kuşlar ise doğanın bereketini, iyiliği ve sonsuz yaşam döngüsünü anlatır.'
                      : 'The Tree of Life flanked by twin birds tells of nature’s abundance, goodness, and the endless cycle of life.'}
                  </p>
                </div>
              </div>
            </div>

            <div className={`p-4 border-l-4 rounded-r-xl text-sm sm:text-base font-medium leading-relaxed ${calloutSurface}`}>
              {lang === 'tr'
                ? 'Demek ki Selçuklular çinilerini hem yaşamlarını anlatmak hem de kendilerini koruyan uğurlu bir güç olarak görüyorlardı!'
                : 'Thus, the Seljuks saw their tiles both as a way to narrate their lives and as an auspicious protective force!'}
            </div>
          </div>
        )}

        {/* SLAYT 6: Yıldızlı Sergiye Geçiş */}
        {slideIndex === 5 && (
          <div className="py-4 text-center space-y-7 flex flex-col items-center justify-center">
            <div className="space-y-2 max-w-2xl">
              <span
                className={`text-xs uppercase tracking-[0.2em] font-semibold block ${
                  highContrast ? 'text-yellow-300' : 'text-teal-800'
                }`}
              >
                {lang === 'tr' ? 'Şimdi Keşif Zamanı' : 'Time to Explore'}
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold leading-tight">
                {lang === 'tr'
                  ? 'Bunun gibi başka çini yıldızlara bakmak ister misiniz?'
                  : 'Would you like to explore more star tiles like these?'}
              </h2>
              <p className="text-base sm:text-lg opacity-85 pt-1">
                {lang === 'tr'
                  ? 'Siteden Yıldızlı Sergi’ye girip 10 Kubadabad yıldız çinisini yakından inceleyelim hadi!'
                  : 'Let’s step into the Star Exhibition and explore all 10 Kubadabad star tiles up close!'}
              </p>
            </div>

            {/* 10 Yıldız Çini Önizleme Şeridi */}
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2.5 w-full max-w-3xl">
              {TILES_DATA.map((tile) => (
                <div
                  key={tile.id}
                  className={`p-2 rounded-xl border flex items-center justify-center ${
                    highContrast
                      ? 'bg-zinc-950 border-yellow-800'
                      : 'bg-white border-[#e2dacb]'
                  }`}
                >
                  <img
                    src={tile.image}
                    alt={tile.title[lang]}
                    title={tile.title[lang]}
                    className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={onEnterExhibition}
              className={`px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-wider transition inline-flex items-center gap-2.5 shadow-sm ${
                highContrast
                  ? 'bg-yellow-400 text-black hover:bg-yellow-300'
                  : 'bg-teal-800 text-white hover:bg-teal-900'
              }`}
            >
              {lang === 'tr' ? 'Yıldızlı Sergiye Gir' : 'Enter the Star Exhibition'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* ALT GEZİNME ÇUBUĞU: ÖNCEKİ / NOKTALAR / SONRAKİ */}
        <div
          className={`pt-6 border-t flex items-center justify-between gap-4 ${
            highContrast ? 'border-yellow-800' : 'border-stone-300/70'
          }`}
        >
          <button
            type="button"
            disabled={isFirst}
            onClick={goPrev}
            className={`px-4 sm:px-5 py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition inline-flex items-center gap-1.5 disabled:opacity-35 disabled:cursor-not-allowed ${
              highContrast
                ? 'border-yellow-500 text-yellow-300 hover:bg-yellow-400/15'
                : 'border-stone-400 bg-white text-stone-800 hover:border-stone-800'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            {lang === 'tr' ? 'Önceki' : 'Previous'}
          </button>

          {/* İlerleme Noktaları */}
          <div className="flex items-center gap-2" aria-hidden="true">
            {SLIDE_META.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                tabIndex={-1}
                onClick={() => setSlideIndex(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  idx === slideIndex
                    ? highContrast
                      ? 'w-7 bg-yellow-400'
                      : 'w-7 bg-teal-800'
                    : highContrast
                    ? 'w-2.5 bg-yellow-800 hover:bg-yellow-600'
                    : 'w-2.5 bg-stone-300 hover:bg-stone-500'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition inline-flex items-center gap-1.5 ${
              highContrast
                ? 'bg-yellow-400 text-black hover:bg-yellow-300'
                : 'bg-teal-800 text-white hover:bg-teal-900'
            }`}
          >
            {isLast
              ? lang === 'tr'
                ? 'Yıldızlı Sergiye Gir'
                : 'Enter Exhibition'
              : lang === 'tr'
              ? 'Sonraki'
              : 'Next'}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
      {lightboxItem && (
        <TileLightbox
          tile={lightboxItem}
          tiles={INTRO_GALLERY}
          lang={lang}
          highContrast={highContrast}
          onSelectTile={setLightboxItem}
          onClose={() => setLightboxItem(null)}
        />
      )}
    </section>
  );
};
