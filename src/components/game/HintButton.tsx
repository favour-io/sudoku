import React from 'react'
import Tooltip  from '../ui/Tooltip';

interface HintButtonProps {
  onClick: () => void
  hintsLeft: number
  disabled: boolean
}

const HintButton = ({ onClick, hintsLeft, disabled }: HintButtonProps) => {
  return (
    <Tooltip content={`Hints remaining: ${hintsLeft}`}>
      <button
        onClick={onClick}
        disabled={disabled}
        className={`px-4 py-2 rounded-lg font-medium transition-all ${
          disabled
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-blue-600 text-white hover:bg-blue-700'
        }`}
        aria-label="Get hint"
      >
        <div className="flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Hint ({hintsLeft})
        </div>
      </button>
    </Tooltip>
  )
}

export default HintButton