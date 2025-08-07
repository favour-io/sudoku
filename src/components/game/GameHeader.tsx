import React from 'react'
import ThemeToggle from '../ui/ThemeToggle'

const GameHeader = () => {
  return (
    <header className="bg-primary text-primary-foreground py-4 shadow-md">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-red-500">
            Sudoku Pro
          </span>
        </h1>
        <div className="flex items-center space-x-4">
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

export default GameHeader