import { FC } from 'react'

interface ControlsProps {
  onNumberInput: (num: number) => void
  onClear: () => void
  onNewGame: () => void
  disabled: boolean
}

const Controls: FC<ControlsProps> = ({ 
  onNumberInput, 
  onClear, 
  onNewGame, 
  disabled 
}) => {
  return (
    <div className="space-y-4">
    <div className="grid grid-cols-3 gap-2 mb-4">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
          <button
            key={num}
            onClick={() => onNumberInput(num)}
            disabled={disabled}
            className="aspect-square flex items-center justify-center bg-primary text-primary-foreground rounded hover:bg-primary/90 disabled:opacity-50"
          >
            {num}
          </button>
        ))}
      </div>
      <div className="flex gap-2">
        <button
          onClick={onClear}
          disabled={disabled}
          className="flex-1 py-2 bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50"
        >
          Clear
        </button>
        <button
          onClick={onNewGame}
          className="flex-1 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          New Game
        </button>
      </div>
    </div>
  );
};


export default Controls  // Must have this line