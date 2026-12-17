import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { TILES_DATA, MINERALS_DATA } from '../data/tilesData';
import { TileLightbox } from './TileLightbox';
import type { Language, TileCategory, TileHotspot, TileItem } from '../types';

interface GalleryProps {
  lang: Language;
  highContrast: boolean;
  selectedTile: TileItem;
  setSelectedTile: (tile: TileItem) => void;
  heybeIds: string[];
  toggleHeybe: (id: string) => void;
  onNextStep: () => void;
}

export const Gallery: React.FC<GalleryProps> = ({
  lang,
  highContrast,
  selectedTile,
  setSelectedTile,
  heybeIds,
  toggleHeybe,
  onNextStep,
}) => {
  const [filter, setFilter] = useState<'all' | TileCategory>('all');
  const [activeHotspot, setActiveHotspot] = useState<TileHotspot | null>(
    selectedTile.hotspots[0] ?? null
  );
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const handleSelectTile = (tile: TileItem) => {
    setSelectedTile(tile);
    setActiveHotspot(tile.hotspots[0] ?? null);
  };

  const categories: { id: 'all' | TileCategory; label: Record<Language, string> }[] = [
    { id: 'all', label: { tr: 'Tüm Eserler (10)', en: 'All Works (10)' } },
    { id: 'saray', label: { tr: 'Saray ve Kudret', en: 'Palace & Power' } },
    { id: 'mitoloji', label: { tr: 'Mitoloji', en: 'Mythology' } },
    { id: 'doga', label: { tr: 'Anadolu Doğası', en: 'Anatolian Nature' } },
  ];

  const filteredTiles =
    filter === 'all' ? TILES_DATA : TILES_DATA.filter((t) => t.category === filter);

  const activeAudio = selectedTile.audioUrl?.[lang];
  const isInHeybe = heybeIds.includes(selectedTile.id);

  return (
    <section className="space-y-8">
      {/* Somut Eserden Somut Olmayan Tarihe Giriş Şeridi */}
      <div
        className={`p-4 sm:p-5 rounded-2xl border-l-4 space-y-1 ${
          highContrast
            ? 'bg-zinc-900 border-yellow-400'
            : 'bg-[#efeae0]/85 border-teal-800'
        }`}
      >
        <span
          className={`text-[0.6875rem] uppercase tracking-[0.18em] font-bold block ${
            highContrast ? 'text-yellow-300' : 'text-teal-800'
          }`}
        >
          {lang === 'tr'
            ? 'Somut Eserden Somut Olmayan Tarihe • Kültürel Bellek ve Değerler'
            : 'From Tangible Artifact to Intangible History • Cultural Memory & Values'}
        </span>
        <p className="text-xs sm:text-sm leading-relaxed opacity-85">
          {lang === 'tr'
            ? 'Kubadabad Sarayı’nın sekiz köşeli yıldız çinileri müzede korunan somut tarihî eserlerdir; bu çinilere işlenen 13. yüzyıl dünya görüşü, simge dili, adalet, saygı, sadakat ve doğa sevgisi gibi insani değerler ise bugün de günlük yaşamda yaşattığımız somut olmayan tarihî mirasımızdır.'
            : 'The eight-pointed star tiles of Kubadabad Palace are tangible museum artifacts; the 13th-century worldview, symbolic language, and human values—justice, respect, loyalty, and harmony with nature—encoded within them form our living intangible historical heritage.'}
        </p>
      </div>

      {/* Üst Filtre ve Heybe Özeti */}
      <div
        className={`flex flex-wrap items-center justify-between gap-4 border-b pb-4 ${
          highContrast ? 'border-yellow-800' : 'border-stone-300/70'
        }`}
      >
        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`pb-1 border-b-2 transition ${
                filter === cat.id
                  ? highContrast
                    ? 'border-yellow-400 text-yellow-300'
                    : 'border-teal-800 text-teal-900'
                  : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              {cat.label[lang]}
            </button>
          ))}
        </div>

        <div className="text-xs opacity-80 font-medium">
          {lang === 'tr'
            ? `Heybeme Seçilen Eserler: ${heybeIds.length} / 10 (Atölyeye taşınacak)`
            : `Selected in Saddlebag: ${heybeIds.length} / 10 (Carried to Studio)`}
        </div>
      </div>

      {/* 10 Yıldız Çini Vitrin Şeridi */}
      <div className="grid grid-cols-5 sm:grid-cols-10 gap-3">
        {filteredTiles.map((tile) => {
          const isSelected = tile.id === selectedTile.id;
          const isSaved = heybeIds.includes(tile.id);
          const hasAudio = Boolean(tile.audioUrl?.[lang]);
          return (
            <button
              key={tile.id}
              onClick={() => handleSelectTile(tile)}
              className={`group flex flex-col items-center text-center p-2 rounded-lg transition ${
                isSelected
                  ? highContrast
                    ? 'bg-yellow-400/15 ring-1 ring-yellow-400'
                    : 'bg-white shadow-sm ring-1 ring-stone-300'
                  : 'opacity-70 hover:opacity-100'
              }`}
            >
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center">
                <img
                  src={tile.image}
                  alt={tile.title[lang]}
                  className="w-full h-full object-contain transition-transform group-hover:scale-105"
                />
                {isSaved && (
                  <span
                    className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-600 ring-2 ring-white"
                    title={lang === 'tr' ? 'Heybemde' : 'In Bag'}
                  />
                )}
                {hasAudio && (
                  <span
                    className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center shadow-xs ${
                      highContrast
                        ? 'bg-yellow-400 text-black'
                        : 'bg-teal-800 text-white'
                    }`}
                    title={lang === 'tr' ? 'Sesli anlatım mevcut' : 'Audio narration available'}
                  >
                    <Volume2 className="w-2.5 h-2.5" />
                  </span>
                )}
              </div>
              <span className="text-[0.6875rem] font-medium leading-tight mt-2 line-clamp-2">
                {tile.title[lang]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Ana Katalog Sayfası */}
      <div
        className={`grid grid-cols-1 md:grid-cols-12 gap-10 items-start pt-4 border-t ${
          highContrast ? 'border-yellow-800/80' : 'border-stone-300/60'
        }`}
      >
        {/* Sol Sütun: Büyük Yıldız Çini Sahnesi */}
        <div className="md:col-span-6 flex flex-col items-center">
          <div
            onClick={() => setIsLightboxOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsLightboxOpen(true);
              }
            }}
            aria-label={
              lang === 'tr'
                ? `${selectedTile.title[lang]} görselini büyük ekranda incele`
                : `Inspect ${selectedTile.title[lang]} in full view`
            }
            className={`group relative w-full max-w-[460px] aspect-square flex items-center justify-center p-5 rounded-2xl border overflow-hidden cursor-zoom-in transition ${
              highContrast
                ? 'bg-zinc-900 border-yellow-700 hover:border-yellow-400'
                : 'bg-[#fcfaf5] border-[#e2dacb] hover:border-stone-400'
            }`}
          >
            <img
              src={selectedTile.image}
              alt={selectedTile.title[lang]}
              width={500}
              height={500}
              className="w-full h-full object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-[1.02]"
            />

            {selectedTile.hotspots.map((spot, idx) => {
              const isSpotActive = activeHotspot?.id === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveHotspot(spot);
                  }}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  title={spot.label[lang]}
                  className={`-translate-x-1/2 -translate-y-1/2 absolute w-7 h-7 rounded-full text-xs font-bold transition ${
                    isSpotActive
                      ? highContrast
                        ? 'bg-yellow-400 text-black ring-4 ring-yellow-400/35 scale-110'
                        : 'bg-amber-700 text-white ring-4 ring-amber-700/25 scale-110'
                      : highContrast
                      ? 'bg-zinc-950/90 text-yellow-300 border border-yellow-400 hover:bg-yellow-400 hover:text-black'
                      : 'bg-stone-900/80 text-white hover:bg-teal-800'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 mt-3.5 text-xs opacity-75">
            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              className="underline underline-offset-4 hover:opacity-100 font-medium"
            >
              {lang === 'tr' ? 'Yakından İncele' : 'Inspect Closely'}
            </button>
            <span>•</span>
            <span>
              {lang === 'tr' ? 'Detay için numaralara dokunun' : 'Tap numbers for details'}
            </span>
          </div>
        </div>

        {/* Sağ Sütun: Katalog Metni ve Hikâye */}
        <div className="md:col-span-6 space-y-6">
          <div>
            <div className="flex items-center justify-between gap-4">
              <span
                className={`text-xs uppercase tracking-[0.18em] font-semibold ${
                  highContrast ? 'text-yellow-300' : 'text-teal-800'
                }`}
              >
                {selectedTile.symbolTag[lang]}
              </span>

              <button
                onClick={() => toggleHeybe(selectedTile.id)}
                className={`text-xs font-semibold px-3 py-1 rounded border transition ${
                  isInHeybe
                    ? highContrast
                      ? 'bg-yellow-400 text-black border-yellow-400'
                      : 'bg-amber-700 text-white border-amber-700'
                    : highContrast
                    ? 'border-yellow-400 text-yellow-200 hover:bg-yellow-400/15'
                    : 'border-stone-400 hover:border-stone-800'
                }`}
              >
                {isInHeybe
                  ? lang === 'tr'
                    ? '✓ Heybeme Eklendi'
                    : '✓ Added to Bag'
                  : lang === 'tr'
                  ? '+ Heybeme Ekle'
                  : '+ Add to Bag'}
              </button>
            </div>

            <h2 className="text-4xl font-bold mt-1.5">{selectedTile.title[lang]}</h2>
            <p className="text-sm opacity-80 leading-relaxed mt-2">
              {selectedTile.shortDesc[lang]}
            </p>
          </div>

          {activeHotspot && (
            <div
              className={`py-3.5 px-4 border-l-2 ${
                highContrast
                  ? 'border-yellow-400 bg-zinc-900'
                  : 'border-amber-700 bg-[#efeae0]/70'
              }`}
            >
              <div className="text-xs font-bold uppercase tracking-wider opacity-75 mb-1">
                {activeHotspot.label[lang]}
              </div>
              <p className="text-sm leading-relaxed">{activeHotspot.detail[lang]}</p>
            </div>
          )}

          {/* Somut Olmayan Tarih ve Değer Okuması */}
          <div
            className={`p-4 rounded-xl border space-y-2 ${
              highContrast
                ? 'bg-zinc-900 border-yellow-700'
                : 'bg-[#fcfaf5] border-[#dfd6c5]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`text-[0.6875rem] font-bold uppercase tracking-[0.16em] ${
                  highContrast ? 'text-yellow-300' : 'text-teal-800'
                }`}
              >
                {lang === 'tr'
                  ? 'Somut Olmayan Tarih ve Değer Okuması'
                  : 'Intangible History & Value Reading'}
              </span>
              <span
                className={`text-[0.6875rem] font-semibold px-2.5 py-0.5 rounded-full border ${
                  highContrast
                    ? 'border-yellow-400 bg-yellow-400/15 text-yellow-200'
                    : 'border-teal-800/30 bg-teal-800/10 text-teal-900'
                }`}
              >
                {selectedTile.intangibleHeritage.coreValue[lang]}
              </span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed opacity-85">
              {selectedTile.intangibleHeritage.historicalMemory[lang]}
            </p>
          </div>

          <div className="space-y-2.5 pt-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-[0.16em] opacity-60 font-semibold inline-flex items-center gap-1.5">
                {activeAudio && (
                  <Volume2
                    className={`w-3.5 h-3.5 ${highContrast ? 'text-yellow-300' : 'text-teal-800'}`}
                  />
                )}
                {lang === 'tr' ? 'Yıldızın Anlattığı' : 'Voice of the Star'}
              </span>
              {activeAudio ? (
                <audio
                  key={activeAudio}
                  controls
                  preload="metadata"
                  className="h-9 max-w-full"
                >
                  <source src={activeAudio} type="audio/mp4" />
                </audio>
              ) : (
                <span className="text-xs opacity-50 italic">
                  {lang === 'tr' ? 'Sesli anlatım hazırlanıyor' : 'Audio narration pending'}
                </span>
              )}
            </div>

            <blockquote className="font-serif text-xl sm:text-2xl italic leading-relaxed opacity-95">
              “{selectedTile.story[lang]}”
            </blockquote>
          </div>

          <div
            className={`pt-4 border-t flex flex-wrap items-center justify-between gap-4 ${
              highContrast ? 'border-yellow-800' : 'border-stone-300/70'
            }`}
          >
            <div className="flex items-center gap-3 text-xs">
              <span className="opacity-60">
                {lang === 'tr' ? 'Baskın Renkler:' : 'Dominant Colors:'}
              </span>
              {selectedTile.dominantColors.map((colorId) => {
                const mineral = MINERALS_DATA.find((m) => m.id === colorId);
                if (!mineral) return null;
                return (
                  <span key={colorId} className="inline-flex items-center gap-1.5 font-medium">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: mineral.hex }}
                    />
                    {mineral.colorName[lang]}
                  </span>
                );
              })}
            </div>

            <button
              onClick={onNextStep}
              className={`px-5 py-2.5 rounded text-xs font-bold uppercase tracking-wider transition ${
                highContrast
                  ? 'bg-yellow-400 text-black'
                  : 'bg-teal-800 text-white hover:bg-teal-900'
              }`}
            >
              {lang === 'tr'
                ? `Heybemle Atölyeye Geç (${heybeIds.length}) →`
                : `Enter Studio with Bag (${heybeIds.length}) →`}
            </button>
          </div>
        </div>
      </div>
      {isLightboxOpen && (
        <TileLightbox
          tile={selectedTile}
          tiles={
            filteredTiles.some((t) => t.id === selectedTile.id) ? filteredTiles : TILES_DATA
          }
          lang={lang}
          highContrast={highContrast}
          onSelectTile={handleSelectTile}
          onClose={() => setIsLightboxOpen(false)}
        />
      )}
    </section>
  );
};