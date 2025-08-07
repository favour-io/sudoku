import { useState, useEffect } from 'react';
import { generateSudoku } from '../lib/generateBoard';
import { checkComplete, validateBoard } from '../lib/validateBoard';
import { BoardType, Difficulty } from '../types/sudoku';

const useSudoku = (initialDifficulty: Difficulty = 'medium') => {
  const [difficulty, setDifficulty] = useState<Difficulty>(initialDifficulty);
  const [board, setBoard] = useState<BoardType>([]);
  const [solution, setSolution] = useState<BoardType>([]);
  const [initialBoard, setInitialBoard] = useState<BoardType>([]);
  const [selectedCell, setSelectedCell] = useState<[number, number] | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [hintsUsed, setHintsUsed] = useState(0);

  // Initialize game
  const initGame = (difficultyLevel: Difficulty) => {
    const { puzzle, solution: sol } = generateSudoku(difficultyLevel);
    setBoard(puzzle);
    setSolution(sol);
    setInitialBoard(puzzle.map(row => [...row]));
    setSelectedCell(null);
    setMistakes(0);
    setIsComplete(false);
    setHintsUsed(0);
  };

  useEffect(() => {
    initGame(difficulty);
  }, [difficulty]);

  const handleCellSelect = (row: number, col: number) => {
    if (initialBoard[row][col] !== 0) return;
    setSelectedCell([row, col]);
  };

  const handleNumberInput = (num: number) => {
    if (!selectedCell || isComplete) return;
    
    const [row, col] = selectedCell;
    const newBoard = [...board];
    newBoard[row][col] = num;
    setBoard(newBoard);

    // Validate move
    if (!validateBoard(newBoard, row, col)) {
      setMistakes(prev => prev + 1);
    }

    // Check if complete
    if (checkComplete(newBoard)) {
      setIsComplete(true);
    }
  };

  const getHint = () => {
    if (!selectedCell || isComplete) return;
    
    const [row, col] = selectedCell;
    const newBoard = [...board];
    newBoard[row][col] = solution[row][col];
    setBoard(newBoard);
    setHintsUsed(prev => prev + 1);

    // Check if complete
    if (checkComplete(newBoard)) {
      setIsComplete(true);
    }
  };

  return {
    board,
    initialBoard,
    selectedCell,
    mistakes,
    isComplete,
    hintsUsed,
    difficulty,
    setDifficulty,
    handleCellSelect,
    handleNumberInput,
    getHint,
    initGame,
  };
};

export default useSudoku;