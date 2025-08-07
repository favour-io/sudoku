import { render, screen, fireEvent } from '@testing-library/react';
import Board from '../components/game/Board';
import { useGameStore } from '../store/gameStore';

// Proper TypeScript mock
jest.mock('../store/gameStore', () => ({
  useGameStore: jest.fn()
}));

const mockUseGameStore = useGameStore as jest.MockedFunction<typeof useGameStore>;

describe('Board Component', () => {
  const mockProps = {
    difficulty: 'medium' as const,
    board: Array(9).fill(Array(9).fill(0)),
    initialBoard: Array(9).fill(Array(9).fill(0)),
    selectedCell: null,
    onCellSelect: jest.fn(),
    onNumberInput: jest.fn(),
    onComplete: jest.fn()
  };

  beforeEach(() => {
    mockUseGameStore.mockReturnValue({
      // Your store mock values
    });
  });

  it('renders 81 cells', () => {
    render(<Board {...mockProps} />);
    const cells = screen.getAllByRole('gridcell');
    expect(cells.length).toBe(81);
  });
});