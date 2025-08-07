import React from 'react'

interface NumberPadProps {
  onNumberInput: (num: number) => void
  disabled?: boolean
}

const NumberPad = ({ onNumberInput, disabled = false }: NumberPadProps) => {
  return (
    <div className="grid grid-cols-3 gap-3">
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
        <button
          key={num}
          onClick={() => onNumberInput(num)}
          disabled={disabled}
          className={`aspect-square flex items-center justify-center text-xl font-bold rounded-lg transition-all ${
            disabled
              ? 'bg-gray-200 text-gray-400'
              : 'bg-secondary hover:bg-secondary/80 text-secondary-foreground'
          }`}
        >
          {num}
        </button>
      ))}
      <button
        onClick={() => onNumberInput(0)}
        disabled={disabled}
        className={`col-span-3 py-3 flex items-center justify-center text-lg font-medium rounded-lg transition-all ${
          disabled
            ? 'bg-gray-200 text-gray-400'
            : 'bg-red-500 hover:bg-red-600 text-white'
        }`}
      >
        Clear
      </button>
    </div>
  )
}

export default NumberPad