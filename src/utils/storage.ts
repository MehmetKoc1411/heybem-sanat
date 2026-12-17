import { TILES_DATA } from '../data/tilesData';
import type { Language, StepId } from '../types';

const STORAGE_KEY = 'heybem-sanat:state:v1';

export interface PersistedAppState {
  lang: Language;
  highContrast: boolean;
  largeText: boolean;
  currentStep: StepId;
  selectedTileId: string;
  heybeIds: string[];
  completedStyleIds: string[];
  completedPuzzleIds: string[];
  matchRoundSeed: number;
  matchedTileIds: string[];
  studentName: string;
  studentSchool: string;
  bestQuizScore: number | null;
}

const VALID_STEPS: StepId[] = ['giris', 'cirak', 'kalfa', 'usta', 'elci', 'rehber', 'kaynakca'];
const VALID_TILE_IDS = new Set(TILES_DATA.map((t) => t.id));

export const DEFAULT_APP_STATE: PersistedAppState = {
  lang: 'tr',
  highContrast: false,
  largeText: false,
  currentStep: 'giris',
  selectedTileId: TILES_DATA[0].id,
  heybeIds: [TILES_DATA[0].id],
  completedStyleIds: [],
  completedPuzzleIds: [],
  matchRoundSeed: 0,
  matchedTileIds: [],
  studentName: '',
  studentSchool: '',
  bestQuizScore: null,
};

function filterValidTileIds(value: unknown): string[] | null {
  if (!Array.isArray(value)) return null;
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of value) {
    if (typeof item === 'string' && VALID_TILE_IDS.has(item) && !seen.has(item)) {
      seen.add(item);
      result.push(item);
    }
  }
  return result;
}

export function loadAppState(): PersistedAppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_APP_STATE;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return DEFAULT_APP_STATE;
    const data = parsed as Record<string, unknown>;

    const lang: Language = data.lang === 'en' ? 'en' : 'tr';
    const highContrast = typeof data.highContrast === 'boolean' ? data.highContrast : false;
    const largeText = typeof data.largeText === 'boolean' ? data.largeText : false;
    const currentStep: StepId =
      typeof data.currentStep === 'string' && VALID_STEPS.includes(data.currentStep as StepId)
        ? (data.currentStep as StepId)
        : DEFAULT_APP_STATE.currentStep;
    const selectedTileId =
      typeof data.selectedTileId === 'string' && VALID_TILE_IDS.has(data.selectedTileId)
        ? data.selectedTileId
        : DEFAULT_APP_STATE.selectedTileId;

    const heybeIds = filterValidTileIds(data.heybeIds) ?? DEFAULT_APP_STATE.heybeIds;
    const completedStyleIds =
      filterValidTileIds(data.completedStyleIds) ??
      filterValidTileIds(data.glazedTileIds) ??
      [];
    const completedPuzzleIds = filterValidTileIds(data.completedPuzzleIds) ?? [];
    const matchedTileIds = filterValidTileIds(data.matchedTileIds) ?? [];
    const matchRoundSeed =
      typeof data.matchRoundSeed === 'number' &&
      Number.isInteger(data.matchRoundSeed) &&
      data.matchRoundSeed >= 0
        ? data.matchRoundSeed
        : 0;
    const studentName = typeof data.studentName === 'string' ? data.studentName.slice(0, 48) : '';
    const studentSchool =
      typeof data.studentSchool === 'string' ? data.studentSchool.slice(0, 56) : '';
    const bestQuizScore =
      typeof data.bestQuizScore === 'number' &&
      Number.isInteger(data.bestQuizScore) &&
      data.bestQuizScore >= 0 &&
      data.bestQuizScore <= 6
        ? data.bestQuizScore
        : null;

    return {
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
    };
  } catch {
    return DEFAULT_APP_STATE;
  }
}

export function saveAppState(state: PersistedAppState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Depolama kotası veya gizli mod hatalarını sessizce yoksay
  }
}
