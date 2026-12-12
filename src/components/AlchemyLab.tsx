import React, { useState } from 'react';
import { TILES_DATA } from '../data/tilesData';
import type { Language } from '../types';

interface AlchemyLabProps {
  lang: Language;
  highContrast: boolean;
  heybeIds: string[];
  glazedTileIds: string[];
  onMarkTileGlazed: (id: string) => void;
}

interface StylizationPoint {
  id: string;
  x: number;
  y: number;
  title: Record<Language, string>;
  natureReality: Record<Language, string>;
  artisticStylization: Record<Language, string>;
}

interface StylizationCase {
  id: string;
  tileId: string;
  techniqueBadge: Record<Language, string>;
  summary: Record<Language, string>;
  points: StylizationPoint[];
  challengeQuestion: Record<Language, string>;
  options: {
    id: string;
    label: Record<Language, string>;
    isCorrect: boolean;
    explanation: Record<Language, string>;
  }[];
}

const STYLIZATION_CASES: StylizationCase[] = [
  {
    id: 'case-kus',
    tileId: 'cennet-kusu',
    techniqueBadge: {
      tr: 'Bitkisel Kıvrımla Üsluplaştırma',
      en: 'Vegetal Scroll Stylization',
    },
    summary: {
      tr: 'Selçuklu nakkaşı doğadaki kuşu birebir kopyalamamış; kuyruk ve kanat tüylerini saray süslemelerindeki kıvrık dallara (rumi motifine) dönüştürerek yıldız çerçevesine uydurmuştur.',
      en: 'Instead of copying a bird literally, the Seljuk illuminator transformed its tail and wing feathers into swirling vegetal scrolls (rumi motifs) to fit the star frame.',
    },
    points: [
      {
        id: 'kus-1',
        x: 68,
        y: 62,
        title: {
          tr: '1. Kuyruk Tüylerinin Dal Kıvrımına Dönüşmesi',
          en: '1. Tail Feathers Becoming Branch Scrolls',
        },
        natureReality: {
          tr: 'Doğada kuşların kuyruk tüyleri düz ve birbirine paralel uzanır.',
          en: 'In nature, bird tail feathers grow straight and parallel.',
        },
        artisticStylization: {
          tr: 'Nakkaş, kuyruğu üçlü bir palmet yaprağı gibi kıvırarak sekiz köşeli yıldızın alt boşluğunu zarifçe doldurmuştur.',
          en: 'The artist curled the tail like a triple palmette leaf, gracefully filling the lower space of the 8-pointed star.',
        },
      },
      {
        id: 'kus-2',
        x: 42,
        y: 34,
        title: {
          tr: '2. Baş ve Boyun Hattının Ritmik S Eğrisi',
          en: '2. Rhythmic S-Curve of Head & Neck',
        },
        natureReality: {
          tr: 'Gerçek bir kuşun duruşu anlık ve değişken açılara sahiptir.',
          en: 'A real bird’s posture has sudden, irregular angles.',
        },
        artisticStylization: {
          tr: 'Sanatçı kuşun başını ve göğsünü kesintisiz bir "S" yayına oturtarak figüre sakin ve asil bir hareket kazandırmıştır.',
          en: 'The artist set the head and chest along a continuous "S" arc, giving the figure calm, noble motion.',
        },
      },
      {
        id: 'kus-3',
        x: 28,
        y: 52,
        title: {
          tr: '3. Kanat ve Zemin Arasındaki Boşluk Dengesi',
          en: '3. Space Balance Between Wing & Ground',
        },
        natureReality: {
          tr: 'Doğada kuşun çevresinde açık gökyüzü boşluğu bulunur.',
          en: 'In nature, open sky surrounds a bird.',
        },
        artisticStylization: {
          tr: 'Selçuklu sanatında "boşluk korkusu" (horror vacui) nedeniyle zemin, kuşun silüetini boğmayacak ince yaprak kıvrımlarıyla dengelenmiştir.',
          en: 'In Seljuk art, the background is balanced with delicate leaf scrolls that frame the bird without crowding its silhouette.',
        },
      },
    ],
    challengeQuestion: {
      tr: 'Bu eserde sanatçı kuşun kuyruğunu neden doğadaki gibi düz çizmek yerine kıvrımlı yapraklara benzetmiştir?',
      en: 'Why did the artist shape the bird’s tail like curling leaves instead of straight feathers?',
    },
    options: [
      {
        id: 'opt-1',
        label: {
          tr: 'Figürü sekiz köşeli yıldız formuna uyumlu hale getirmek ve bitkisel üslupla bütünleştirmek için',
          en: 'To harmonize the figure with the 8-pointed star frame and integrate vegetal ornament',
        },
        isCorrect: true,
        explanation: {
          tr: 'Doğru! Stilizasyon tam olarak budur: doğadaki varlığı kendi malzemesinin ve mimari çerçevesinin estetik kurallarına göre yeniden yorumlamak.',
          en: 'Correct! That is the essence of stylization: reinterpreting nature to harmonize with the material and architectural frame.',
        },
      },
      {
        id: 'opt-2',
        label: {
          tr: 'Gerçek kuşların nasıl göründüğünü hiç gözlemlemediği için',
          en: 'Because the artist had never observed real birds',
        },
        isCorrect: false,
        explanation: {
          tr: 'Tam tersine; Selçuklu ustaları doğayı çok iyi gözlemlemiş, ancak fotoğraf gibi kopyalamak yerine kendi sanat üsluplarını oluşturmuştur.',
          en: 'On the contrary, Seljuk masters observed nature closely, yet chose artistic interpretation over literal copying.',
        },
      },
    ],
  },
  {
    id: 'case-pars',
    tileId: 'tasmali-pars',
    techniqueBadge: {
      tr: 'Geometrik Ritmik Stilizasyon',
      en: 'Geometric Rhythmic Stylization',
    },
    summary: {
      tr: 'Doğadaki yırtıcı ve vahşi pars, Kubadabad çinisinde hem saray disiplinine (boynundaki tasma) hem de geometrik bir desen düzenine kavuşturularak üsluplaştırılmıştır.',
      en: 'In the Kubadabad tile, the wild leopard is stylized through both courtly discipline (its collar) and a rhythmic geometric spot pattern.',
    },
    points: [
      {
        id: 'pars-1',
        x: 52,
        y: 52,
        title: {
          tr: '1. Kürk Beneklerinin Geometrik Düzene Girmesi',
          en: '1. Geometric Ordering of Fur Spots',
        },
        natureReality: {
          tr: 'Doğadaki bir leoparın benekleri düzensiz ve farklı büyüklüklerdedir.',
          en: 'A wild leopard’s spots are irregular and vary in size.',
        },
        artisticStylization: {
          tr: 'Nakkaş, benekleri birbirine eşit aralıklı küçük çiçek rozetleri ve noktalar halinde sıralayarak kürkü ritmik bir dokuya dönüştürmüştür.',
          en: 'The illuminator arranged the spots into evenly spaced rosettes and dots, turning fur into a rhythmic pattern.',
        },
      },
      {
        id: 'pars-2',
        x: 36,
        y: 40,
        title: {
          tr: '2. Boyundaki Tasma: Doğadan Saray Sembolüne',
          en: '2. The Collar: From Nature to Court Symbol',
        },
        natureReality: {
          tr: 'Vahşi doğadaki pars özgür ve kontrolsüz bir yırtıcıdır.',
          en: 'In the wild, a leopard is an untamed predator.',
        },
        artisticStylization: {
          tr: 'Boynuna eklenen tasma detayıyla vahşi güç, sultanın hükmü altındaki evcilleşmiş kudrete dönüştürülmüştür.',
          en: 'By adding a collar, raw wilderness is transformed into tamed power under royal authority.',
        },
      },
      {
        id: 'pars-3',
        x: 72,
        y: 36,
        title: {
          tr: '3. Kuyruğun Sırt Üzerinde Kıvrılarak Denge Kurması',
          en: '3. Tail Curling Over the Back for Balance',
        },
        natureReality: {
          tr: 'Koşan veya yürüyen bir parsın kuyruğu çoğunlukla arkaya doğru uzanır.',
          en: 'A walking leopard’s tail usually trails behind.',
        },
        artisticStylization: {
          tr: 'Yıldızın dışına taşmaması için kuyruk sırtın üzerine doğru zarif bir yay çizerek kompozisyonun üst boşluğunu kapatır.',
          en: 'To stay within the star frame, the tail arches gracefully over the back, closing the upper composition.',
        },
      },
    ],
    challengeQuestion: {
      tr: 'Tasmalı Pars çinisinde sanatçının kürk beneklerini eşit aralıklı noktalara dönüştürmesi hangi sanat kavramına örnektir?',
      en: 'Turning irregular leopard spots into evenly spaced dots is an example of which art concept?',
    },
    options: [
      {
        id: 'opt-1',
        label: {
          tr: 'Stilizasyon (Doğadaki dokuyu sadeleştirip ritmik bir desene dönüştürme)',
          en: 'Stylization (Simplifying natural texture into a rhythmic pattern)',
        },
        isCorrect: true,
        explanation: {
          tr: 'Kesinlikle! Doğadaki karmaşık dokuların sanatçı eliyle sadeleştirilip ritmik desenlere dönüştürülmesi üsluplaştırmanın en güzel örneğidir.',
          en: 'Exactly! Simplifying complex natural textures into rhythmic decorative motifs is a hallmark of stylization.',
        },
      },
      {
        id: 'opt-2',
        label: {
          tr: 'Perspektif ve gölgeleme ile üç boyutlu derinlik verme',
          en: 'Creating 3D depth with perspective and shading',
        },
        isCorrect: false,
        explanation: {
          tr: 'Selçuklu çinilerinde ışık-gölge perspektifi yerine iki boyutlu yüzey estetiği ve çizgisel desen ritmi ön plandadır.',
          en: 'Seljuk tiles emphasize two-dimensional surface beauty and linear rhythm rather than 3D light-and-shadow perspective.',
        },
      },
    ],
  },
  {
    id: 'case-kartal',
    tileId: 'cift-basli-kartal',
    techniqueBadge: {
      tr: 'Simetrik ve Anıtsal Üsluplaştırma',
      en: 'Symmetrical & Monumental Stylization',
    },
    summary: {
      tr: 'Doğadaki tek başlı kartal, Selçuklu saray üslubunda mutlak eksen simetrisiyle çift başlı hale getirilmiş; tüyleri ve kanatları mimari bir arma düzenine kavuşturulmuştur.',
      en: 'The single-headed eagle of nature is reimagined with strict axial symmetry as a double-headed heraldic emblem with architectural wing patterns.',
    },
    points: [
      {
        id: 'kartal-1',
        x: 50,
        y: 28,
        title: {
          tr: '1. Eksensel Simetri ve İki Yöne Bakan Başlar',
          en: '1. Axial Symmetry & Dual Heads',
        },
        natureReality: {
          tr: 'Doğadaki kartal tek başlıdır ve asimetrik hareket eder.',
          en: 'A real eagle has one head and moves asymmetrically.',
        },
        artisticStylization: {
          tr: 'Sanatçı tam ortadan geçen dikey bir simetri ekseni kurarak doğu ve batıya hükmetme fikrini görsel bir dengeye dönüştürmüştür.',
          en: 'Establishing a vertical axis of symmetry, the artist translated sovereignty over East and West into visual balance.',
        },
      },
      {
        id: 'kartal-2',
        x: 26,
        y: 50,
        title: {
          tr: '2. Kanat Tüylerinin Yelpaze Formunda Düzenlenmesi',
          en: '2. Fan-Shaped Arrangement of Wing Feathers',
        },
        natureReality: {
          tr: 'Gerçek kartal kanatları katmanlı ve organik tüy yapısına sahiptir.',
          en: 'Real eagle wings have layered, organic plumage.',
        },
        artisticStylization: {
          tr: 'Kanatlar açılmış bir yelpaze gibi eşit dilimlere bölünerek sekiz köşeli yıldızın yan kollarına tam oturacak biçimde kurgulanmıştır.',
          en: 'The wings are divided into even fan-like segments tailored to fit the lateral points of the 8-pointed star.',
        },
      },
      {
        id: 'kartal-3',
        x: 50,
        y: 54,
        title: {
          tr: '3. Göğüs Üzerindeki Yazı ve Madalyon',
          en: '3. Inscription & Medallion on the Chest',
        },
        natureReality: {
          tr: 'Doğadaki bir kuşun göğsünde yalnızca tüy dokusu vardır.',
          en: 'A real bird’s chest has only plumage.',
        },
        artisticStylization: {
          tr: 'Nakkaş, figürün merkezine "Es-Sultan" yazısını yerleştirerek canlı figürü doğrudan devlet mührüne dönüştürmüştür.',
          en: 'The illuminator placed the inscription "Al-Sultan" at the chest, turning a living creature into a royal seal.',
        },
      },
    ],
    challengeQuestion: {
      tr: 'Çift Başlı Kartal çinisinde sanatçının sağ ve sol kanadı birbirinin ayna görüntüsü gibi çizmesi hangi kompozisyon ilkesidir?',
      en: 'Drawing the left and right wings as exact mirror images demonstrates which composition principle?',
    },
    options: [
      {
        id: 'opt-1',
        label: {
          tr: 'Simetrik Denge (Merkez eksene göre eşit ve anıtsal ağırlık dağılımı)',
          en: 'Symmetrical Balance (Equal, monumental weight distribution along a central axis)',
        },
        isCorrect: true,
        explanation: {
          tr: 'Harika! Simetrik denge, esere sarsılmaz bir güç, düzen ve resmiyet kazandırır; bu yüzden saray armalarında özellikle tercih edilir.',
          en: 'Spot on! Symmetrical balance gives an artwork stability, order, and formality, making it ideal for royal emblems.',
        },
      },
      {
        id: 'opt-2',
        label: {
          tr: 'Asimetrik ve dağınık kompozisyon',
          en: 'Asymmetrical and scattered composition',
        },
        isCorrect: false,
        explanation: {
          tr: 'Tam ortadan dikey bir çizgi çektiğimizde sağ ve sol yarının neredeyse birebir örtüştüğünü görürüz; bu güçlü bir simetrik dengedir.',
          en: 'If we draw a vertical line down the center, both halves mirror each other closely—a classic symmetrical balance.',
        },
      },
    ],
  },
  {
    id: 'case-at',
    tileId: 'kosan-at',
    techniqueBadge: {
      tr: 'Dinamik Hareket ve Hat Üslubu',
      en: 'Dynamic Motion & Linear Stylization',
    },
    summary: {
      tr: 'Koşan At çinisinde sanatçı simetri yerine çapraz (diyagonal) bir hareket çizgisi kullanmış; yele, kuyruk ve bacak kıvrımlarıyla hız duygusunu üsluplaştırmıştır.',
      en: 'In the Galloping Horse tile, the artist replaced symmetry with a diagonal line of action, stylizing mane, tail, and legs to convey speed.',
    },
    points: [
      {
        id: 'at-1',
        x: 34,
        y: 34,
        title: {
          tr: '1. Yele ve Boyun Eğrisinde Hareket Çizgisi',
          en: '1. Line of Action in Neck & Mane',
        },
        natureReality: {
          tr: 'Koşan bir atın yelesi rüzgârda dağınık biçimde savrulur.',
          en: 'A galloping horse’s mane blows wildly in the wind.',
        },
        artisticStylization: {
          tr: 'Sanatçı yele çizgilerini paralel taramalarla düzenleyerek hem hız yönünü göstermiş hem de boyun kaslarının gücünü vurgulamıştır.',
          en: 'The artist organized the mane into parallel strokes, indicating direction of speed while emphasizing neck strength.',
        },
      },
      {
        id: 'at-2',
        x: 56,
        y: 66,
        title: {
          tr: '2. Bacakların Yıldız Köşelerine Uyumlu Açılımı',
          en: '2. Legs Extending Toward Star Points',
        },
        natureReality: {
          tr: 'Dörtnala koşan atın bacakları yerle temas anlarında farklı açılar alır.',
          en: 'Galloping horse legs take varied angles at each stride.',
        },
        artisticStylization: {
          tr: 'Ön ve arka bacaklar yıldızın alt köşelerine doğru açılarak figüre havada süzülüyormuş gibi hafif ve ritmik bir adım kazandırır.',
          en: 'Front and hind legs extend toward the lower star points, giving the horse a buoyant, rhythmic stride.',
        },
      },
      {
        id: 'at-3',
        x: 72,
        y: 44,
        title: {
          tr: '3. Düğümlü Kuyruk Geleneği',
          en: '3. The Knotted Tail Tradition',
        },
        natureReality: {
          tr: 'Doğadaki atların kuyruğu serbestçe aşağı sarkar.',
          en: 'In nature, a horse’s tail hangs freely.',
        },
        artisticStylization: {
          tr: 'Türk sanatında savaş ve av atlarının kuyruğunun düğümlenmesi geleneği, nakkaş tarafından kıvrımlı bir süs motifine dönüştürülmüştür.',
          en: 'The Turkic tradition of knotting war and hunting horse tails is rendered by the illuminator as a graceful ornamental loop.',
        },
      },
    ],
    challengeQuestion: {
      tr: 'Koşan At çinisinde sanatçının figürü tam dikey yerine hafif çapraz yerleştirmesi esere nasıl bir duygu katmıştır?',
      en: 'Placing the horse slightly diagonally rather than strictly vertically gives the artwork what quality?',
    },
    options: [
      {
        id: 'opt-1',
        label: {
          tr: 'Dinamizm, hız ve canlılık duygusu',
          en: 'A sense of dynamism, speed, and vitality',
        },
        isCorrect: true,
        explanation: {
          tr: 'Doğru! Görsel sanatlarda dikey ve yatay çizgiler durağanlığı, çapraz (diyagonal) çizgiler ise hareket ve enerjiyi anlatır.',
          en: 'Right! In visual arts, vertical and horizontal lines convey stillness, whereas diagonal lines express motion and energy.',
        },
      },
      {
        id: 'opt-2',
        label: {
          tr: 'Hareketsizlik ve durağanlık duygusu',
          en: 'A feeling of stillness and immobility',
        },
        isCorrect: false,
        explanation: {
          tr: 'Durağanlık için Çift Başlı Kartal’daki gibi simetrik ve dikey eksenler kullanılır; Koşan At ise tamamen hareket üzerine kuruludur.',
          en: 'Stillness uses symmetrical vertical axes like the Double-Headed Eagle; the Galloping Horse is built entirely on motion.',
        },
      },
    ],
  },
];

export const AlchemyLab: React.FC<AlchemyLabProps> = ({
  lang,
  highContrast,
  onMarkTileGlazed,
}) => {
  const [selectedCaseId, setSelectedCaseId] = useState<string>(STYLIZATION_CASES[0].id);
  const [activePointId, setActivePointId] = useState<string>(
    STYLIZATION_CASES[0].points[0].id
  );
  const [stylizationLevel, setStylizationLevel] = useState<number>(100);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [completedCaseIds, setCompletedCaseIds] = useState<string[]>([]);

  const activeCase =
    STYLIZATION_CASES.find((c) => c.id === selectedCaseId) ?? STYLIZATION_CASES[0];
  const activeTile =
    TILES_DATA.find((t) => t.id === activeCase.tileId) ?? TILES_DATA[0];
  const activePoint =
    activeCase.points.find((p) => p.id === activePointId) ?? activeCase.points[0];

  const handleSelectCase = (caseItem: StylizationCase) => {
    setSelectedCaseId(caseItem.id);
    setActivePointId(caseItem.points[0].id);
    setSelectedOptionId(null);
    setStylizationLevel(100);
  };

  const handleAnswerSelect = (optionId: string, isCorrect: boolean) => {
    setSelectedOptionId(optionId);
    if (isCorrect) {
      setCompletedCaseIds((prev) =>
        prev.includes(activeCase.id) ? prev : [...prev, activeCase.id]
      );
      onMarkTileGlazed(activeCase.tileId);
    }
  };

  const normalizedRatio = stylizationLevel / 100;
  const imageStyle: React.CSSProperties = {
    filter: `grayscale(${(1 - normalizedRatio) * 0.85}) contrast(${
      0.85 + normalizedRatio * 0.18
    }) saturate(${0.3 + normalizedRatio * 0.75})`,
    transition: 'filter 0.25s ease',
  };

  const chosenOption = activeCase.options.find((o) => o.id === selectedOptionId) ?? null;

  return (
    <section className="space-y-8">
      {/* Üst Başlık ve İlerleme */}
      <div className="border-b border-stone-300/70 pb-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-[0.18em] text-teal-800 font-semibold block mb-1">
            {lang === 'tr'
              ? 'Bölüm I • Görsel Sanatlar Kavram Atölyesi'
              : 'Part I • Visual Arts Concept Studio'}
          </span>
          <h2 className="text-3xl font-bold">
            {lang === 'tr'
              ? 'Üslup ve Stilizasyon: Doğadan Sanata Soyutlama'
              : 'Style & Stylization: From Nature to Art'}
          </h2>
          <p className="text-sm opacity-75 mt-1 max-w-3xl">
            {lang === 'tr'
              ? 'Selçuklu nakkaşı doğadaki bir canlıyı fotoğraf gibi birebir çizmez; onu kendi sanat diline göre sadeleştirir, bitkisel kıvrımlarla süsler ve yıldız formuna uydurur.'
              : 'Seljuk illuminators never copied living creatures literally; they simplified forms, enriched them with vegetal curves, and harmonized them with the star frame.'}
          </p>
        </div>

        <div className="text-xs font-semibold opacity-75 shrink-0">
          {lang === 'tr'
            ? `Çözümlenen Üslup İncelemesi: ${completedCaseIds.length} / ${STYLIZATION_CASES.length}`
            : `Completed Style Analyses: ${completedCaseIds.length} / ${STYLIZATION_CASES.length}`}
        </div>
      </div>

      {/* 4 Eser Seçim Şeridi */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {STYLIZATION_CASES.map((item) => {
          const tile = TILES_DATA.find((t) => t.id === item.tileId) ?? TILES_DATA[0];
          const isSelected = item.id === activeCase.id;
          const isDone = completedCaseIds.includes(item.id);
          return (
            <button
              key={item.id}
              onClick={() => handleSelectCase(item)}
              className={`p-3 rounded-xl border text-left transition flex items-center gap-3 ${
                isSelected
                  ? highContrast
                    ? 'bg-yellow-400/15 border-yellow-400'
                    : 'bg-white border-stone-900 shadow-sm ring-1 ring-stone-900'
                  : highContrast
                  ? 'bg-zinc-900 border-yellow-800 hover:border-yellow-400'
                  : 'bg-[#fcfaf5] border-[#e2dacb] hover:border-stone-500'
              }`}
            >
              <img
                src={tile.image}
                alt={tile.title[lang]}
                className="w-12 h-12 object-contain shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold truncate">
                  {isDone ? '✓ ' : ''}
                  {tile.title[lang]}
                </div>
                <div className="text-[11px] opacity-65 truncate mt-0.5">
                  {item.techniqueBadge[lang]}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Ana İnceleme Alanı: Sol Gerçek Çini | Sağ Karşılaştırma Kartı (Tam Simetrik Yükseklik) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Sol Sütun: Gerçek Müze Çini Görseli ve Noktalar (5 birim) */}
        <div className="lg:col-span-5 flex flex-col items-center space-y-4">
          <div
            className={`relative w-full max-w-[380px] aspect-square flex items-center justify-center p-5 rounded-2xl border ${
              highContrast ? 'bg-zinc-900 border-yellow-700' : 'bg-[#fcfaf5] border-[#e2dacb]'
            }`}
          >
            <img
              src={activeTile.image}
              alt={activeTile.title[lang]}
              style={imageStyle}
              className="w-full h-full object-contain"
            />

            {activeCase.points.map((pt, idx) => {
              const isPtActive = pt.id === activePoint.id;
              return (
                <button
                  key={pt.id}
                  onClick={() => setActivePointId(pt.id)}
                  style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
                  title={pt.title[lang]}
                  className={`-translate-x-1/2 -translate-y-1/2 absolute w-7 h-7 rounded-full text-xs font-bold transition ${
                    isPtActive
                      ? 'bg-amber-700 text-white ring-4 ring-amber-700/25 scale-110'
                      : 'bg-stone-900/85 text-white hover:bg-teal-800'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          {/* Yalın Form -> Nakkaş Üslubu Karşılaştırma Çubuğu */}
          <div className="w-full max-w-[380px] space-y-1.5">
            <div className="flex justify-between text-[11px] font-semibold opacity-70">
              <span>{lang === 'tr' ? 'Yalın Gözlem Eskizi' : 'Plain Sketch View'}</span>
              <span>{lang === 'tr' ? 'Nakkaşın Sırlı Üslubu' : 'Illuminator’s Glazed Style'}</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={stylizationLevel}
              onChange={(e) => setStylizationLevel(Number(e.target.value))}
              className="w-full accent-teal-800 cursor-pointer"
            />
          </div>
        </div>

        {/* Sağ Sütun: Başlık, Üslup Özeti ve Doğadaki Gerçeklik vs Sanatçının Yorumu (7 birim) */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <span className="text-xs uppercase tracking-[0.16em] text-teal-800 font-semibold">
              {activeCase.techniqueBadge[lang]}
            </span>
            <h3 className="text-3xl font-bold mt-1">{activeTile.title[lang]}</h3>
            <p className="text-sm opacity-80 leading-relaxed mt-2">{activeCase.summary[lang]}</p>
          </div>

          {/* Seçili Noktanın Karşılaştırmalı Analizi */}
          <div
            className={`p-6 rounded-2xl border space-y-4 ${
              highContrast ? 'bg-zinc-900 border-yellow-600' : 'bg-[#fcfaf5] border-[#e2dacb]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-bold text-base">{activePoint.title[lang]}</h4>
              <div className="flex gap-1.5">
                {activeCase.points.map((pt, idx) => (
                  <button
                    key={pt.id}
                    onClick={() => setActivePointId(pt.id)}
                    className={`w-6 h-6 rounded text-xs font-bold border transition ${
                      pt.id === activePoint.id
                        ? 'bg-amber-700 text-white border-amber-700'
                        : 'border-stone-300 opacity-70 hover:opacity-100'
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-3 border-t border-stone-300/60 text-xs sm:text-sm">
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider opacity-60 block">
                  {lang === 'tr' ? 'Doğadaki Hali' : 'In Nature'}
                </span>
                <p className="leading-relaxed opacity-85">{activePoint.natureReality[lang]}</p>
              </div>

              <div className="space-y-1.5 sm:border-l sm:border-stone-300/60 sm:pl-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-teal-800 block">
                  {lang === 'tr' ? 'Nakkaşın Üsluplaştırması' : 'Artist’s Stylization'}
                </span>
                <p className="leading-relaxed font-medium">
                  {activePoint.artisticStylization[lang]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tam Genişlikte Dengeli Sanat Okuryazarlığı Değerlendirme Şeridi */}
      <div
        className={`p-6 rounded-2xl border space-y-4 ${
          highContrast ? 'bg-zinc-900 border-yellow-700' : 'bg-[#fcfaf5] border-[#e2dacb]'
        }`}
      >
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-800 block">
            {lang === 'tr' ? 'Sanat Okuryazarlığı Değerlendirmesi' : 'Art Literacy Check'}
          </span>
          <p className="text-sm sm:text-base font-semibold mt-0.5">
            {activeCase.challengeQuestion[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {activeCase.options.map((opt) => {
            const isChosen = selectedOptionId === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => handleAnswerSelect(opt.id, opt.isCorrect)}
                className={`p-4 rounded-xl border text-left text-xs sm:text-sm transition flex items-center ${
                  isChosen
                    ? opt.isCorrect
                      ? 'bg-teal-800/10 border-teal-800 font-semibold'
                      : 'bg-rose-900/10 border-rose-700'
                    : highContrast
                    ? 'bg-zinc-950 border-yellow-800 hover:border-yellow-400'
                    : 'bg-white border-[#e2dacb] hover:border-stone-500'
                }`}
              >
                {opt.label[lang]}
              </button>
            );
          })}
        </div>

        {chosenOption && (
          <div
            className={`p-3.5 border-l-2 text-xs sm:text-sm leading-relaxed ${
              chosenOption.isCorrect
                ? 'border-teal-800 bg-teal-900/5 text-teal-950'
                : 'border-amber-700 bg-amber-900/5 text-amber-950'
            }`}
          >
            {chosenOption.explanation[lang]}
          </div>
        )}
      </div>
    </section>
  );
};