import { useState, useEffect, useCallback } from 'react';
import Cell from './Cell';
import { BoardType, CellPosition, CellValue, Difficulty } from '../../types/sudoku';
import { generateSudoku } from '../../lib/sudoku/generateBoard';
import { validateBoard } from '../../lib/sudoku/validateBoard';
interface BoardProps {
  difficulty: 'easy' | 'medium' | 'hard';
  board: BoardType;
  initialBoard: BoardType;
  selectedCell: CellPosition | null;
  onCellSelect: (row: number, col: number) => void;
  onNumberInput: (num: CellValue) => void;
  onComplete: () => void;
}

const Board = ({ 
  difficulty,
  board,
  initialBoard,
  selectedCell,
  onCellSelect,
  onNumberInput,
  onComplete 
}: BoardProps) => {
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const { puzzle, solution } = generateSudoku(difficulty);
    onNumberInput(0); // Reset any inputs
    setIsComplete(false);
  }, [difficulty]);

  const handleCellClick = (row: number, col: number) => {
    if (initialBoard[row][col] !== 0) return;
    onCellSelect(row, col);
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!selectedCell) return;

    const { row, col } = selectedCell;
    const number = parseInt(e.key);

    if (!isNaN(number) && number >= 1 && number <= 9) {
      onNumberInput(number as CellValue);
      return;
    }

    switch (e.key) {
      case 'ArrowUp':
        e.preventDefault();
        if (row > 0) onCellSelect(row - 1, col);
        break;
      case 'ArrowDown':
        e.preventDefault();
        if (row < 8) onCellSelect(row + 1, col);
        break;
      case 'ArrowLeft':
        e.preventDefault();
        if (col > 0) onCellSelect(row, col - 1);
        break;
      case 'ArrowRight':
        e.preventDefault();
        if (col < 8) onCellSelect(row, col + 1);
        break;
      case 'Backspace':
      case 'Delete':
      case '0':
        e.preventDefault();
        onNumberInput(0);
        break;
      case 'Escape':
        onCellSelect(-1, -1); // Deselect
        break;
      default:
        break;
    }
  }, [selectedCell, onCellSelect, onNumberInput]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="sudoku-board bg-game-board shadow-game" tabIndex={0}>
      {board.map((row, rowIndex) => (
        <div key={rowIndex} className="grid grid-cols-9 gap-1">
          {row.map((cell, colIndex) => (
            <Cell
              key={`${rowIndex}-${colIndex}`}
              value={cell}
              initialValue={initialBoard[rowIndex][colIndex]}
              isSelected={selectedCell?.row === rowIndex && selectedCell?.col === colIndex}
              onClick={() => handleCellClick(rowIndex, colIndex)}
              hasError={!validateBoard(board, rowIndex, colIndex)}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default Board;