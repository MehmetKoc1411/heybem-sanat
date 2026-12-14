import React, { useState, useMemo } from 'react';
import { TILES_DATA } from '../data/tilesData';
import type { Language, TileItem } from '../types';

interface StarPuzzleProps {
  lang: Language;
  highContrast: boolean;
  heybeIds?: string[];
  completedPuzzleIds: string[];
  onCompletePuzzle: (tileId: string) => void;
  onNextStep: () => void;
}

function createShuffledPieces(total: number, seed: number): number[] {
  const arr = Array.from({ length: total }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = (i * 7 + seed * 11 + 3) % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // En azından birkaç parçanın yerinin karışık olduğundan emin ol
  if (arr.every((val, idx) => val === idx) && total > 1) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

export const StarPuzzle: React.FC<StarPuzzleProps> = ({
  lang,
  highContrast,
  heybeIds = [],
  completedPuzzleIds,
  onCompletePuzzle,
  onNextStep,
}) => {
  const orderedTiles: TileItem[] = useMemo(() => {
    if (heybeIds.length === 0) return TILES_DATA;
    return [
      ...TILES_DATA.filter((t) => heybeIds.includes(t.id)),
      ...TILES_DATA.filter((t) => !heybeIds.includes(t.id)),
    ];
  }, [heybeIds]);

  const [selectedTileId, setSelectedTileId] = useState<string>(orderedTiles[0].id);
  const [gridSize, setGridSize] = useState<3 | 4>(3);
  const [shuffleSeed, setShuffleSeed] = useState<number>(1);
  const [pieces, setPieces] = useState<number[]>(() => createShuffledPieces(9, 1));
  const [pickedSlot, setPickedSlot] = useState<number | null>(null);
  const [moves, setMoves] = useState<number>(0);
  const [showGuide, setShowGuide] = useState<boolean>(false);

  const activeTile =
    orderedTiles.find((t) => t.id === selectedTileId) ?? orderedTiles[0];

  const totalPieces = gridSize * gridSize;
  const isSolved =
    pieces.length === totalPieces && pieces.every((pieceIndex, slotIndex) => pieceIndex === slotIndex);

  const startNewBoard = (nextGridSize: 3 | 4, nextSeed: number) => {
    setGridSize(nextGridSize);
    setShuffleSeed(nextSeed);
    setPieces(createShuffledPieces(nextGridSize * nextGridSize, nextSeed));
    setPickedSlot(null);
    setMoves(0);
  };

  const handleSelectTile = (tileId: string) => {
    setSelectedTileId(tileId);
    const nextSeed = shuffleSeed + 1;
    startNewBoard(gridSize, nextSeed);
  };

  const handleGridSizeChange = (size: 3 | 4) => {
    if (size === gridSize) return;
    startNewBoard(size, shuffleSeed + 1);
  };

  const handleSlotClick = (slotIndex: number) => {
    if (isSolved) return;

    if (pickedSlot === null) {
      setPickedSlot(slotIndex);
      return;
    }

    if (pickedSlot === slotIndex) {
      setPickedSlot(null);
      return;
    }

    const updated = [...pieces];
    [updated[pickedSlot], updated[slotIndex]] = [updated[slotIndex], updated[pickedSlot]];
    setPieces(updated);
    setPickedSlot(null);
    setMoves((m) => m + 1);

    if (updated.every((val, idx) => val === idx)) {
      onCompletePuzzle(activeTile.id);
    }
  };

  const correctCount = pieces.filter((val, idx) => val === idx).length;

  return (
    <section className="space-y-8">
      {/* Üst Başlık ve Zorluk Kontrolleri */}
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
            {lang === 'tr' ? 'Basamak III • Usta Atölyesi' : 'Step III • Master Workshop'}
          </span>
          <h2 className="text-3xl font-bold">
            {lang === 'tr' ? 'Yıldız Çini Kurgusu (Restorasyon)' : 'Star Tile Assembly (Restoration)'}
          </h2>
          <p className="text-sm opacity-75 mt-1">
            {lang === 'tr'
              ? 'Yerleri karışmış çini parçalarından birine dokunun, ardından yer değiştirmek istediğiniz ikinci parçaya dokunarak eseri tamamlayın.'
              : 'Tap a tile fragment, then tap a second fragment to swap their positions and restore the star.'}
          </p>
        </div>

        {/* Seviye ve Yardım Seçenekleri */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold shrink-0">
          <div
            className={`inline-flex rounded-lg border overflow-hidden ${
              highContrast ? 'border-yellow-600' : 'border-stone-300'
            }`}
          >
            <button
              onClick={() => handleGridSizeChange(3)}
              className={`px-3 py-1.5 transition ${
                gridSize === 3
                  ? highContrast
                    ? 'bg-yellow-400 text-black'
                    : 'bg-stone-900 text-white'
                  : 'opacity-70 hover:opacity-100'
              }`}
            >
              {lang === 'tr' ? '3×3 (Kalfa)' : '3×3 (Journeyman)'}
            </button>
            <button
              onClick={() => handleGridSizeChange(4)}
              className={`px-3 py-1.5 transition ${
                gridSize === 4
                  ? highContrast
                    ? 'bg-yellow-400 text-black'
                    : 'bg-stone-900 text-white'
                  : 'opacity-70 hover:opacity-100'
              }`}
            >
              {lang === 'tr' ? '4×4 (Başusta)' : '4×4 (Grand Master)'}
            </button>
          </div>

          <button
            onClick={() => setShowGuide(!showGuide)}
            className="underline underline-offset-4 opacity-80 hover:opacity-100"
          >
            {showGuide
              ? lang === 'tr'
                ? 'Referansı Gizle'
                : 'Hide Reference'
              : lang === 'tr'
              ? 'Referans Görsel'
              : 'Reference Image'}
          </button>

          <button
            onClick={() => startNewBoard(gridSize, shuffleSeed + 1)}
            className={`px-3 py-1.5 rounded border transition ${
              highContrast
                ? 'border-yellow-400 text-yellow-300'
                : 'border-stone-400 hover:border-stone-800'
            }`}
          >
            {lang === 'tr' ? 'Yeniden Karıştır' : 'Reshuffle'}
          </button>
        </div>
      </div>

      {/* Eser Seçim Şeridi */}
      <div className="grid grid-cols-5 sm:grid-cols-10 gap-2.5">
        {orderedTiles.map((tile) => {
          const isSelected = tile.id === activeTile.id;
          const isCompleted = completedPuzzleIds.includes(tile.id);
          return (
            <button
              key={tile.id}
              onClick={() => handleSelectTile(tile.id)}
              title={tile.title[lang]}
              className={`relative p-2 rounded-lg border flex flex-col items-center text-center transition ${
                isSelected
                  ? highContrast
                    ? 'bg-yellow-400/20 border-yellow-400'
                    : 'bg-white border-stone-900 shadow-sm ring-1 ring-stone-900'
                  : highContrast
                  ? 'bg-zinc-900 border-yellow-800 opacity-80 hover:opacity-100 hover:border-yellow-400'
                  : 'bg-[#fcfaf5] border-[#e2dacb] opacity-75 hover:opacity-100'
              }`}
            >
              <img
                src={tile.image}
                alt={tile.title[lang]}
                className="w-12 h-12 object-contain"
              />
              <span className="text-[0.625rem] font-medium leading-tight mt-1.5 line-clamp-1">
                {tile.title[lang]}
              </span>
              {isCompleted && (
                <span
                  className={`absolute top-1 right-1 text-[0.625rem] font-bold ${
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

      {/* Ana Yapboz Tezgâhı: Sol Yapboz Tahtası | Sağ Eser Bilgisi & Referans */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-2">
        {/* Sol Sütun: Yıldız Çini Parça Tahtası (7 birim) */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div
            className={`relative w-full max-w-[440px] aspect-square p-4 rounded-2xl border ${
              highContrast ? 'bg-zinc-900 border-yellow-700' : 'bg-[#fcfaf5] border-[#e2dacb]'
            }`}
          >
            {/* Referans Hayalet Görsel (Açık ise arkada silik görünür) */}
            {showGuide && !isSolved && (
              <img
                src={activeTile.image}
                alt=""
                aria-hidden="true"
                className="absolute inset-4 w-[calc(100%-2rem)] h-[calc(100%-2rem)] object-contain opacity-20 pointer-events-none"
              />
            )}

            {/* Parça Izgarası */}
            <div
              className={`w-full h-full grid transition-all duration-500 ${
                isSolved ? 'gap-0' : 'gap-1'
              }`}
              style={{
                gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
                gridTemplateRows: `repeat(${gridSize}, minmax(0, 1fr))`,
              }}
            >
              {pieces.map((pieceIndex, slotIndex) => {
                const row = Math.floor(pieceIndex / gridSize);
                const col = pieceIndex % gridSize;
                const isPicked = pickedSlot === slotIndex;
                const isRightSpot = pieceIndex === slotIndex;

                const posX = gridSize > 1 ? (col / (gridSize - 1)) * 100 : 0;
                const posY = gridSize > 1 ? (row / (gridSize - 1)) * 100 : 0;

                return (
                  <button
                    key={slotIndex}
                    onClick={() => handleSlotClick(slotIndex)}
                    disabled={isSolved}
                    aria-label={`${lang === 'tr' ? 'Parça' : 'Piece'} ${slotIndex + 1}`}
                    className={`relative w-full h-full overflow-hidden transition-transform ${
                      isSolved
                        ? 'rounded-none border-0 cursor-default'
                        : isPicked
                        ? highContrast
                          ? 'rounded-md ring-2 ring-yellow-400 scale-[0.96] z-10 shadow-md'
                          : 'rounded-md ring-2 ring-amber-700 scale-[0.96] z-10 shadow-md'
                        : highContrast
                        ? 'rounded-md border border-yellow-800/80 hover:border-yellow-400 cursor-pointer'
                        : 'rounded-md border border-stone-300/80 hover:border-teal-800 cursor-pointer'
                    }`}
                    style={{
                      backgroundImage: `url(${activeTile.image})`,
                      backgroundSize: `${gridSize * 100}% ${gridSize * 100}%`,
                      backgroundPosition: `${posX}% ${posY}%`,
                      backgroundRepeat: 'no-repeat',
                    }}
                  >
                    {!isSolved && isRightSpot && (
                      <span className="sr-only">
                        {lang === 'tr' ? 'Doğru konumda' : 'In correct position'}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Alt Durum Bilgisi */}
          <div className="w-full max-w-[440px] flex items-center justify-between text-xs opacity-75 mt-3 px-1">
            <span>
              {lang === 'tr'
                ? `Doğru Yerleşen Parça: ${correctCount} / ${totalPieces}`
                : `Correctly Placed: ${correctCount} / ${totalPieces}`}
            </span>
            <span>
              {lang === 'tr' ? `Hamle Sayısı: ${moves}` : `Moves: ${moves}`}
            </span>
          </div>
        </div>

        {/* Sağ Sütun: Eser Katalog Kartı, Küçük Referans & Sonraki Adım (5 birim) */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span
              className={`text-xs uppercase tracking-[0.16em] font-semibold ${
                highContrast ? 'text-yellow-300' : 'text-teal-800'
              }`}
            >
              {activeTile.symbolTag[lang]}
            </span>
            <h3 className="text-3xl font-bold mt-1">{activeTile.title[lang]}</h3>
            <p className="text-sm opacity-80 leading-relaxed mt-2">
              {activeTile.shortDesc[lang]}
            </p>
          </div>

          {/* Referans Küçük Önizleme veya Tamamlanma Kutusu */}
          {isSolved ? (
            <div
              className={`p-5 rounded-xl border-l-2 space-y-3 ${
                highContrast
                  ? 'bg-zinc-900 border-yellow-400'
                  : 'bg-[#efeae0] border-teal-800'
              }`}
            >
              <div
                className={`text-xs font-bold uppercase tracking-wider ${
                  highContrast ? 'text-yellow-300' : 'text-teal-800'
                }`}
              >
                {lang === 'tr'
                  ? `✓ Eser Tamamlandı (${moves} Hamlede)`
                  : `✓ Artifact Restored (${moves} Moves)`}
              </div>
              <p className="font-serif italic text-xl leading-relaxed">
                “{activeTile.story[lang]}”
              </p>
              <div className="pt-2">
                <button
                  onClick={onNextStep}
                  className={`w-full py-2.5 px-4 rounded text-xs font-bold uppercase tracking-wider transition ${
                    highContrast
                      ? 'bg-yellow-400 text-black'
                      : 'bg-teal-800 text-white hover:bg-teal-900'
                  }`}
                >
                  {lang === 'tr'
                    ? '4. Basamağa Geç (Kültür Elçisi İcazeti) →'
                    : 'Proceed to Step 4 (Certificate) →'}
                </button>
              </div>
            </div>
          ) : (
            <div
              className={`p-5 rounded-xl border space-y-3 ${
                highContrast
                  ? 'bg-zinc-900 border-yellow-700'
                  : 'bg-[#fcfaf5] border-[#e2dacb]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider opacity-65">
                  {lang === 'tr' ? 'Usta İpucu' : 'Master Tip'}
                </span>
                <span className="text-xs opacity-65">
                  {lang === 'tr'
                    ? `Tamamlanan Eser: ${completedPuzzleIds.length} / 10`
                    : `Restored Works: ${completedPuzzleIds.length} / 10`}
                </span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed opacity-85">
                {lang === 'tr'
                  ? 'Önce sekiz köşeli yıldızın dış kenar ve köşe parçalarını yerleştirirseniz, merkezdeki figür çok daha kolay ortaya çıkar.'
                  : 'Start by placing the outer corners and edges of the 8-pointed star; the central figure will fall into place much faster.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};