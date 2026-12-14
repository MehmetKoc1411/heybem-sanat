import React from 'react';
import type { Language, StepId } from '../types';

interface StepTrackerProps {
  currentStep: StepId;
  setCurrentStep: (step: StepId) => void;
  lang: Language;
  highContrast: boolean;
}

export const StepTracker: React.FC<StepTrackerProps> = ({
  currentStep,
  setCurrentStep,
  lang,
  highContrast,
}) => {
  const steps: { id: StepId; num: string; label: Record<Language, string> }[] = [
    { id: 'cirak', num: 'I', label: { tr: 'Yıldızlı Sergi (Çırak)', en: 'Star Exhibition (Apprentice)' } },
    { id: 'kalfa', num: 'II', label: { tr: 'Üslup ve Stilizasyon (Kalfa)', en: 'Style & Stylization (Journeyman)' } },
    { id: 'usta', num: 'III', label: { tr: 'Yıldız Kurgusu (Usta)', en: 'Star Assembly (Master)' } },
    { id: 'elci', num: 'IV', label: { tr: 'Kültür Elçisi İcazeti', en: 'Ambassador Certificate' } },
    { id: 'rehber', num: 'V', label: { tr: 'Öğretmen Rehberi', en: 'Teacher Guide' } },
    { id: 'kaynakca', num: 'VI', label: { tr: 'Kaynakça', en: 'References' } },
  ];

  return (
    <nav
      className={`border-b ${
        highContrast ? 'bg-zinc-950 border-yellow-800' : 'bg-[#efeae0] border-[#dfd8c8]'
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 flex items-center gap-6 overflow-x-auto">
        {steps.map((step) => {
          const active = currentStep === step.id;
          return (
            <button
              key={step.id}
              onClick={() => setCurrentStep(step.id)}
              className={`py-3.5 text-sm whitespace-nowrap border-b-2 transition flex items-center gap-2 ${
                active
                  ? highContrast
                    ? 'border-yellow-400 text-yellow-300 font-bold'
                    : 'border-teal-800 text-teal-950 font-bold'
                  : 'border-transparent opacity-65 hover:opacity-100'
              }`}
            >
              <span className="font-serif italic text-base opacity-75">{step.num}.</span>
              <span>{step.label[lang]}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};