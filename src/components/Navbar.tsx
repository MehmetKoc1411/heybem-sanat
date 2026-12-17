import React from 'react';
import type { Language } from '../types';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  highContrast: boolean;
  setHighContrast: (val: boolean) => void;
  largeText: boolean;
  setLargeText: (val: boolean) => void;
  isIntroPage: boolean;
  onOpenIntro: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  highContrast,
  setHighContrast,
  largeText,
  setLargeText,
  isIntroPage,
  onOpenIntro,
}) => {
  return (
    <header
      className={`border-b transition-colors ${
        highContrast
          ? 'bg-zinc-950 border-yellow-400 text-yellow-200'
          : 'bg-[#f6f3ec] border-[#dfd8c8] text-stone-900'
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 py-5 flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <span className="text-[0.6875rem] uppercase tracking-[0.22em] opacity-65 block mb-1">
            {lang === 'tr'
              ? 'Konya Karatay Medresesi • 13. Yüzyıl Mirası'
              : 'Konya Karatay Madrasa • 13th Century Heritage'}
          </span>
          <div className="flex items-center gap-3">
            <h1 className="flex items-center">
              <button
                type="button"
                onClick={onOpenIntro}
                title={lang === 'tr' ? 'Açılış Sunumuna Dön' : 'Back to Opening Story'}
                className="flex items-center cursor-pointer hover:opacity-85 transition"
              >
                <span className="sr-only">heybem sanat</span>
                <span
                  aria-hidden="true"
                  className="inline-block h-7 sm:h-8 aspect-[908/154] bg-current"
                  style={{
                    WebkitMaskImage: 'url(/images/heybem-sanat-logo.png)',
                    maskImage: 'url(/images/heybem-sanat-logo.png)',
                    WebkitMaskSize: 'contain',
                    maskSize: 'contain',
                    WebkitMaskRepeat: 'no-repeat',
                    maskRepeat: 'no-repeat',
                    WebkitMaskPosition: 'left center',
                    maskPosition: 'left center',
                  }}
                />
              </button>
            </h1>
            <span className="text-sm opacity-70 hidden sm:inline">
              — {lang === 'tr' ? 'Kubadabad’ın Konuşan Yıldızları' : 'The Talking Stars of Kubadabad'}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-semibold tracking-wide">
          {!isIntroPage && (
            <>
              <button
                type="button"
                onClick={onOpenIntro}
                className={`pb-0.5 border-b border-transparent transition ${
                  highContrast
                    ? 'text-yellow-300 hover:border-yellow-400'
                    : 'text-teal-800 hover:border-teal-800'
                }`}
              >
                {lang === 'tr' ? 'Açılış Sunumu' : 'Intro Story'}
              </button>
              <span className="opacity-30">|</span>
            </>
          )}
          <button
            type="button"
            aria-pressed={largeText}
            onClick={() => setLargeText(!largeText)}
            className={`pb-0.5 border-b transition ${
              largeText
                ? 'border-current opacity-100'
                : 'border-transparent opacity-65 hover:opacity-100'
            }`}
          >
            {lang === 'tr' ? 'Büyük Yazı (A+)' : 'Large Text (A+)'}
          </button>

          <span className="opacity-30">|</span>

          <button
            type="button"
            aria-pressed={highContrast}
            onClick={() => setHighContrast(!highContrast)}
            className={`pb-0.5 border-b transition ${
              highContrast
                ? 'border-yellow-400 text-yellow-300'
                : 'border-transparent opacity-65 hover:opacity-100'
            }`}
          >
            {lang === 'tr' ? 'Yüksek Kontrast' : 'High Contrast'}
          </button>

          <span className="opacity-30">|</span>

          <button
            onClick={() => setLang(lang === 'tr' ? 'en' : 'tr')}
            className={`px-2.5 py-1 rounded border transition ${
              highContrast
                ? 'border-yellow-400 text-yellow-300'
                : 'border-stone-400 text-stone-800 hover:bg-stone-200/60'
            }`}
          >
            {lang === 'tr' ? 'English' : 'Türkçe'}
          </button>
        </div>
      </div>
    </header>
  );
};