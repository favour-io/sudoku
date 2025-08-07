import { create } from 'zustand'
import { Difficulty, BoardType, CellPosition } from '../types/sudoku'

interface GameState {
  difficulty: Difficulty
  board: BoardType
  initialBoard: BoardType
  selectedCell: CellPosition | null
  mistakes: number
  isComplete: boolean
  setDifficulty: (level: Difficulty) => void
  setBoard: (board: BoardType) => void
  setInitialBoard: (board: BoardType) => void
  selectCell: (position: CellPosition | null) => void
  addMistake: () => void
  completeGame: () => void
  resetGame: () => void
}

export const useGameStore = create<GameState>((set) => ({
  difficulty: 'medium',
  board: Array(9).fill(0).map(() => Array(9).fill(0)),
  initialBoard: Array(9).fill(0).map(() => Array(9).fill(0)),
  selectedCell: null,
  mistakes: 0,
  isComplete: false,
  
  setDifficulty: (difficulty) => set({ difficulty }),
  setBoard: (board) => set({ board }),
  setInitialBoard: (initialBoard) => set({ initialBoard }),
  selectCell: (selectedCell) => set({ selectedCell }),
  addMistake: () => set((state) => ({ mistakes: state.mistakes + 1 })),
  completeGame: () => set({ isComplete: true }),
  resetGame: () => set({ 
    board: Array(9).fill(0).map(() => Array(9).fill(0)),
    initialBoard: Array(9).fill(0).map(() => Array(9).fill(0)),
    selectedCell: null,
    mistakes: 0,
    isComplete: false
  })
}))