export type CellValue = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
export type BoardType = CellValue[][];
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface CellPosition {
  row: number;
  col: number;
}

export interface GameStats {
  time: number;
  difficulty: Difficulty;
  mistakes: number;
  hintsUsed: number;
  date: string;
}