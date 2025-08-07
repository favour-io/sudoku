import { FC } from 'react'

interface DifficultySelectorProps {
  difficulty: 'easy' | 'medium' | 'hard'
  onChange: (difficulty: 'easy' | 'medium' | 'hard') => void
}

const DifficultySelector: FC<DifficultySelectorProps> = ({ 
  difficulty, 
  onChange 
}) => {
  return (
    <select 
      value={difficulty}
      onChange={(e) => onChange(e.target.value as any)}
      className="px-4 py-2 rounded border"
    >
      <option value="easy">Easy</option>
      <option value="medium">Medium</option>
      <option value="hard">Hard</option>
    </select>
  )
}

export default DifficultySelector