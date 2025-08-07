import { useState, useEffect } from 'react';
import Board from '../components/game/Board';
import ControlsPanel from '../components/game/Controls';
import DifficultySelector from '../components/game/DifficultySelector';
import { BoardType, CellValue, CellPosition, Difficulty } from '../types/sudoku';
import { generateSudoku } from '../lib/sudoku/generateBoard';
import { validateBoard, checkComplete } from '../lib/sudoku/validateBoard';

const GamePage = () => {
  const [board, setBoard] = useState<BoardType>([]);
  const [initialBoard, setInitialBoard] = useState<BoardType>([]);
  const [selectedCell, setSelectedCell] = useState<CellPosition | null>(null);
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [mistakes, setMistakes] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [hintsUsed, setHintsUsed] = useState(0);

  // Initialize game
  useEffect(() => {
    const { puzzle, solution } = generateSudoku(difficulty);
    setBoard(puzzle);
    setInitialBoard(puzzle.map(row => [...row]));
    setSelectedCell(null);
    setMistakes(0);
    setIsComplete(false);
    setHintsUsed(0);
  }, [difficulty]);

  const handleNumberInput = (num: CellValue) => {
    if (!selectedCell || isComplete) return;
    
    const { row, col } = selectedCell;
    const newBoard = [...board];
    newBoard[row][col] = num;
    setBoard(newBoard);

    if (!validateBoard(newBoard, row, col)) {
      setMistakes(prev => prev + 1);
    }

    if (checkComplete(newBoard)) {
      setIsComplete(true);
    }
  };

  const handleGetHint = () => {
    if (!selectedCell || hintsUsed >= 3) return;
    setHintsUsed(prev => prev + 1);
    // Implement hint logic
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted flex flex-col">
      <header className="container mx-auto px-4 py-6">
        <h1 className="text-3xl font-bold text-center">Sudoku Pro</h1>
      </header>

      <main className="container mx-auto px-4 py-8 flex-1">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-3/4">
            <div className="flex justify-between items-center mb-6">
              <DifficultySelector 
                difficulty={difficulty}
                onChange={setDifficulty}
              />
              <div className="flex items-center gap-4">
                <span>Mistakes: {mistakes}/3</span>
                <button 
                  onClick={handleGetHint}
                  disabled={hintsUsed >= 3 || !selectedCell}
                  className="px-3 py-1 bg-blue-500 text-white rounded disabled:bg-gray-400"
                >
                  Hint ({3 - hintsUsed} left)
                </button>
              </div>
            </div>

            <Board
              difficulty={difficulty}
              board={board}
              initialBoard={initialBoard}
              selectedCell={selectedCell}
              onCellSelect={(row, col) => setSelectedCell({ row, col })}
              onNumberInput={handleNumberInput}
              onComplete={() => setIsComplete(true)}
            />
          </div>

          <div className="lg:w-1/4 space-y-6">
            <ControlsPanel 
                onNumberInput={(num) => handleNumberInput(num as CellValue)}
              onClear={() => selectedCell && handleNumberInput(0)}
              onNewGame={() => {
                const { puzzle } = generateSudoku(difficulty);
                setBoard(puzzle);
                setInitialBoard(puzzle.map(row => [...row]));
              }}
              disabled={isComplete}
            />
          </div>
        </div>
      </main>

      {isComplete && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-8 rounded-lg text-center">
            <h2 className="text-2xl font-bold mb-4">Puzzle Complete!</h2>
            <button 
              onClick={() => {
                const { puzzle } = generateSudoku(difficulty);
                setBoard(puzzle);
                setInitialBoard(puzzle.map(row => [...row]));
                setIsComplete(false);
              }}
              className="px-4 py-2 bg-green-500 text-white rounded"
            >
              New Game
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GamePage;