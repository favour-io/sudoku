// GameContext.tsx
import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { generateSudoku, validateBoard, checkComplete } from '@/lib/sudoku'
import type { Difficulty, CellValue, BoardState, GameStats } from '@/types'

interface GameContextType {
  board: BoardState
  initialBoard: BoardState
  selectedCell: [number, number] | null
  mistakes: number
  isComplete: boolean
  difficulty: Difficulty
  stats: GameStats
  selectCell: (row: number, col: number) => void
  inputNumber: (num: CellValue) => void
  setDifficulty: (level: Difficulty) => void
  getHint: () => void
  newGame: () => void
}

const GameContext = createContext<GameContextType>({} as GameContextType)

const gameReducer = (state: any, action: any) => {
  switch (action.type) {
    case 'NEW_GAME':
      return { ...state, ...action.payload }
    case 'SELECT_CELL':
      return { ...state, selectedCell: action.payload }
    case 'INPUT_NUMBER':
      return { ...state, board: action.payload.board, mistakes: action.payload.mistakes }
    case 'GAME_COMPLETE':
      return { ...state, isComplete: true }
    default:
      return state
  }
}

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, {
    board: [],
    initialBoard: [],
    selectedCell: null,
    mistakes: 0,
    isComplete: false,
    difficulty: 'medium',
    stats: {
      gamesPlayed: 0,
      gamesWon: 0,
      bestTime: null
    }
  })

  // Game initialization and methods would go here...

  return (
    <GameContext.Provider value={{
      ...state,
      selectCell,
      inputNumber,
      setDifficulty,
      getHint,
      newGame
    }}>
      {children}
    </GameContext.Provider>
  )
}

export const useGame = () => useContext(GameContext)