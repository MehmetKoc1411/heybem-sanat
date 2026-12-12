import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { StepTracker } from './components/StepTracker';
import { Gallery } from './components/Gallery';
import { AlchemyLab } from './components/AlchemyLab';
import { MatchGame } from './components/MatchGame';
import { StarPuzzle } from './components/StarPuzzle';
import { TILES_DATA } from './data/tilesData';
import type { Language, StepId, TileItem } from './types';

export function App() {
  const [lang, setLang] = useState<Language>('tr');
  const [highContrast, setHighContrast] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [currentStep, setCurrentStep] = useState<StepId>('cirak');
  const [selectedTile, setSelectedTile] = useState<TileItem>(TILES_DATA[0]);
  const [heybeIds, setHeybeIds] = useState<string[]>([TILES_DATA[0].id]);
  const [glazedTileIds, setGlazedTileIds] = useState<string[]>([]);
  const [completedPuzzleIds, setCompletedPuzzleIds] = useState<string[]>([]);

  const toggleHeybe = (id: string) => {
    setHeybeIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const markTileGlazed = (id: string) => {
    setGlazedTileIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const markPuzzleCompleted = (id: string) => {
    setCompletedPuzzleIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <div
      className={`min-h-screen transition-colors ${largeText ? 'text-lg' : 'text-base'} ${
        highContrast ? 'high-contrast bg-zinc-950 text-yellow-200' : 'bg-[#f6f3ec] text-stone-900'
      }`}
    >
      <Navbar
        lang={lang}
        setLang={setLang}
        highContrast={highContrast}
        setHighContrast={setHighContrast}
        largeText={largeText}
        setLargeText={setLargeText}
      />

      <StepTracker
        currentStep={currentStep}
        setCurrentStep={setCurrentStep}
        lang={lang}
        highContrast={highContrast}
      />

      <main className="max-w-5xl mx-auto px-6 py-10 space-y-12">
        {currentStep === 'cirak' && (
          <Gallery
            lang={lang}
            highContrast={highContrast}
            selectedTile={selectedTile}
            setSelectedTile={setSelectedTile}
            heybeIds={heybeIds}
            toggleHeybe={toggleHeybe}
            onNextStep={() => setCurrentStep('kalfa')}
          />
        )}

        {currentStep === 'kalfa' && (
          <div className="space-y-14">
            <AlchemyLab
              lang={lang}
              highContrast={highContrast}
              heybeIds={heybeIds}
              glazedTileIds={glazedTileIds}
              onMarkTileGlazed={markTileGlazed}
            />
            <MatchGame
              lang={lang}
              highContrast={highContrast}
              heybeIds={heybeIds}
              onNextStep={() => setCurrentStep('usta')}
            />
          </div>
        )}

        {currentStep === 'usta' && (
          <StarPuzzle
            lang={lang}
            highContrast={highContrast}
            heybeIds={heybeIds}
            completedPuzzleIds={completedPuzzleIds}
            onCompletePuzzle={markPuzzleCompleted}
            onNextStep={() => setCurrentStep('elci')}
          />
        )}

        {(currentStep === 'elci' || currentStep === 'rehber') && (
          <div className="p-10 rounded-xl border border-stone-300/80 text-center opacity-75">
            {lang === 'tr'
              ? 'Sıradaki adımda 4. Basamak (Kalfalık İcazeti & Bilgi Yarışması) ve 5. Basamak (Öğretmen Rehberi) bileşenlerini ekleyeceğiz.'
              : 'Next, we will add Step 4 (Certificate & Quiz) and Step 5 (Teacher Guide) components.'}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;