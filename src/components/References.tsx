import React, { useState } from 'react';
import { BookOpen, Check, Copy, ExternalLink, Landmark, Palette, ShieldCheck } from 'lucide-react';
import { MINERALS_DATA } from '../data/tilesData';
import type { Language } from '../types';

interface ReferencesProps {
  lang: Language;
  highContrast: boolean;
}

interface ReferenceEntry {
  id: string;
  category: 'book' | 'encyclopedia' | 'archive';
  citation: string;
  url?: string;
  scope: Record<Language, string>;
}

const REFERENCES_LIST: ReferenceEntry[] = [
  {
    id: 'arik-2000',
    category: 'book',
    citation:
      'Arık, R. (2000). Kubad Abad: Selçuklu Saray ve Çinileri. İstanbul: Türkiye İş Bankası Kültür Yayınları. (ISBN: 975-458-265-3)',
    scope: {
      tr: 'Kubadabad Sarayı kazıları, mimari plan, yıldız-haç çini kompozisyonları, figür ikonografisi (çift başlı kartal, siren/harpi, sfenks, insan yüzlü güneş, pars ve av kültürü).',
      en: 'Kubadabad Palace excavations, architectural plan, star-and-cross tile compositions, and figurative iconography (double-headed eagle, siren/harpy, sphinx, human-faced sun, leopard, and hunting culture).',
    },
  },
  {
    id: 'arik-arik-2007',
    category: 'book',
    citation:
      'Arık, R., & Arık, M. O. (2007). Anadolu Toprağının Hazinesi: Çini — Selçuklu ve Beylikler Çağı Çinileri. İstanbul: Kale Grubu Kültür Yayınları. (ISBN: 978-975-7953-09-8)',
    scope: {
      tr: 'Anadolu Selçuklu çini sanatının üslup özellikleri, geleneksel renk paleti ve Kubadabad çinilerinin sanat tarihindeki yeri.',
      en: 'Stylistic traits, traditional color palette, and the art-historical significance of Anatolian Seljuk and Kubadabad tiles.',
    },
  },
  {
    id: 'oney-1976',
    category: 'book',
    citation: 'Öney, G. (1976). Türk Çini Sanatı. İstanbul: Yapı ve Kredi Bankası Yayınları.',
    scope: {
      tr: 'Selçuklu çini sanatının gelişimi, geleneksel renk paleti (turkuaz, kobalt mavisi, patlıcan moru, siyah kontür) ve figürlü saray çinileri.',
      en: 'Development of Seljuk tile art, traditional color palette (turquoise, cobalt blue, aubergine purple, black contour), and figurative palace tiles.',
    },
  },
  {
    id: 'oney-1992',
    category: 'book',
    citation:
      'Öney, G. (1992). Anadolu Selçuklu Mimari Süslemesi ve El Sanatları (3. Baskı; ilk baskı 1978). Ankara: Türkiye İş Bankası Kültür Yayınları. (ISBN: 975-458-013-0)',
    scope: {
      tr: 'Anadolu Selçuklu ikonografisi, çift başlı kartal, hayat ağacı, sfenks, siren (harpi) ve doğa-hayvan figürlerinin stilizasyon ilkeleri.',
      en: 'Anatolian Seljuk iconography and stylization principles of the double-headed eagle, tree of life, sphinx, siren (harpy), and fauna motifs.',
    },
  },
  {
    id: 'mulayim-2001',
    category: 'encyclopedia',
    citation:
      'Mülâyim, S. (2001). Karatay Medresesi. Türkiye Diyanet Vakfı İslâm Ansiklopedisi (Cilt 24, ss. 475–476). İstanbul: TDV Yayınları.',
    url: 'https://islamansiklopedisi.org.tr/karatay-medresesi',
    scope: {
      tr: '1251 tarihli Karatay Medresesi’nin mimarisi, çini bezemeleri ve 1955’ten itibaren Çini Eserler Müzesi olarak işlevi.',
      en: 'Architecture and tilework of the 1251 Karatay Madrasa and its role as the Tile Works Museum since 1955.',
    },
  },
  {
    id: 'ugurlu-2002',
    category: 'encyclopedia',
    citation:
      'Uğurlu, K. (2002). Kubâdâbâd Sarayı. Türkiye Diyanet Vakfı İslâm Ansiklopedisi (Cilt 26, ss. 299–300). Ankara: TDV Yayınları.',
    url: 'https://islamansiklopedisi.org.tr/kubadabad-sarayi',
    scope: {
      tr: 'Kubadabad Sarayı’nın Beyşehir Gölü kıyısındaki konumu, I. Alâeddin Keykubad dönemi inşası (1226–1236) ve kazı tarihçesi.',
      en: 'Location of Kubadabad Palace on Lake Beyşehir, construction under Sultan Alaeddin Keykubad I (1226–1236), and excavation history.',
    },
  },
  {
    id: 'yetkin-1993',
    category: 'encyclopedia',
    citation:
      'Yetkin, Ş. (1993). Çini. Türkiye Diyanet Vakfı İslâm Ansiklopedisi (Cilt 8, ss. 329–335). İstanbul: TDV Yayınları.',
    url: 'https://islamansiklopedisi.org.tr/cini',
    scope: {
      tr: 'Türk-İslam çini terminolojisi, geleneksel renk paleti ve Anadolu Selçuklu yıldız-haç çini düzeni.',
      en: 'Turkic-Islamic tile terminology, traditional color palette, and Anatolian Seljuk star-and-cross tile layouts.',
    },
  },
  {
    id: 'meb-kok-degerler',
    category: 'archive',
    citation:
      'Millî Eğitim Bakanlığı (MEB). (2018). Görsel Sanatlar Dersi Öğretim Programı (İlkokul ve Ortaokul 1, 2, 3, 4, 5, 6, 7 ve 8. Sınıflar). Ankara: MEB Yayınları.',
    scope: {
      tr: 'On kök değer çerçevesi (adalet, dostluk, dürüstlük, öz denetim, sabır, saygı, sevgi, sorumluluk, vatanseverlik, yardımseverlik), öğrenme alanları (Kültürel Miras, Görsel İletişim ve Biçimlendirme, Sanat Eleştirisi ve Estetik) ve öğretmen rehberi pedagojisi.',
      en: 'Ten core values framework, visual arts learning areas (Cultural Heritage, Visual Communication & Shaping, Art Criticism & Aesthetics), and teacher guide pedagogy.',
    },
  },
  {
    id: 'mwnf-islamic',
    category: 'archive',
    citation:
      'Museum With No Frontiers (MWNF). (t.y.). Discover Islamic Art: Kubadabad Palace Star Tiles (Konya Karatay Museum Collection).',
    scope: {
      tr: 'Uluslararası müze veri tabanında Kubadabad çinilerinin katalog tanımları, tarihlendirmesi ve ikonografik kayıtları.',
      en: 'International museum database entries for catalog descriptions, dating, and iconographic records of Kubadabad tiles.',
    },
  },
  {
    id: 'ktb-karatay',
    category: 'archive',
    citation:
      'T.C. Kültür ve Turizm Bakanlığı. (t.y.). Konya Karatay Medresesi Çini Eserler Müzesi Koleksiyonu (Kubadabad Sarayı Çini Buluntuları, 13. yüzyıl).',
    scope: {
      tr: 'Projede yer alan Kubadabad Sarayı sekiz köşeli yıldız çinilerinin korunduğu ve sergilendiği resmî müze koleksiyonu.',
      en: 'Official museum collection housing and exhibiting the Kubadabad Palace eight-pointed star tiles featured in this project.',
    },
  },
  {
    id: 'unesco-2003-sokum',
    category: 'archive',
    citation:
      'UNESCO. (2003). Somut Olmayan Kültürel Mirasın Korunması Sözleşmesi (Paris, 17 Ekim 2003). Türkiye Cumhuriyeti 5448 Sayılı Onay Kanunu (Kabul: 19 Ocak 2006; Resmî Gazete: 21 Ocak 2006, Sayı: 26056).',
    scope: {
      tr: 'Projede benimsenen "somut eserden somut olmayan tarihe" yaklaşımı, kültürel belleğin kuşaktan kuşağa ve akran öğretimiyle yaşatılarak aktarılması ilkesi.',
      en: 'Conceptual foundation for the project’s tangible-to-intangible history approach and living transmission of cultural memory across generations and peers.',
    },
  },
];

export const References: React.FC<ReferencesProps> = ({ lang, highContrast }) => {
  const [copied, setCopied] = useState(false);

  const coreFacts = [
    {
      label: { tr: 'Saray ve Konum', en: 'Palace & Location' },
      value: {
        tr: 'Kubadabad Sarayı — Beyşehir Gölü güneybatı kıyısı, Konya',
        en: 'Kubadabad Palace — Southwestern shore of Lake Beyşehir, Konya',
      },
    },
    {
      label: { tr: 'Dönem ve Bânisi', en: 'Era & Patron' },
      value: {
        tr: '13. yüzyıl (1226–1236) — Anadolu Selçuklu Sultanı I. Alâeddin Keykubad',
        en: '13th Century (1226–1236) — Anatolian Seljuk Sultan Alaeddin Keykubad I',
      },
    },
    {
      label: { tr: 'Sergilendiği Müze', en: 'Current Museum' },
      value: {
        tr: 'Konya Karatay Medresesi Çini Eserler Müzesi (Medrese: 1251, Müze: 1955)',
        en: 'Konya Karatay Madrasa Tile Works Museum (Madrasa: 1251, Museum: 1955)',
      },
    },
    {
      label: { tr: 'Form ve Kompozisyon', en: 'Form & Composition' },
      value: {
        tr: '8 köşeli yıldız ve haç formlu figürlü saray duvar çinileri',
        en: '8-pointed star and cross figurative palace wall tiles',
      },
    },
  ];

  const groups: {
    id: 'book' | 'encyclopedia' | 'archive';
    title: Record<Language, string>;
  }[] = [
    {
      id: 'book',
      title: {
        tr: 'Temel Kitaplar ve Kazı Yayınları',
        en: 'Core Books & Excavation Publications',
      },
    },
    {
      id: 'encyclopedia',
      title: {
        tr: 'Ansiklopedi Maddeleri (TDV İslâm Ansiklopedisi)',
        en: 'Encyclopedia Articles (TDV Encyclopedia of Islam)',
      },
    },
    {
      id: 'archive',
      title: {
        tr: 'Müze, Uluslararası Sözleşme ve Program Kaynakları',
        en: 'Museum, International Convention & Curriculum Sources',
      },
    },
  ];

  const handleCopyApa = async () => {
    const text = REFERENCES_LIST.map((r) => (r.url ? `${r.citation} ${r.url}` : r.citation)).join(
      '\n\n'
    );
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="space-y-8">
      {/* Üst Başlık */}
      <div
        className={`border-b pb-5 flex flex-col md:flex-row md:items-end justify-between gap-4 ${
          highContrast ? 'border-yellow-800' : 'border-stone-300/70'
        }`}
      >
        <div>
          <span
            className={`text-xs uppercase tracking-[0.18em] font-semibold block mb-1 ${
              highContrast ? 'text-yellow-300' : 'text-teal-800'
            }`}
          >
            {lang === 'tr'
              ? 'Basamak VI • Bilimsel Doğrulama ve Kaynakça'
              : 'Step VI • Scientific Verification & References'}
          </span>
          <h2 className="text-3xl font-bold">
            {lang === 'tr' ? 'Kaynakça ve Bilimsel Dayanaklar' : 'Bibliography & Academic Sources'}
          </h2>
          <p className="text-sm opacity-75 mt-1 max-w-3xl">
            {lang === 'tr'
              ? 'Bu projede yer alan tarihsel, teknik ve ikonografik bilgiler; sanat tarihi, arkeoloji, arkeometri ve resmî müze yayınlarından doğrulanarak derlenmiştir.'
              : 'All historical, technical, and iconographic information in this project has been verified against art-history, archaeology, archaeometry, and official museum sources.'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopyApa}
          className={`px-4 py-2.5 rounded-lg border text-xs font-bold uppercase tracking-wider transition inline-flex items-center gap-2 shrink-0 ${
            highContrast
              ? 'border-yellow-400 text-yellow-300 hover:bg-yellow-400/15'
              : 'border-teal-800 bg-white text-teal-900 hover:bg-teal-50'
          }`}
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied
            ? lang === 'tr'
              ? 'APA Kaynakça Kopyalandı'
              : 'APA Citations Copied'
            : lang === 'tr'
            ? 'APA Kaynakçayı Kopyala'
            : 'Copy APA Citations'}
        </button>
      </div>

      {/* Bilimsel Metodoloji Notu (TÜBİTAK Şeffaflık İlkesi) */}
      <div
        className={`p-5 rounded-2xl border-l-4 flex items-start gap-3.5 ${
          highContrast
            ? 'bg-zinc-900 border-yellow-400'
            : 'bg-[#efeae0]/80 border-teal-800'
        }`}
      >
        <ShieldCheck
          className={`w-5 h-5 shrink-0 mt-0.5 ${
            highContrast ? 'text-yellow-300' : 'text-teal-800'
          }`}
        />
        <div className="space-y-1 text-xs sm:text-sm leading-relaxed">
          <h3 className="font-sans font-bold text-sm sm:text-base">
            {lang === 'tr'
              ? 'Bilimsel Doğruluk ve Eğitsel Anlatım Ayrımı'
              : 'Distinction Between Verified Facts & Educational Storytelling'}
          </h3>
          <p className="opacity-85">
            {lang === 'tr'
              ? 'Eser katalog açıklamaları, detay noktaları, üslup incelemeleri, renk paleti ve bilgi yarışması soruları yalnızca aşağıda belirtilen akademik kaynaklarla teyit edilmiş bilgilerden oluşur. Sergideki "Yıldızın Anlattığı" bölümü ise bu doğrulanmış bilimsel verilere dayanılarak öğrencilerin eserlerle empati kurması amacıyla hazırlanmış eğitsel bir yaratıcı anlatımdır.'
              : 'Artwork catalog descriptions, detail hotspots, stylization analyses, color palette notes, and quiz questions are strictly grounded in the academic sources listed below. The "Voice of the Star" quotes are creative educational narrations built on those verified facts to foster student empathy.'}
          </p>
        </div>
      </div>

      {/* Doğrulanmış Temel Tarihsel Künye */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Landmark
            className={`w-4 h-4 ${highContrast ? 'text-yellow-300' : 'text-teal-800'}`}
          />
          <h3 className="text-xl font-bold">
            {lang === 'tr' ? 'Doğrulanmış Tarihsel ve Teknik Çerçeve' : 'Verified Historical & Technical Frame'}
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {coreFacts.map((fact) => (
            <div
              key={fact.label.tr}
              className={`p-4 rounded-xl border ${
                highContrast ? 'bg-zinc-900 border-yellow-800' : 'bg-[#fcfaf5] border-[#e2dacb]'
              }`}
            >
              <span
                className={`text-[0.6875rem] font-bold uppercase tracking-wider block ${
                  highContrast ? 'text-yellow-300' : 'text-teal-800'
                }`}
              >
                {fact.label[lang]}
              </span>
              <p className="text-sm font-medium mt-1 leading-snug">{fact.value[lang]}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Geleneksel Kubadabad Çini Renk Paleti */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Palette
            className={`w-4 h-4 ${highContrast ? 'text-yellow-300' : 'text-teal-800'}`}
          />
          <h3 className="text-xl font-bold">
            {lang === 'tr'
              ? 'Geleneksel Kubadabad Çini Renk Paleti'
              : 'Traditional Kubadabad Tile Color Palette'}
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {MINERALS_DATA.map((mineral) => (
            <div
              key={mineral.id}
              className={`p-4 rounded-xl border flex items-start gap-3.5 ${
                highContrast ? 'bg-zinc-900 border-yellow-800' : 'bg-[#fcfaf5] border-[#e2dacb]'
              }`}
            >
              <span
                className="w-5 h-5 rounded-full shrink-0 mt-0.5 ring-2 ring-stone-400/40"
                style={{ backgroundColor: mineral.hex }}
                aria-hidden="true"
              />
              <div className="space-y-1 min-w-0">
                <div className="text-sm font-bold">{mineral.colorName[lang]}</div>
                <div
                  className={`text-xs font-semibold ${
                    highContrast ? 'text-yellow-300' : 'text-teal-800'
                  }`}
                >
                  {mineral.name[lang]}
                </div>
                <p className="text-xs opacity-80 leading-relaxed">{mineral.origin[lang]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Akademik Kaynakça Listesi */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <BookOpen
            className={`w-4 h-4 ${highContrast ? 'text-yellow-300' : 'text-teal-800'}`}
          />
          <h3 className="text-xl font-bold">
            {lang === 'tr' ? 'Akademik Kaynakça (APA 7)' : 'Academic Bibliography (APA 7)'}
          </h3>
        </div>

        {groups.map((group) => {
          const items = REFERENCES_LIST.filter((r) => r.category === group.id);
          return (
            <div key={group.id} className="space-y-3">
              <h4
                className={`font-sans text-xs font-bold uppercase tracking-[0.16em] ${
                  highContrast ? 'text-yellow-300' : 'text-teal-800'
                }`}
              >
                {group.title[lang]}
              </h4>

              <ol className="space-y-3">
                {items.map((entry) => (
                  <li
                    key={entry.id}
                    className={`p-4 sm:p-5 rounded-xl border space-y-1.5 ${
                      highContrast
                        ? 'bg-zinc-900 border-yellow-800'
                        : 'bg-[#fcfaf5] border-[#e2dacb]'
                    }`}
                  >
                    <p className="text-sm font-semibold leading-relaxed">{entry.citation}</p>
                    <p className="text-xs opacity-75 leading-relaxed">
                      <span className="font-semibold">
                        {lang === 'tr' ? 'Kullanım Kapsamı: ' : 'Scope in Project: '}
                      </span>
                      {entry.scope[lang]}
                    </p>
                    {entry.url && (
                      <a
                        href={entry.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 text-xs font-semibold underline underline-offset-4 pt-0.5 ${
                          highContrast
                            ? 'text-yellow-300 hover:text-yellow-100'
                            : 'text-teal-800 hover:text-teal-950'
                        }`}
                      >
                        {lang === 'tr' ? 'Resmî Maddeye Git' : 'Open Official Entry'}
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          );
        })}
      </div>
    </section>
  );
};
