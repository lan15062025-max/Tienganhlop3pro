import { Word, Unit } from '../data';

export interface WordProgress {
  wordId: string;
  correctCount: number;
  incorrectCount: number;
  lastPracticed: string;
  mastered: boolean;
}

export interface UnitProgress {
  unitId: string;
  completedGames: string[];
  masteryPercentage: number;
}

export interface UserProgress {
  words: Record<string, WordProgress>;
  units: Record<string, UnitProgress>;
}

const STORAGE_KEY = 'smart_start_progress';

export const loadProgress = (): UserProgress => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error('Failed to parse progress', e);
    }
  }
  return { words: {}, units: {} };
};

export const saveProgress = (progress: UserProgress) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
};

export const updateWordProgress = (wordId: string, isCorrect: boolean) => {
  const progress = loadProgress();
  const wordProg = progress.words[wordId] || {
    wordId,
    correctCount: 0,
    incorrectCount: 0,
    lastPracticed: new Date().toISOString(),
    mastered: false,
  };

  if (isCorrect) {
    wordProg.correctCount += 1;
  } else {
    wordProg.incorrectCount += 1;
  }

  wordProg.lastPracticed = new Date().toISOString();
  
  // Mastery logic: e.g., 3 more corrects than incorrects
  if (wordProg.correctCount - wordProg.incorrectCount >= 3) {
    wordProg.mastered = true;
  } else {
    wordProg.mastered = false;
  }

  progress.words[wordId] = wordProg;
  saveProgress(progress);
};

export const updateUnitProgress = (unitId: string, gameType: string) => {
  const progress = loadProgress();
  const unitProg = progress.units[unitId] || {
    unitId,
    completedGames: [],
    masteryPercentage: 0,
  };

  if (!unitProg.completedGames.includes(gameType)) {
    unitProg.completedGames.push(gameType);
  }

  progress.units[unitId] = unitProg;
  saveProgress(progress);
};

export const getUnitMastery = (unit: Unit): number => {
  const progress = loadProgress();
  const unitWords = unit.words;
  const masteredCount = unitWords.filter(w => progress.words[w.id]?.mastered).length;
  return Math.round((masteredCount / unitWords.length) * 100);
};
