import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, Download, Printer, RotateCcw, Share2, XCircle } from 'lucide-react';
import { TILES_DATA } from '../data/tilesData';
import { renderCertificateBlob, triggerBlobDownload } from '../utils/certificateExport';
import type { Language, QuizQuestion, TileItem } from '../types';

interface QuizCertProps {
  lang: Language;
  highContrast: boolean;
  heybeIds: string[];
  completedStyleIds: string[];
  completedPuzzleIds: string[];
  studentName: string;
  setStudentName: (val: string) => void;
  studentSchool: string;
  setStudentSchool: (val: string) => void;
  bestQuizScore: number | null;
  onFinishQuiz: (score: number) => void;
}

interface ActiveQuizEntry {
  uid: string;
  tile: TileItem;
  question: QuizQuestion;
  optionOrder: number[];
}

const QUESTIONS_PER_ROUND = 6;
const CHOICE_LETTERS = ['A', 'B', 'C', 'D'];

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildRandomQuizRound(): ActiveQuizEntry[] {
  const fullPool: { uid: string; tile: TileItem; question: QuizQuestion }[] = [];
  TILES_DATA.forEach((tile) => {
    tile.quiz.forEach((q, idx) => {
      fullPool.push({ uid: `${tile.id}-${idx}`, tile, question: q });
    });
  });

  const shuffledPool = shuffleArray(fullPool);
  const picked: typeof fullPool = [];
  const usedTileIds = new Set<string>();

  // Önce mümkün olduğunca farklı eserlerden soru seç
  for (const entry of shuffledPool) {
    if (picked.length >= QUESTIONS_PER_ROUND) break;
    if (!usedTileIds.has(entry.tile.id)) {
      picked.push(entry);
      usedTileIds.add(entry.tile.id);
    }
  }

  // Havuzdan eksik kalırsa kalan sorulardan tamamla
  for (const entry of shuffledPool) {
    if (picked.length >= QUESTIONS_PER_ROUND) break;
    if (!picked.some((p) => p.uid === entry.uid)) {
      picked.push(entry);
    }
  }

  return picked.map((entry) => ({
    ...entry,
    optionOrder: shuffleArray(entry.question.options.tr.map((_, idx) => idx)),
  }));
}

function getRankTitle(score: number, total: number, lang: Language): string {
  const ratio = total > 0 ? score / total : 0;
  if (ratio >= 0.99) {
    return lang === 'tr' ? 'Başusta Kültür Elçisi' : 'Grand Master Cultural Ambassador';
  }
  if (ratio >= 0.65) {
    return lang === 'tr' ? 'Usta Kültür Elçisi' : 'Master Cultural Ambassador';
  }
  return lang === 'tr' ? 'Genç Kültür Elçisi' : 'Young Cultural Ambassador';
}

const SeljukStarSvg: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <g fill="#0f766e" stroke="#1e3a8a" strokeWidth="2.4" strokeLinejoin="round">
      <rect x="14" y="14" width="36" height="36" />
      <rect x="14" y="14" width="36" height="36" transform="rotate(45 32 32)" />
    </g>
    <circle cx="32" cy="32" r="8" fill="#fbf7ee" stroke="#1e3a8a" strokeWidth="2" />
  </svg>
);

export const QuizCert: React.FC<QuizCertProps> = ({
  lang,
  highContrast,
  heybeIds,
  completedStyleIds,
  completedPuzzleIds,
  studentName,
  setStudentName,
  studentSchool,
  setStudentSchool,
  bestQuizScore,
  onFinishQuiz,
}) => {
  const totalPoolSize = useMemo(
    () => TILES_DATA.reduce((sum, tile) => sum + tile.quiz.length, 0),
    []
  );

  const [roundQuestions, setRoundQuestions] = useState<ActiveQuizEntry[]>(() =>
    buildRandomQuizRound()
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOrigIdx, setSelectedOrigIdx] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [viewMode, setViewMode] = useState<'quiz' | 'cert'>('quiz');
  const [certScore, setCertScore] = useState<number>(bestQuizScore ?? 0);
  const [isExporting, setIsExporting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const currentItem = roundQuestions[currentIndex];
  const isAnswered = selectedOrigIdx !== null;
  const isLastQuestion = currentIndex === roundQuestions.length - 1;

  const showcaseTiles = useMemo(() => {
    const fromHeybe = TILES_DATA.filter((t) => heybeIds.includes(t.id));
    if (fromHeybe.length >= 3) return fromHeybe.slice(0, 6);
    const rest = TILES_DATA.filter((t) => !heybeIds.includes(t.id));
    return [...fromHeybe, ...rest].slice(0, 5);
  }, [heybeIds]);

  const dateText = useMemo(
    () =>
      new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-US', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(new Date()),
    [lang]
  );

  const rankTitle = getRankTitle(certScore, roundQuestions.length, lang);

  const handleSelectOption = (origIdx: number) => {
    if (isAnswered || !currentItem) return;
    setSelectedOrigIdx(origIdx);
    if (origIdx === currentItem.question.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (!isAnswered) return;
    if (isLastQuestion) {
      setCertScore(score);
      onFinishQuiz(score);
      setViewMode('cert');
      setStatusMessage(null);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOrigIdx(null);
    }
  };

  const handleRestartQuiz = () => {
    setRoundQuestions(buildRandomQuizRound());
    setCurrentIndex(0);
    setSelectedOrigIdx(null);
    setScore(0);
    setViewMode('quiz');
    setStatusMessage(null);
  };

  const showTempMessage = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(null), 3500);
  };

  const buildCertPayload = () => ({
    lang,
    studentName,
    studentSchool,
    rankTitle,
    score: certScore,
    totalQuestions: roundQuestions.length,
    dateText,
    showcaseTiles,
    completedStyleCount: completedStyleIds.length,
    completedPuzzleCount: completedPuzzleIds.length,
  });

  const handleDownloadPng = async () => {
    setIsExporting(true);
    try {
      const blob = await renderCertificateBlob(buildCertPayload());
      if (!blob) {
        showTempMessage(
          lang === 'tr' ? 'Görsel oluşturulamadı, lütfen tekrar deneyin.' : 'Could not generate image.'
        );
        return;
      }
      const slug = studentName
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9ğüşıöç]+/gi, '-')
        .replace(/^-+|-+$/g, '');
      const filename = slug
        ? `heybem-sanat-icazetname-${slug}.png`
        : 'heybem-sanat-icazetname.png';
      triggerBlobDownload(blob, filename);
      showTempMessage(
        lang === 'tr' ? 'İcazetname PNG olarak indirildi.' : 'Certificate downloaded as PNG.'
      );
    } finally {
      setIsExporting(false);
    }
  };

  const handleShare = async () => {
    setIsExporting(true);
    try {
      const shareTitle =
        lang === 'tr'
          ? 'Heybem Sanat — Kültür Elçisi İcazetnamesi'
          : 'Heybem Sanat — Cultural Ambassador Certificate';
      const displayName = studentName.trim();
      const shareText =
        lang === 'tr'
          ? `${displayName ? `${displayName}, ` : ''}Kubadabad’ın Konuşan Yıldızları bilgi yarışmasında ${roundQuestions.length} soruda ${certScore} doğru yaparak "${rankTitle}" unvanını kazandı!`
          : `${displayName ? `${displayName} ` : ''}scored ${certScore}/${roundQuestions.length} in The Talking Stars of Kubadabad quiz and earned "${rankTitle}"!`;

      const blob = await renderCertificateBlob(buildCertPayload());
      if (blob && typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        const file = new File([blob], 'heybem-sanat-icazetname.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: shareTitle,
            text: shareText,
            files: [file],
          });
          showTempMessage(lang === 'tr' ? 'İcazetname paylaşıldı.' : 'Certificate shared.');
          return;
        }
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: window.location.href,
        });
        showTempMessage(lang === 'tr' ? 'Paylaşım tamamlandı.' : 'Shared successfully.');
        return;
      }

      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(`${shareText} ${window.location.href}`);
        showTempMessage(
          lang === 'tr'
            ? 'Paylaşım metni ve bağlantı panoya kopyalandı.'
            : 'Share text and link copied to clipboard.'
        );
      } else if (blob) {
        triggerBlobDownload(blob, 'heybem-sanat-icazetname.png');
        showTempMessage(
          lang === 'tr'
            ? 'Paylaşım desteklenmiyor; görsel cihazınıza indirildi.'
            : 'Sharing unavailable; certificate image downloaded.'
        );
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;
      showTempMessage(
        lang === 'tr'
          ? 'Paylaşım sırasında bir sorun oluştu; PNG indir butonunu kullanabilirsiniz.'
          : 'Could not share; you can download the PNG instead.'
      );
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const displayName =
    studentName.trim() || (lang === 'tr' ? 'Kültür Elçisi Adayı' : 'Cultural Ambassador');

  return (
    <section className="space-y-8">
      {/* Üst Başlık */}
      <div
        className={`no-print border-b pb-5 flex flex-col md:flex-row md:items-end justify-between gap-4 ${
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
              ? 'Basamak IV • Kültür Elçisi İcazeti'
              : 'Step IV • Cultural Ambassador Certificate'}
          </span>
          <h2 className="text-3xl font-bold">
            {viewMode === 'quiz'
              ? lang === 'tr'
                ? 'Kubadabad Bilgi Yarışması'
                : 'Kubadabad Heritage Quiz'
              : lang === 'tr'
              ? 'Kültür Elçisi İcazetnamesi'
              : 'Cultural Ambassador Certificate'}
          </h2>
          <p className="text-sm opacity-75 mt-1">
            {viewMode === 'quiz'
              ? lang === 'tr'
                ? `${totalPoolSize} soruluk havuzdan rastgele seçilen ${roundQuestions.length} soruyu yanıtlayın ve Kültür Elçisi İcazetnamenizi kazanın.`
                : `Answer ${roundQuestions.length} random questions drawn from our ${totalPoolSize}-question pool to earn your Cultural Ambassador Certificate.`
              : lang === 'tr'
              ? 'Adınızı yazarak Selçuklu üslubundaki icazetnamenizi kişiselleştirin; PNG olarak indirin, paylaşın veya yazdırın.'
              : 'Personalize your Seljuk-style certificate, then download as PNG, share, or print.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold shrink-0">
          {viewMode === 'quiz' && bestQuizScore !== null && (
            <button
              type="button"
              onClick={() => {
                setCertScore(bestQuizScore);
                setViewMode('cert');
              }}
              className={`px-3.5 py-2 rounded-lg border transition inline-flex items-center gap-1.5 ${
                highContrast
                  ? 'border-yellow-400 text-yellow-300 hover:bg-yellow-400/15'
                  : 'border-teal-800 text-teal-900 hover:bg-teal-800/10'
              }`}
            >
              <Award className="w-4 h-4" />
              {lang === 'tr' ? 'İcazetnamemi Gör' : 'View My Certificate'}
            </button>
          )}

          {viewMode === 'cert' && (
            <button
              type="button"
              onClick={handleRestartQuiz}
              className={`px-3.5 py-2 rounded-lg border transition inline-flex items-center gap-1.5 ${
                highContrast
                  ? 'border-yellow-400 text-yellow-300 hover:bg-yellow-400/15'
                  : 'border-stone-400 hover:border-stone-800'
              }`}
            >
              <RotateCcw className="w-4 h-4" />
              {lang === 'tr' ? 'Yeni Sorularla Tekrar Dene' : 'Try 6 New Questions'}
            </button>
          )}
        </div>
      </div>

      {/* BÖLÜM 1: BİLGİ YARIŞMASI */}
      {viewMode === 'quiz' && currentItem && (
        <div className="space-y-6">
          {/* İlerleme Çubuğu */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="opacity-75">
                {lang === 'tr'
                  ? `Soru ${currentIndex + 1} / ${roundQuestions.length}`
                  : `Question ${currentIndex + 1} / ${roundQuestions.length}`}
              </span>
              <span className={highContrast ? 'text-yellow-300' : 'text-teal-800'}>
                {lang === 'tr' ? `Doğru Sayısı: ${score}` : `Score: ${score}`}
              </span>
            </div>
            <div
              className={`h-2 w-full rounded-full overflow-hidden ${
                highContrast ? 'bg-zinc-800' : 'bg-[#e6dfd1]'
              }`}
            >
              <div
                className={`h-full transition-all duration-300 ${
                  highContrast ? 'bg-yellow-400' : 'bg-teal-800'
                }`}
                style={{
                  width: `${((currentIndex + (isAnswered ? 1 : 0)) / roundQuestions.length) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* Soru Kartı: Sol Çini Görseli | Sağ Soru ve Şıklar */}
          <div
            className={`p-6 sm:p-8 rounded-2xl border grid grid-cols-1 md:grid-cols-12 gap-8 items-center ${
              highContrast ? 'bg-zinc-900 border-yellow-700' : 'bg-[#fcfaf5] border-[#e2dacb]'
            }`}
          >
            {/* Sol: İlgili Yıldız Çini Görseli */}
            <div className="md:col-span-5 flex flex-col items-center">
              <div
                className={`w-full max-w-[290px] aspect-square p-4 rounded-2xl border flex items-center justify-center ${
                  highContrast
                    ? 'bg-zinc-950 border-yellow-800'
                    : 'bg-[#f6f3ec] border-[#e5ddce]'
                }`}
              >
                <img
                  src={currentItem.tile.image}
                  alt={currentItem.tile.title[lang]}
                  width={500}
                  height={500}
                  className="w-full h-full object-contain drop-shadow-sm"
                />
              </div>
              <span className="text-xs font-semibold opacity-75 mt-3 text-center">
                {currentItem.tile.title[lang]}
              </span>
            </div>

            {/* Sağ: Soru ve Şıklar (İpucu Butonu Yok) */}
            <div className="md:col-span-7 space-y-5">
              <div>
                <span
                  className={`text-[0.6875rem] uppercase tracking-[0.16em] font-bold block mb-1.5 ${
                    highContrast ? 'text-yellow-300' : 'text-teal-800'
                  }`}
                >
                  {lang === 'tr' ? 'Kültür Mirası Sorusu' : 'Heritage Question'}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold leading-snug">
                  {currentItem.question.question[lang]}
                </h3>
              </div>

              <div className="space-y-3">
                {currentItem.optionOrder.map((origIdx, pos) => {
                  const optionText = currentItem.question.options[lang][origIdx];
                  const isCorrectOpt = origIdx === currentItem.question.correctIndex;
                  const isChosen = selectedOrigIdx === origIdx;

                  let buttonClasses = highContrast
                    ? 'bg-zinc-950 border-yellow-800 hover:border-yellow-400 cursor-pointer'
                    : 'bg-white border-[#dfd7c6] hover:border-teal-800 hover:shadow-sm cursor-pointer';

                  if (isAnswered) {
                    if (isCorrectOpt) {
                      buttonClasses = highContrast
                        ? 'bg-yellow-400/20 border-yellow-400 text-yellow-100 font-semibold cursor-default'
                        : 'bg-teal-800/10 border-teal-800 text-teal-950 font-semibold cursor-default';
                    } else if (isChosen) {
                      buttonClasses = highContrast
                        ? 'bg-rose-950 border-rose-400 text-rose-200 cursor-default'
                        : 'bg-rose-50 border-rose-600 text-rose-900 cursor-default';
                    } else {
                      buttonClasses = highContrast
                        ? 'bg-zinc-950/60 border-yellow-900/50 opacity-50 cursor-default'
                        : 'bg-white/60 border-[#e7e0d2] opacity-55 cursor-default';
                    }
                  }

                  return (
                    <button
                      key={`${currentItem.uid}-${origIdx}`}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(origIdx)}
                      className={`w-full p-4 rounded-xl border text-left text-sm sm:text-base transition flex items-center justify-between gap-3 ${buttonClasses}`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-7 h-7 rounded-full border text-xs font-bold flex items-center justify-center shrink-0 ${
                            isAnswered && isCorrectOpt
                              ? highContrast
                                ? 'bg-yellow-400 text-black border-yellow-400'
                                : 'bg-teal-800 text-white border-teal-800'
                              : isAnswered && isChosen
                              ? highContrast
                                ? 'bg-rose-400 text-black border-rose-400'
                                : 'bg-rose-600 text-white border-rose-600'
                              : highContrast
                              ? 'border-yellow-700 text-yellow-300'
                              : 'border-stone-300 text-stone-700'
                          }`}
                        >
                          {CHOICE_LETTERS[pos]}
                        </span>
                        <span className="leading-snug">{optionText}</span>
                      </span>

                      {isAnswered && isCorrectOpt && (
                        <CheckCircle2
                          className={`w-5 h-5 shrink-0 ${
                            highContrast ? 'text-yellow-300' : 'text-teal-800'
                          }`}
                        />
                      )}
                      {isAnswered && isChosen && !isCorrectOpt && (
                        <XCircle
                          className={`w-5 h-5 shrink-0 ${
                            highContrast ? 'text-rose-300' : 'text-rose-600'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-xs sm:text-sm font-medium">
                    {selectedOrigIdx === currentItem.question.correctIndex
                      ? lang === 'tr'
                        ? 'Tebrikler, doğru yanıt!'
                        : 'Well done, correct answer!'
                      : lang === 'tr'
                      ? `Doğru yanıt: ${currentItem.question.options[lang][currentItem.question.correctIndex]}`
                      : `Correct answer: ${currentItem.question.options[lang][currentItem.question.correctIndex]}`}
                  </span>

                  <button
                    type="button"
                    onClick={handleNext}
                    className={`px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition shrink-0 ${
                      highContrast
                        ? 'bg-yellow-400 text-black hover:bg-yellow-300'
                        : 'bg-teal-800 text-white hover:bg-teal-900'
                    }`}
                  >
                    {isLastQuestion
                      ? lang === 'tr'
                        ? 'İcazetnameyi Oluştur →'
                        : 'View My Certificate →'
                      : lang === 'tr'
                      ? 'Sonraki Soru →'
                      : 'Next Question →'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* BÖLÜM 2: KÜLTÜR ELÇİSİ İCAZETNAMESİ */}
      {viewMode === 'cert' && (
        <div className="space-y-6">
          {/* Kişiselleştirme ve Çıktı / Paylaşım Kontrolleri */}
          <div
            className={`no-print p-5 rounded-2xl border space-y-4 ${
              highContrast ? 'bg-zinc-900 border-yellow-700' : 'bg-[#efeae0]/80 border-[#dfd7c6]'
            }`}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider opacity-75 block">
                  {lang === 'tr' ? 'Adınız Soyadınız' : 'Your Full Name'}
                </span>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  maxLength={48}
                  placeholder={lang === 'tr' ? 'Örn. Zeynep Yılmaz' : 'e.g. Alex Taylor'}
                  className={`w-full px-3.5 py-2.5 rounded-lg border text-sm outline-none transition ${
                    highContrast
                      ? 'bg-zinc-950 border-yellow-600 text-yellow-100 placeholder:text-yellow-200/40 focus:border-yellow-400'
                      : 'bg-white border-[#d6cdbc] text-stone-900 placeholder:text-stone-400 focus:border-teal-800'
                  }`}
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider opacity-75 block">
                  {lang === 'tr' ? 'Okul / Sınıf (İsteğe Bağlı)' : 'School / Grade (Optional)'}
                </span>
                <input
                  type="text"
                  value={studentSchool}
                  onChange={(e) => setStudentSchool(e.target.value)}
                  maxLength={56}
                  placeholder={lang === 'tr' ? 'Örn. 7-A • Konya' : 'e.g. Grade 7 • Art Club'}
                  className={`w-full px-3.5 py-2.5 rounded-lg border text-sm outline-none transition ${
                    highContrast
                      ? 'bg-zinc-950 border-yellow-600 text-yellow-100 placeholder:text-yellow-200/40 focus:border-yellow-400'
                      : 'bg-white border-[#d6cdbc] text-stone-900 placeholder:text-stone-400 focus:border-teal-800'
                  }`}
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  disabled={isExporting}
                  onClick={handleDownloadPng}
                  className={`px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition inline-flex items-center gap-2 disabled:opacity-50 ${
                    highContrast
                      ? 'bg-yellow-400 text-black hover:bg-yellow-300'
                      : 'bg-teal-800 text-white hover:bg-teal-900'
                  }`}
                >
                  <Download className="w-4 h-4" />
                  {lang === 'tr' ? 'PNG Görsel İndir' : 'Download PNG'}
                </button>

                <button
                  type="button"
                  disabled={isExporting}
                  onClick={handleShare}
                  className={`px-4 py-2.5 rounded-lg border text-xs font-bold uppercase tracking-wider transition inline-flex items-center gap-2 disabled:opacity-50 ${
                    highContrast
                      ? 'border-yellow-400 text-yellow-300 hover:bg-yellow-400/15'
                      : 'border-teal-800 bg-white text-teal-900 hover:bg-teal-50'
                  }`}
                >
                  <Share2 className="w-4 h-4" />
                  {lang === 'tr' ? 'Paylaş' : 'Share'}
                </button>

                <button
                  type="button"
                  onClick={handlePrint}
                  className={`px-4 py-2.5 rounded-lg border text-xs font-bold uppercase tracking-wider transition inline-flex items-center gap-2 ${
                    highContrast
                      ? 'border-yellow-700 text-yellow-200 hover:border-yellow-400'
                      : 'border-stone-400 bg-white text-stone-800 hover:border-stone-800'
                  }`}
                >
                  <Printer className="w-4 h-4" />
                  {lang === 'tr' ? 'Yazdır / PDF' : 'Print / PDF'}
                </button>
              </div>

              {statusMessage && (
                <span
                  role="status"
                  className={`text-xs font-semibold ${
                    highContrast ? 'text-yellow-300' : 'text-teal-900'
                  }`}
                >
                  {statusMessage}
                </span>
              )}
            </div>
          </div>

          {/* SELÇUKLU İCAZETNAMESİ BELGE ÖNİZLEMESİ */}
          <div
            id="icazetname-belge"
            className="relative mx-auto max-w-4xl rounded-xl p-3 sm:p-5 bg-[#fbf7ee] text-stone-900 shadow-lg border-[4px] border-[#1e3a8a]"
          >
            {/* İkinci Firuze Çerçeve */}
            <div className="border-2 border-[#0f766e] p-2 sm:p-3">
              {/* Üçüncü Yaldızlı İç Çerçeve */}
              <div className="relative border border-[#b47b2b] px-5 py-8 sm:px-12 sm:py-10 text-center space-y-6 bg-[radial-gradient(circle_at_center,_#fdfbf6_0%,_#f6efe0_75%,_#ede3cf_100%)]">
                {/* 4 Köşe 8 Köşeli Selçuklu Yıldızı */}
                <SeljukStarSvg className="w-6 h-6 sm:w-7 sm:h-7 absolute top-3 left-3" />
                <SeljukStarSvg className="w-6 h-6 sm:w-7 sm:h-7 absolute top-3 right-3" />
                <SeljukStarSvg className="w-6 h-6 sm:w-7 sm:h-7 absolute bottom-3 left-3" />
                <SeljukStarSvg className="w-6 h-6 sm:w-7 sm:h-7 absolute bottom-3 right-3" />

                {/* Üst Amblem ve Kurumsal Başlık */}
                <div className="flex flex-col items-center space-y-2.5 pt-1">
                  <SeljukStarSvg className="w-14 h-14 sm:w-16 sm:h-16" />
                  <p className="text-[0.6875rem] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#0f766e]">
                    {lang === 'tr'
                      ? 'Konya Karatay Medresesi • 13. Yüzyıl Kubadabad Mirası'
                      : 'Konya Karatay Madrasa • 13th Century Kubadabad Heritage'}
                  </p>
                  <h3 className="font-serif text-3xl sm:text-5xl font-bold tracking-wide text-stone-900">
                    {lang === 'tr'
                      ? 'KÜLTÜR ELÇİSİ İCAZETNAMESİ'
                      : 'CULTURAL AMBASSADOR CERTIFICATE'}
                  </h3>
                  <div className="flex items-center justify-center gap-3 w-full max-w-xs pt-1">
                    <span className="h-px flex-1 bg-[#b47b2b]" />
                    <span className="w-2.5 h-2.5 rotate-45 bg-[#b47b2b]" />
                    <span className="h-px flex-1 bg-[#b47b2b]" />
                  </div>
                </div>

                {/* Öğrenci Adı ve Unvanı */}
                <div className="space-y-2">
                  <p className="text-xs sm:text-sm text-stone-600">
                    {lang === 'tr'
                      ? 'Bu icazetname, Kubadabad’ın konuşan yıldızlarını keşfeden'
                      : 'This certificate is proudly awarded to'}
                  </p>
                  <p className="font-serif text-4xl sm:text-5xl font-bold text-[#1e3a8a] border-b border-[#d6c7a8] inline-block px-6 pb-1.5">
                    {displayName}
                  </p>
                  {studentSchool.trim() && (
                    <p className="text-xs sm:text-sm font-semibold text-stone-600 pt-0.5">
                      {studentSchool.trim()}
                    </p>
                  )}
                  <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#0f766e] pt-2">
                    ✦ {rankTitle} ✦
                  </p>
                </div>

                {/* İcazet Metni */}
                <p className="max-w-2xl mx-auto text-sm sm:text-base leading-relaxed text-stone-800">
                  {lang === 'tr'
                    ? `Anadolu Selçuklu çini sanatının üslup, ikonografi ve yıldız kurgusunu başarıyla çözümleyerek bilgi yarışmasında ${roundQuestions.length} soruda ${certScore} doğru yanıt vermiş ve "${rankTitle}" unvanını taşımaya hak kazanmıştır.`
                    : `For exploring the style, iconography, and star geometry of Anatolian Seljuk tile art, scoring ${certScore} out of ${roundQuestions.length} in the heritage quiz and earning the title of "${rankTitle}".`}
                </p>

                {/* Heybedeki Yıldız Çini Rozetleri */}
                <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-1">
                  {showcaseTiles.map((tile) => (
                    <img
                      key={tile.id}
                      src={tile.image}
                      alt={tile.title[lang]}
                      title={tile.title[lang]}
                      className="w-12 h-12 sm:w-14 sm:h-14 object-contain drop-shadow-sm"
                    />
                  ))}
                </div>

                {/* Kısa Yolculuk Özeti */}
                <p className="text-xs font-semibold text-stone-600">
                  {lang === 'tr'
                    ? `Bilgi Yarışması: ${certScore}/${roundQuestions.length}  •  Üslup İncelemesi: ${completedStyleIds.length}/4  •  Restorasyon: ${completedPuzzleIds.length} Eser`
                    : `Heritage Quiz: ${certScore}/${roundQuestions.length}  •  Style Studies: ${completedStyleIds.length}/4  •  Restored Stars: ${completedPuzzleIds.length}`}
                </p>

                {/* Alt Bölüm: Tarih | İcazet Mührü | İmza */}
                <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-6 pt-4">
                  <div className="space-y-1">
                    <span className="text-[0.6875rem] font-semibold uppercase tracking-wider text-stone-500 block">
                      {lang === 'tr' ? 'Veriliş Tarihi' : 'Date Issued'}
                    </span>
                    <span className="font-serif text-lg font-semibold text-stone-900 block border-b border-[#c4b596] pb-1 mx-auto max-w-[180px]">
                      {dateText}
                    </span>
                  </div>

                  {/* Dairesel Selçuklu İcazet Mührü */}
                  <div className="flex justify-center">
                    <div className="w-24 h-24 rounded-full border-2 border-[#0f766e] bg-[#0f766e]/10 flex items-center justify-center p-1">
                      <div className="w-full h-full rounded-full border border-[#b47b2b] flex flex-col items-center justify-center leading-tight">
                        <span className="font-brand text-[0.625rem] font-medium tracking-wide text-[#0f766e]">
                          heybem sanat
                        </span>
                        <span className="font-serif text-xs font-bold text-[#1e3a8a] my-0.5">
                          {lang === 'tr' ? 'İCAZET MÜHRÜ' : 'OFFICIAL SEAL'}
                        </span>
                        <span className="text-[0.5625rem] font-semibold tracking-widest text-[#b47b2b]">
                          KUBADABAD
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[0.6875rem] font-semibold uppercase tracking-wider text-stone-500 block">
                      {lang === 'tr' ? 'Dijital Kültür Atölyesi' : 'Digital Heritage Studio'}
                    </span>
                    <span className="flex justify-center border-b border-[#c4b596] pb-1.5 pt-0.5 mx-auto max-w-[180px]">
                      <img
                        src="/images/heybem-sanat-logo.png"
                        alt="heybem sanat"
                        width={908}
                        height={154}
                        className="h-5 w-auto object-contain"
                      />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
