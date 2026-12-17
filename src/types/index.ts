export type Language = 'tr' | 'en';
export type TileCategory = 'saray' | 'mitoloji' | 'doga';
export type StepId = 'giris' | 'cirak' | 'kalfa' | 'usta' | 'elci' | 'rehber' | 'kaynakca';

export interface TileHotspot {
  id: string;
  x: number; // Görsel üzerindeki yatay konum (% 0-100)
  y: number; // Görsel üzerindeki dikey konum (% 0-100)
  label: Record<Language, string>;
  detail: Record<Language, string>;
}

export interface QuizQuestion {
  question: Record<Language, string>;
  options: Record<Language, string[]>;
  correctIndex: number;
  hint: Record<Language, string>;
}

export interface IntangibleHeritageInfo {
  coreValue: Record<Language, string>;
  historicalMemory: Record<Language, string>;
}

export interface TileItem {
  id: string;
  image: string;
  category: TileCategory;
  title: Record<Language, string>;
  symbolTag: Record<Language, string>;
  shortDesc: Record<Language, string>;
  intangibleHeritage: IntangibleHeritageInfo;
  story: Record<Language, string>;
  audioUrl?: Partial<Record<Language, string>>;
  dominantColors: string[];
  hotspots: TileHotspot[];
  quiz: QuizQuestion[];
}

export interface MineralItem {
  id: string;
  name: Record<Language, string>;
  colorName: Record<Language, string>;
  hex: string;
  origin: Record<Language, string>;
  story: Record<Language, string>;
}