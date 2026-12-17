import React, { useState, useMemo } from 'react';
import { TILES_DATA } from '../data/tilesData';
import type { Language, TileItem } from '../types';

interface MatchGameProps {
  lang: Language;
  highContrast: boolean;
  heybeIds?: string[];
  roundSeed: number;
  matchedIds: string[];
  onMatchTile: (tileId: string) => void;
  onResetRound: () => void;
  onNextStep: () => void;
}

export const MatchGame: React.FC<MatchGameProps> = ({
  lang,
  highContrast,
  heybeIds = [],
  roundSeed,
  matchedIds,
  onMatchTile,
  onResetRound,
  onNextStep,
}) => {
  const [selectedTileId, setSelectedTileId] = useState<string | null>(null);
  const [wrongTagId, setWrongTagId] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [lastMatchedTile, setLastMatchedTile] = useState<TileItem | null>(null);

  const { roundTiles, shuffledMeanings } = useMemo(() => {
    const prioritized =
      roundSeed === 0 && heybeIds.length > 0
        ? [
            ...TILES_DATA.filter((t) => heybeIds.includes(t.id)),
            ...TILES_DATA.filter((t) => !heybeIds.includes(t.id)),
          ]
        : [...TILES_DATA];

    if (roundSeed > 0) {
      for (let i = prioritized.length - 1; i > 0; i--) {
        const j = (i * 7 + roundSeed * 5) % (i + 1);
        [prioritized[i], prioritized[j]] = [prioritized[j], prioritized[i]];
      }
    }

    const chosen = prioritized.slice(0, 5);

    const meanings = [...chosen];
    for (let i = meanings.length - 1; i > 0; i--) {
      const j = (i * 3 + roundSeed * 2 + 1) % (i + 1);
      [meanings[i], meanings[j]] = [meanings[j], meanings[i]];
    }
    for (let i = 0; i < chosen.length; i++) {
      if (meanings[i].id === chosen[i].id) {
        const swapIdx = (i + 1) % meanings.length;
        [meanings[i], meanings[swapIdx]] = [meanings[swapIdx], meanings[i]];
      }
    }

    return { roundTiles: chosen, shuffledMeanings: meanings };
  }, [roundSeed, heybeIds]);

  const activeMatchedIds = useMemo(
    () => matchedIds.filter((id) => roundTiles.some((t) => t.id === id)),
    [matchedIds, roundTiles]
  );

  // Kullanıcının aktif seçimi yoksa ve henüz eşleşmemiş eser varsa ilkini otomatik aktif tut
  const effectiveSelectedId =
    selectedTileId &&
    roundTiles.some((t) => t.id === selectedTileId) &&
    !activeMatchedIds.includes(selectedTileId)
      ? selectedTileId
      : roundTiles.find((t) => !activeMatchedIds.includes(t.id))?.id ?? null;

  const activeTile = roundTiles.find((t) => t.id === effectiveSelectedId) ?? null;

  const handleSelectTile = (id: string) => {
    setSelectedTileId(id);
    setShowHint(false);
  };

  const handleMeaningClick = (targetTileId: string) => {
    if (!effectiveSelectedId || activeMatchedIds.includes(targetTileId)) return;

    if (effectiveSelectedId === targetTileId) {
      const matchedObj = roundTiles.find((t) => t.id === targetTileId) ?? null;
      const nextMatched = [...activeMatchedIds, targetTileId];
      const nextUnmatched = roundTiles.find((t) => !nextMatched.includes(t.id))?.id ?? null;

      onMatchTile(targetTileId);
      setLastMatchedTile(matchedObj);
      setSelectedTileId(nextUnmatched);
      setWrongTagId(null);
      setShowHint(false);
    } else {
      setWrongTagId(targetTileId);
      setTimeout(() => setWrongTagId(null), 600);
    }
  };

  const resetRound = () => {
    onResetRound();
    setSelectedTileId(null);
    setWrongTagId(null);
    setShowHint(false);
    setLastMatchedTile(null);
  };

  const allCompleted = activeMatchedIds.length === roundTiles.length;

  return (
    <section
      className={`space-y-6 pt-8 border-t ${
        highContrast ? 'border-yellow-800' : 'border-stone-300/70'
      }`}
    >
      {/* Üst Başlık ve Kontroller */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span
            className={`text-xs uppercase tracking-[0.18em] font-semibold block mb-1 ${
              highContrast ? 'text-yellow-300' : 'text-teal-800'
            }`}
          >
            {lang === 'tr'
              ? 'Bölüm II • Somut Olmayan Tarih & İkonografi Okuması'
              : 'Part II • Intangible History & Iconography Reading'}
          </span>
          <h2 className="text-3xl font-bold">
            {lang === 'tr' ? 'Sembol, Değer ve Anlam Eşleştirmesi' : 'Symbol, Value & Meaning Matching'}
          </h2>
          <p className="text-sm opacity-75 mt-1">
            {lang === 'tr'
              ? 'Sol sütundaki seçili yıldız çininin 13. yüzyıl Selçuklu kültür belleğindeki sembolik ve değersel anlamını sağ sütundan bulun.'
              : 'Match each star tile with the symbolic meaning and cultural value it carried in 13th-century Seljuk memory.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold shrink-0">
          <span className="opacity-70">
            {activeMatchedIds.length} / {roundTiles.length}{' '}
            {lang === 'tr' ? 'Eşleşti' : 'Matched'}
          </span>

          {activeTile && (
            <button
              onClick={() => setShowHint(!showHint)}
              className="underline underline-offset-4 opacity-80 hover:opacity-100"
            >
              {showHint
                ? lang === 'tr'
                  ? 'İpucunu Gizle'
                  : 'Hide Hint'
                : lang === 'tr'
                ? 'Detay İpucu Göster'
                : 'Show Detail Hint'}
            </button>
          )}

          <button
            onClick={resetRound}
            className={`px-3.5 py-1.5 rounded border transition ${
              highContrast
                ? 'border-yellow-400 text-yellow-300'
                : 'border-stone-400 hover:border-stone-800'
            }`}
          >
            {lang === 'tr' ? 'Farklı 5 Eser Getir' : 'Load 5 Other Works'}
          </button>
        </div>
      </div>

      {/* İpucu veya Son Eşleşen Eserin Katalog Notu */}
      {(showHint && activeTile) || lastMatchedTile ? (
        <div
          className={`p-4 border-l-2 text-xs sm:text-sm leading-relaxed ${
            showHint && activeTile
              ? highContrast
                ? 'border-yellow-400 bg-zinc-900'
                : 'border-amber-700 bg-[#efeae0]/70'
              : highContrast
              ? 'border-yellow-400 bg-zinc-900'
              : 'border-teal-800 bg-teal-900/5'
          }`}
        >
          {showHint && activeTile ? (
            <>
              <span className="font-bold">
                {lang === 'tr' ? 'Detay İpucu' : 'Detail Hint'} ({activeTile.title[lang]}):{' '}
              </span>
              {activeTile.hotspots[0]?.detail[lang] ?? activeTile.story[lang]}
            </>
          ) : (
            lastMatchedTile && (
              <>
                <span
                  className={`font-bold ${
                    highContrast ? 'text-yellow-300' : 'text-teal-900'
                  }`}
                >
                  ✓ {lastMatchedTile.title[lang]} — {lastMatchedTile.intangibleHeritage.coreValue[lang]}:{' '}
                </span>
                {lastMatchedTile.intangibleHeritage.historicalMemory[lang]}
              </>
            )
          )}
        </div>
      ) : null}

      {/* İki Sütunlu Eşleştirme Tablosu */}
      <div className="grid grid-cols-1 md:grid-cols-2 md:grid-rows-[repeat(5,auto)] md:grid-flow-col gap-3 md:gap-x-6 items-stretch">
        {/* Sol Sütun: Yıldız Çiniler */}
        {roundTiles.map((tile) => {
          const isMatched = activeMatchedIds.includes(tile.id);
          const isSelected = effectiveSelectedId === tile.id;
          return (
            <button
              key={`tile-${tile.id}`}
              disabled={isMatched}
              onClick={() => handleSelectTile(tile.id)}
              className={`w-full h-full min-h-[84px] px-4 py-3 rounded-xl border flex items-center gap-4 text-left transition ${
                isMatched
                  ? highContrast
                    ? 'opacity-45 border-yellow-900 bg-zinc-900/60'
                    : 'opacity-40 border-stone-300 bg-stone-100/50'
                  : isSelected
                  ? highContrast
                    ? 'bg-yellow-400/20 border-yellow-400 font-bold'
                    : 'bg-white border-stone-900 shadow-sm ring-1 ring-stone-900'
                  : highContrast
                  ? 'bg-zinc-900 border-yellow-800 hover:border-yellow-400'
                  : 'bg-[#fcfaf5] border-[#e2dacb] hover:border-stone-500'
              }`}
            >
              <img
                src={tile.image}
                alt={tile.title[lang]}
                className="w-14 h-14 object-contain shrink-0"
              />
              <span className="font-semibold text-sm sm:text-base leading-snug flex-1 min-w-0">
                {tile.title[lang]}
              </span>
              {isMatched ? (
                <span
                  className={`text-xs font-bold shrink-0 ${
                    highContrast ? 'text-yellow-300' : 'text-teal-800'
                  }`}
                >
                  ✓
                </span>
              ) : isSelected ? (
                <span
                  className={`text-[0.6875rem] font-semibold uppercase tracking-wider shrink-0 ${
                    highContrast ? 'text-yellow-300' : 'text-teal-800'
                  }`}
                >
                  {lang === 'tr' ? 'Seçili' : 'Active'}
                </span>
              ) : null}
            </button>
          );
        })}

        {/* Sağ Sütun: Somut Katalog Açıklamaları (Her Zaman Canlı ve Aktif) */}
        {shuffledMeanings.map((tile, idx) => {
          const isMatched = activeMatchedIds.includes(tile.id);
          const isWrong = wrongTagId === tile.id;
          return (
            <button
              key={`meaning-${tile.id}`}
              disabled={isMatched || !effectiveSelectedId}
              onClick={() => handleMeaningClick(tile.id)}
              className={`w-full h-full min-h-[84px] px-5 py-3.5 rounded-xl border flex items-center justify-between gap-3 text-left transition ${
                idx === 0 ? 'mt-3 md:mt-0' : ''
              } ${
                isMatched
                  ? highContrast
                    ? 'opacity-45 border-yellow-900 bg-zinc-900/60'
                    : 'opacity-40 border-stone-300 bg-stone-100/50'
                  : isWrong
                  ? highContrast
                    ? 'border-rose-400 bg-rose-950 text-rose-200'
                    : 'border-rose-600 bg-rose-50 text-rose-900'
                  : highContrast
                  ? 'bg-zinc-900 border-yellow-500 hover:bg-yellow-400/15 cursor-pointer'
                  : 'bg-[#fcfaf5] border-[#d6cdbc] hover:bg-white hover:border-teal-800 hover:shadow-sm cursor-pointer'
              }`}
            >
              <span className="min-w-0 flex-1 block">
                <span
                  className={`text-[0.6875rem] font-bold uppercase tracking-wider block ${
                    highContrast ? 'text-yellow-300' : 'text-teal-800'
                  }`}
                >
                  {tile.symbolTag[lang]}
                </span>
                <span className="text-xs sm:text-sm leading-relaxed opacity-90 mt-1 block">
                  {tile.shortDesc[lang]}
                </span>
              </span>
              {isMatched && (
                <span
                  className={`text-xs font-bold shrink-0 ${
                    highContrast ? 'text-yellow-300' : 'text-teal-800'
                  }`}
                >
                  ✓
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tamamlama Çubuğu */}
      {allCompleted && (
        <div
          className={`p-5 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-4 ${
            highContrast
              ? 'bg-zinc-900 border-yellow-400'
              : 'bg-[#efeae0] border-[#d6cdbc]'
          }`}
        >
          <p className="font-serif text-xl font-semibold">
            {lang === 'tr'
              ? 'Bu beş yıldızın sembolik dilini başarıyla çözümlediniz.'
              : 'You have successfully decoded the symbolic language of these five stars.'}
          </p>
          <button
            onClick={onNextStep}
            className={`px-5 py-2.5 rounded text-xs font-bold uppercase tracking-wider transition shrink-0 ${
              highContrast
                ? 'bg-yellow-400 text-black'
                : 'bg-teal-800 text-white hover:bg-teal-900'
            }`}
          >
            {lang === 'tr' ? '3. Basamağa Geç (Usta) →' : 'Proceed to Step 3 (Master) →'}
          </button>
        </div>
      )}
    </section>
  );
};