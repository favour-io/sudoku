import { FC } from 'react';

interface CellProps {
  value: number;
  initialValue: number;
  isSelected: boolean;
  hasError: boolean;
  onClick: () => void;
}

const Cell: FC<CellProps> = ({ 
  value, 
  initialValue, 
  isSelected, 
  hasError, 
  onClick 
}) => {
  const isEmpty = value === 0;
  const isInitial = initialValue !== 0;

  return (
    <div
      onClick={onClick}
      className={`
        sudoku-cell
        ${isSelected ? 'selected' : ''}
        ${isInitial ? 'filled' : ''}
        ${hasError ? 'bg-red-100 text-red-800' : ''}
        ${isEmpty ? 'text-transparent' : ''}
        relative overflow-hidden
      `}
    >
      {!isEmpty && (
        <span className="z-10">
          {value}
        </span>
      )}
      {isSelected && (
        <div className="absolute inset-0 bg-primary/10 z-0" />
      )}
    </div>
  );
};

export default Cell;