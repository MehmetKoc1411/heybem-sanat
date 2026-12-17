import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { Language } from '../types';

export interface LightboxImageItem {
  id: string;
  image: string;
  title: Record<Language, string>;
  symbolTag: Record<Language, string>;
}

interface TileLightboxProps<T extends LightboxImageItem> {
  tile: T;
  tiles: T[];
  lang: Language;
  highContrast: boolean;
  onSelectTile: (tile: T) => void;
  onClose: () => void;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.5;

export function TileLightbox<T extends LightboxImageItem>({
  tile,
  tiles,
  lang,
  highContrast,
  onSelectTile,
  onClose,
}: TileLightboxProps<T>) {
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; originX: number; originY: number } | null>(
    null
  );

  const currentIndex = tiles.findIndex((t) => t.id === tile.id);
  const hasMultiple = tiles.length > 1;

  const clampOffset = (nextX: number, nextY: number, targetZoom: number) => {
    if (targetZoom <= 1) return { x: 0, y: 0 };
    const rect = stageRef.current?.getBoundingClientRect();
    const maxX = rect ? (rect.width * (targetZoom - 1)) / 2 : 240;
    const maxY = rect ? (rect.height * (targetZoom - 1)) / 2 : 240;
    return {
      x: Math.max(-maxX, Math.min(maxX, nextX)),
      y: Math.max(-maxY, Math.min(maxY, nextY)),
    };
  };

  const applyZoom = (nextZoom: number) => {
    const clamped = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Math.round(nextZoom * 100) / 100));
    setZoom(clamped);
    setOffset((prev) => clampOffset(prev.x, prev.y, clamped));
  };

  const resetView = () => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  const goToRelative = (delta: number) => {
    if (!hasMultiple || currentIndex === -1) return;
    const nextIdx = (currentIndex + delta + tiles.length) % tiles.length;
    resetView();
    onSelectTile(tiles[nextIdx]);
  };

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const keyHandlerRef = useRef<(e: KeyboardEvent) => void>(() => {});
  useEffect(() => {
    keyHandlerRef.current = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        goToRelative(-1);
      } else if (e.key === 'ArrowRight') {
        goToRelative(1);
      } else if (e.key === '+' || e.key === '=') {
        applyZoom(zoom + ZOOM_STEP);
      } else if (e.key === '-') {
        applyZoom(zoom - ZOOM_STEP);
      } else if (e.key === '0') {
        resetView();
      }
    };
  });

  useEffect(() => {
    const listener = (e: KeyboardEvent) => keyHandlerRef.current(e);
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, []);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    applyZoom(zoom + delta);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      originX: offset.x,
      originY: offset.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setOffset(clampOffset(dragStartRef.current.originX + dx, dragStartRef.current.originY + dy, zoom));
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const handleDoubleClick = () => {
    if (zoom > 1) {
      resetView();
    } else {
      applyZoom(2);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={tile.title[lang]}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-4xl max-h-[92vh] rounded-2xl border shadow-2xl flex flex-col overflow-hidden ${
          highContrast
            ? 'bg-zinc-950 border-yellow-400 text-yellow-200'
            : 'bg-[#f6f3ec] border-[#dfd8c8] text-stone-900'
        }`}
      >
        {/* Üst Araç Çubuğu */}
        <div
          className={`px-4 sm:px-6 py-3.5 border-b flex flex-wrap items-center justify-between gap-3 ${
            highContrast ? 'border-yellow-800 bg-zinc-900' : 'border-[#dfd8c8] bg-[#efeae0]'
          }`}
        >
          <div className="min-w-0">
            <span
              className={`text-[0.6875rem] uppercase tracking-[0.18em] font-semibold block ${
                highContrast ? 'text-yellow-300' : 'text-teal-800'
              }`}
            >
              {tile.symbolTag[lang]}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold leading-tight truncate">
              {tile.title[lang]}
            </h3>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => applyZoom(zoom - ZOOM_STEP)}
              disabled={zoom <= MIN_ZOOM}
              title={lang === 'tr' ? 'Uzaklaştır (-)' : 'Zoom Out (-)'}
              aria-label={lang === 'tr' ? 'Uzaklaştır' : 'Zoom Out'}
              className={`p-2 rounded-lg border transition disabled:opacity-35 ${
                highContrast
                  ? 'border-yellow-700 hover:border-yellow-400'
                  : 'border-stone-300 bg-white hover:border-stone-700'
              }`}
            >
              <ZoomOut className="w-4 h-4" />
            </button>

            <span className="text-xs font-bold tabular-nums w-12 text-center">
              {Math.round(zoom * 100)}%
            </span>

            <button
              type="button"
              onClick={() => applyZoom(zoom + ZOOM_STEP)}
              disabled={zoom >= MAX_ZOOM}
              title={lang === 'tr' ? 'Yakınlaştır (+)' : 'Zoom In (+)'}
              aria-label={lang === 'tr' ? 'Yakınlaştır' : 'Zoom In'}
              className={`p-2 rounded-lg border transition disabled:opacity-35 ${
                highContrast
                  ? 'border-yellow-700 hover:border-yellow-400'
                  : 'border-stone-300 bg-white hover:border-stone-700'
              }`}
            >
              <ZoomIn className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={resetView}
              disabled={zoom === 1 && offset.x === 0 && offset.y === 0}
              title={lang === 'tr' ? 'Görünümü Sıfırla (0)' : 'Reset View (0)'}
              aria-label={lang === 'tr' ? 'Görünümü Sıfırla' : 'Reset View'}
              className={`p-2 rounded-lg border transition disabled:opacity-35 ${
                highContrast
                  ? 'border-yellow-700 hover:border-yellow-400'
                  : 'border-stone-300 bg-white hover:border-stone-700'
              }`}
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <span className="w-px h-5 bg-current opacity-20 mx-1" />

            <button
              type="button"
              onClick={onClose}
              title={lang === 'tr' ? 'Kapat (ESC)' : 'Close (ESC)'}
              aria-label={lang === 'tr' ? 'Kapat' : 'Close'}
              className={`p-2 rounded-lg border transition ${
                highContrast
                  ? 'border-yellow-400 bg-yellow-400 text-black'
                  : 'border-stone-400 bg-stone-900 text-white hover:bg-stone-700'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Ana İnceleme Sahnesi (Zoom & Pan) */}
        <div
          ref={stageRef}
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onDoubleClick={handleDoubleClick}
          className={`relative flex-1 min-h-[340px] h-[64vh] flex items-center justify-center overflow-hidden select-none touch-none ${
            highContrast ? 'bg-zinc-950' : 'bg-[#fcfaf5]'
          } ${
            zoom > 1
              ? isDragging
                ? 'cursor-grabbing'
                : 'cursor-grab'
              : 'cursor-zoom-in'
          }`}
        >
          <img
            src={tile.image}
            alt={tile.title[lang]}
            draggable={false}
            style={{
              transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${zoom})`,
              transition: isDragging ? 'none' : 'transform 180ms ease-out',
            }}
            className="max-w-[88%] max-h-[88%] object-contain drop-shadow-md pointer-events-none"
          />

          {/* Önceki / Sonraki Eser Okları */}
          {hasMultiple && (
            <>
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onDoubleClick={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  goToRelative(-1);
                }}
                aria-label={lang === 'tr' ? 'Önceki eser' : 'Previous artwork'}
                className={`absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full border shadow-sm transition ${
                  highContrast
                    ? 'bg-zinc-900/90 border-yellow-400 text-yellow-300 hover:bg-yellow-400 hover:text-black'
                    : 'bg-white/90 border-stone-300 text-stone-800 hover:bg-white hover:border-stone-800'
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onDoubleClick={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  goToRelative(1);
                }}
                aria-label={lang === 'tr' ? 'Sonraki eser' : 'Next artwork'}
                className={`absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full border shadow-sm transition ${
                  highContrast
                    ? 'bg-zinc-900/90 border-yellow-400 text-yellow-300 hover:bg-yellow-400 hover:text-black'
                    : 'bg-white/90 border-stone-300 text-stone-800 hover:bg-white hover:border-stone-800'
                }`}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Alt Yardım Çubuğu */}
        <div
          className={`px-4 sm:px-6 py-2.5 border-t flex flex-wrap items-center justify-between gap-2 text-xs opacity-75 ${
            highContrast ? 'border-yellow-800 bg-zinc-900' : 'border-[#dfd8c8] bg-[#efeae0]'
          }`}
        >
          <span>
            {zoom > 1
              ? lang === 'tr'
                ? 'Görseli sürükleyerek her köşeyi inceleyebilirsiniz • Çift tıklayarak sıfırlayın'
                : 'Drag the artwork to explore details • Double-click to reset'
              : lang === 'tr'
              ? 'Yakınlaştırmak için + düğmesine, fare tekerleğine veya çift tıklamaya basabilirsiniz'
              : 'Use +, mouse wheel, or double-click to zoom in'}
          </span>
          {hasMultiple && currentIndex !== -1 && (
            <span className="font-semibold tabular-nums">
              {currentIndex + 1} / {tiles.length}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
