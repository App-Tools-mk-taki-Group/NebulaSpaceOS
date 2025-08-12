import { useState, useCallback, useEffect } from "react";
import { Shuffle, RotateCcw, Trophy, Target } from "lucide-react";

interface PuzzleState {
  tiles: number[];
  emptyIndex: number;
  moves: number;
  isComplete: boolean;
  gameStarted: boolean;
}

const GRID_SIZE = 4;
const TOTAL_TILES = GRID_SIZE * GRID_SIZE;

export default function PuzzleGame() {
  const [puzzleState, setPuzzleState] = useState<PuzzleState>({
    tiles: Array.from({ length: TOTAL_TILES }, (_, i) => i),
    emptyIndex: TOTAL_TILES - 1,
    moves: 0,
    isComplete: false,
    gameStarted: false
  });

  const isSolvable = useCallback((tiles: number[]): boolean => {
    let inversions = 0;
    const flatTiles = tiles.filter(tile => tile !== 0);
    
    for (let i = 0; i < flatTiles.length - 1; i++) {
      for (let j = i + 1; j < flatTiles.length; j++) {
        if (flatTiles[i] > flatTiles[j]) {
          inversions++;
        }
      }
    }
    
    const emptyRow = Math.floor(tiles.indexOf(0) / GRID_SIZE);
    
    if (GRID_SIZE % 2 === 1) {
      return inversions % 2 === 0;
    } else {
      return (inversions + emptyRow) % 2 === 1;
    }
  }, []);

  const shuffleTiles = useCallback(() => {
    let newTiles: number[];
    do {
      newTiles = Array.from({ length: TOTAL_TILES }, (_, i) => i);
      
      // Fisher-Yates shuffle
      for (let i = newTiles.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newTiles[i], newTiles[j]] = [newTiles[j], newTiles[i]];
      }
    } while (!isSolvable(newTiles) || isCompleted(newTiles));
    
    setPuzzleState({
      tiles: newTiles,
      emptyIndex: newTiles.indexOf(0),
      moves: 0,
      isComplete: false,
      gameStarted: true
    });
  }, [isSolvable]);

  const isCompleted = useCallback((tiles: number[]): boolean => {
    for (let i = 0; i < tiles.length - 1; i++) {
      if (tiles[i] !== i + 1) return false;
    }
    return tiles[tiles.length - 1] === 0;
  }, []);

  const getAdjacentIndices = useCallback((index: number): number[] => {
    const row = Math.floor(index / GRID_SIZE);
    const col = index % GRID_SIZE;
    const adjacent: number[] = [];
    
    // Up
    if (row > 0) adjacent.push(index - GRID_SIZE);
    // Down
    if (row < GRID_SIZE - 1) adjacent.push(index + GRID_SIZE);
    // Left
    if (col > 0) adjacent.push(index - 1);
    // Right
    if (col < GRID_SIZE - 1) adjacent.push(index + 1);
    
    return adjacent;
  }, []);

  const moveTile = useCallback((tileIndex: number) => {
    setPuzzleState(prev => {
      if (!prev.gameStarted || prev.isComplete) return prev;
      
      const adjacentToEmpty = getAdjacentIndices(prev.emptyIndex);
      
      if (!adjacentToEmpty.includes(tileIndex)) return prev;
      
      const newTiles = [...prev.tiles];
      [newTiles[tileIndex], newTiles[prev.emptyIndex]] = [newTiles[prev.emptyIndex], newTiles[tileIndex]];
      
      const newMoves = prev.moves + 1;
      const completed = isCompleted(newTiles);
      
      return {
        tiles: newTiles,
        emptyIndex: tileIndex,
        moves: newMoves,
        isComplete: completed,
        gameStarted: prev.gameStarted
      };
    });
  }, [getAdjacentIndices, isCompleted]);

  const resetGame = useCallback(() => {
    setPuzzleState({
      tiles: Array.from({ length: TOTAL_TILES }, (_, i) => i),
      emptyIndex: TOTAL_TILES - 1,
      moves: 0,
      isComplete: false,
      gameStarted: false
    });
  }, []);

  const getScoreRating = (moves: number): { rating: string; color: string } => {
    if (moves <= 50) return { rating: "Excellent!", color: "text-green-400" };
    if (moves <= 100) return { rating: "Good!", color: "text-blue-400" };
    if (moves <= 200) return { rating: "Fair", color: "text-yellow-400" };
    return { rating: "Keep Trying!", color: "text-red-400" };
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!puzzleState.gameStarted || puzzleState.isComplete) return;
      
      const emptyRow = Math.floor(puzzleState.emptyIndex / GRID_SIZE);
      const emptyCol = puzzleState.emptyIndex % GRID_SIZE;
      let targetIndex = -1;
      
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (emptyRow < GRID_SIZE - 1) {
            targetIndex = puzzleState.emptyIndex + GRID_SIZE;
          }
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (emptyRow > 0) {
            targetIndex = puzzleState.emptyIndex - GRID_SIZE;
          }
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (emptyCol < GRID_SIZE - 1) {
            targetIndex = puzzleState.emptyIndex + 1;
          }
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (emptyCol > 0) {
            targetIndex = puzzleState.emptyIndex - 1;
          }
          break;
      }
      
      if (targetIndex !== -1) {
        e.preventDefault();
        moveTile(targetIndex);
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [puzzleState.gameStarted, puzzleState.isComplete, puzzleState.emptyIndex, moveTile]);

  return (
    <div className="puzzle-game text-white p-4">
      <div className="text-center mb-4">
        <div className="flex items-center justify-center mb-4">
          <Target className="w-6 h-6 mr-2 text-purple-400" />
          <h2 className="text-xl font-bold">15-Puzzle</h2>
        </div>
        
        <div className="flex justify-center items-center space-x-6 mb-4">
          <div className="text-center">
            <span className="block text-xs opacity-75">Moves</span>
            <span data-testid="puzzle-moves" className="font-bold text-purple-400">{puzzleState.moves}</span>
          </div>
          
          {puzzleState.isComplete && (
            <div className="text-center">
              <span className="block text-xs opacity-75">Rating</span>
              <span className={`font-bold ${getScoreRating(puzzleState.moves).color}`}>
                {getScoreRating(puzzleState.moves).rating}
              </span>
            </div>
          )}
        </div>
        
        <div className="flex justify-center space-x-2 mb-4">
          {!puzzleState.gameStarted && (
            <button
              onClick={shuffleTiles}
              className="px-4 py-2 bg-green-600 hover:bg-green-500 rounded-lg transition-colors flex items-center"
              data-testid="button-start-puzzle"
            >
              <Shuffle className="w-4 h-4 mr-2" />
              Start Game
            </button>
          )}
          
          {puzzleState.gameStarted && (
            <>
              <button
                onClick={shuffleTiles}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors flex items-center"
                data-testid="button-shuffle-puzzle"
              >
                <Shuffle className="w-4 h-4 mr-2" />
                New Game
              </button>
              
              <button
                onClick={resetGame}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-500 rounded-lg transition-colors flex items-center"
                data-testid="button-reset-puzzle"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset
              </button>
            </>
          )}
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <div 
          className="grid grid-cols-4 gap-1 p-4 bg-cosmic-800 bg-opacity-30 rounded-lg border-2 border-cosmic-600"
          style={{ width: 'fit-content' }}
        >
          {puzzleState.tiles.map((tile, index) => {
            const isEmpty = tile === 0;
            const isAdjacent = puzzleState.gameStarted && 
              getAdjacentIndices(puzzleState.emptyIndex).includes(index);
            
            return (
              <div
                key={index}
                onClick={() => moveTile(index)}
                className={`
                  w-16 h-16 flex items-center justify-center text-xl font-bold rounded-lg transition-all
                  ${isEmpty 
                    ? 'bg-transparent' 
                    : `bg-cosmic-600 hover:bg-cosmic-500 ${isAdjacent ? 'cursor-pointer ring-2 ring-purple-400' : 'cursor-default'}`
                  }
                  ${puzzleState.isComplete && !isEmpty ? 'bg-green-600' : ''}
                `}
                data-testid={`puzzle-tile-${tile}`}
              >
                {!isEmpty && tile}
              </div>
            );
          })}
        </div>
      </div>

      {puzzleState.isComplete && (
        <div className="text-center bg-cosmic-800 bg-opacity-50 rounded-lg p-4 mb-4">
          <div className="flex items-center justify-center mb-2">
            <Trophy className="w-6 h-6 mr-2 text-yellow-400" />
            <h3 className="text-lg font-bold text-green-400">Puzzle Completed!</h3>
          </div>
          <p className="text-cosmic-100">Completed in {puzzleState.moves} moves</p>
          <p className={`font-medium ${getScoreRating(puzzleState.moves).color}`}>
            {getScoreRating(puzzleState.moves).rating}
          </p>
        </div>
      )}

      {!puzzleState.gameStarted && (
        <div className="text-center bg-cosmic-800 bg-opacity-50 rounded-lg p-4 mb-4">
          <h3 className="text-lg font-bold mb-2">How to Play</h3>
          <div className="text-sm space-y-1 opacity-90">
            <p>• Click on tiles adjacent to the empty space to move them</p>
            <p>• Use WASD or arrow keys to move tiles</p>
            <p>• Arrange numbers 1-15 in order</p>
            <p>• Complete in fewer moves for a better score!</p>
          </div>
        </div>
      )}

      <div className="text-center text-sm opacity-75 space-y-1">
        <p>Click adjacent tiles or use WASD/Arrow keys</p>
        <p>Arrange numbers 1-15 in sequential order</p>
        {puzzleState.gameStarted && !puzzleState.isComplete && (
          <p className="text-purple-400">
            Tiles with purple rings can be moved
          </p>
        )}
      </div>
    </div>
  );
}
