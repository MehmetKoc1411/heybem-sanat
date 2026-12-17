import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { StepTracker } from './components/StepTracker';
import { IntroPresentation } from './components/IntroPresentation';
import { Gallery } from './components/Gallery';
import { AlchemyLab } from './components/AlchemyLab';
import { MatchGame } from './components/MatchGame';
import { StarPuzzle } from './components/StarPuzzle';
import { QuizCert } from './components/QuizCert';
import { TeacherGuide } from './components/TeacherGuide';
import { References } from './components/References';
import { TILES_DATA } from './data/tilesData';
import { loadAppState, saveAppState } from './utils/storage';
import type { Language, StepId, TileItem } from './types';

export function App() {
  const [initialState] = useState(() => loadAppState());

  const [lang, setLang] = useState<Language>(initialState.lang);
  const [highContrast, setHighContrast] = useState<boolean>(initialState.highContrast);
  const [largeText, setLargeText] = useState<boolean>(initialState.largeText);
  const [currentStep, setCurrentStep] = useState<StepId>(initialState.currentStep);
  const [selectedTileId, setSelectedTileId] = useState<string>(initialState.selectedTileId);
  const [heybeIds, setHeybeIds] = useState<string[]>(initialState.heybeIds);
  const [completedStyleIds, setCompletedStyleIds] = useState<string[]>(
    initialState.completedStyleIds
  );
  const [completedPuzzleIds, setCompletedPuzzleIds] = useState<string[]>(
    initialState.completedPuzzleIds
  );
  const [matchRoundSeed, setMatchRoundSeed] = useState<number>(initialState.matchRoundSeed);
  const [matchedTileIds, setMatchedTileIds] = useState<string[]>(initialState.matchedTileIds);
  const [studentName, setStudentName] = useState<string>(initialState.studentName);
  const [studentSchool, setStudentSchool] = useState<string>(initialState.studentSchool);
  const [bestQuizScore, setBestQuizScore] = useState<number | null>(initialState.bestQuizScore);

  const selectedTile: TileItem =
    TILES_DATA.find((t) => t.id === selectedTileId) ?? TILES_DATA[0];

  useEffect(() => {
    saveAppState({
      lang,
      highContrast,
      largeText,
      currentStep,
      selectedTileId,
      heybeIds,
      completedStyleIds,
      completedPuzzleIds,
      matchRoundSeed,
      matchedTileIds,
      studentName,
      studentSchool,
      bestQuizScore,
    });
  }, [
    lang,
    highContrast,
    largeText,
    currentStep,
    selectedTileId,
    heybeIds,
    completedStyleIds,
    completedPuzzleIds,
    matchRoundSeed,
    matchedTileIds,
    studentName,
    studentSchool,
    bestQuizScore,
  ]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'tr'
        ? 'Heybem Sanat — Kubadabad’ın Konuşan Yıldızları'
        : 'Heybem Sanat — The Talking Stars of Kubadabad';
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('large-text', largeText);
    return () => {
      document.documentElement.classList.remove('large-text');
    };
  }, [largeText]);

  const toggleHeybe = (id: string) => {
    setHeybeIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const markStyleCompleted = (id: string) => {
    setCompletedStyleIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const markPuzzleCompleted = (id: string) => {
    setCompletedPuzzleIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleMatchTile = (id: string) => {
    setMatchedTileIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleResetMatchRound = () => {
    setMatchRoundSeed((s) => s + 1);
    setMatchedTileIds([]);
  };

  return (
    <div
      className={`min-h-screen transition-colors ${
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
        isIntroPage={currentStep === 'giris'}
        onOpenIntro={() => setCurrentStep('giris')}
      />

      {currentStep !== 'giris' && (
        <StepTracker
          currentStep={currentStep}
          setCurrentStep={setCurrentStep}
          lang={lang}
          highContrast={highContrast}
        />
      )}

      <main className="max-w-5xl mx-auto px-6 py-10 space-y-12">
        {currentStep === 'giris' && (
          <IntroPresentation
            lang={lang}
            highContrast={highContrast}
            onEnterExhibition={() => setCurrentStep('cirak')}
          />
        )}

        {currentStep === 'cirak' && (
          <Gallery
            lang={lang}
            highContrast={highContrast}
            selectedTile={selectedTile}
            setSelectedTile={(tile) => setSelectedTileId(tile.id)}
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
              completedStyleIds={completedStyleIds}
              onCompleteStyle={markStyleCompleted}
            />
            <MatchGame
              lang={lang}
              highContrast={highContrast}
              heybeIds={heybeIds}
              roundSeed={matchRoundSeed}
              matchedIds={matchedTileIds}
              onMatchTile={handleMatchTile}
              onResetRound={handleResetMatchRound}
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

        {currentStep === 'elci' && (
          <QuizCert
            lang={lang}
            highContrast={highContrast}
            heybeIds={heybeIds}
            completedStyleIds={completedStyleIds}
            completedPuzzleIds={completedPuzzleIds}
            studentName={studentName}
            setStudentName={setStudentName}
            studentSchool={studentSchool}
            setStudentSchool={setStudentSchool}
            bestQuizScore={bestQuizScore}
            onFinishQuiz={(newScore) =>
              setBestQuizScore((prev) => (prev === null ? newScore : Math.max(prev, newScore)))
            }
          />
        )}

        {currentStep === 'rehber' && (
          <TeacherGuide lang={lang} highContrast={highContrast} />
        )}

        {currentStep === 'kaynakca' && (
          <References lang={lang} highContrast={highContrast} />
        )}
      </main>
    </div>
  );
}

export default App;