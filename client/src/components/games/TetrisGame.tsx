import { useState, useEffect, useRef, useCallback } from "react";
import { Play, RotateCcw, Square } from "lucide-react";

interface Position {
  x: number;
  y: number;
}

interface Piece {
  shape: number[][];
  x: number;
  y: number;
  color: string;
}

interface GameState {
  board: number[][];
  currentPiece: Piece | null;
  nextPiece: Piece | null;
  score: number;
  lines: number;
  level: number;
  gameRunning: boolean;
  gameOver: boolean;
  dropTime: number;
}

const BOARD_WIDTH = 10;
const BOARD_HEIGHT = 20;
const CELL_SIZE = 30;

const TETROMINOS = {
  I: { shape: [[1, 1, 1, 1]], color: '#00FFFF' },
  O: { shape: [[1, 1], [1, 1]], color: '#FFFF00' },
  T: { shape: [[0, 1, 0], [1, 1, 1]], color: '#800080' },
  S: { shape: [[0, 1, 1], [1, 1, 0]], color: '#00FF00' },
  Z: { shape: [[1, 1, 0], [0, 1, 1]], color: '#FF0000' },
  J: { shape: [[1, 0, 0], [1, 1, 1]], color: '#0000FF' },
  L: { shape: [[0, 0, 1], [1, 1, 1]], color: '#FFA500' }
};

export default function TetrisGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameLoopRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);

  const [gameState, setGameState] = useState<GameState>({
    board: Array(BOARD_HEIGHT).fill(null).map(() => Array(BOARD_WIDTH).fill(0)),
    currentPiece: null,
    nextPiece: null,
    score: 0,
    lines: 0,
    level: 1,
    gameRunning: false,
    gameOver: false,
    dropTime: 1000
  });

  const getRandomPiece = useCallback((): Piece => {
    const pieces = Object.keys(TETROMINOS) as (keyof typeof TETROMINOS)[];
    const randomPiece = pieces[Math.floor(Math.random() * pieces.length)];
    const template = TETROMINOS[randomPiece];
    
    return {
      shape: template.shape.map(row => [...row]),
      x: Math.floor(BOARD_WIDTH / 2) - Math.floor(template.shape[0].length / 2),
      y: 0,
      color: template.color
    };
  }, []);

  const isValidPosition = useCallback((piece: Piece, board: number[][], deltaX = 0, deltaY = 0): boolean => {
    for (let y = 0; y < piece.shape.length; y++) {
      for (let x = 0; x < piece.shape[y].length; x++) {
        if (piece.shape[y][x]) {
          const newX = piece.x + x + deltaX;
          const newY = piece.y + y + deltaY;
          
          if (newX < 0 || newX >= BOARD_WIDTH || newY >= BOARD_HEIGHT) {
            return false;
          }
          
          if (newY >= 0 && board[newY][newX]) {
            return false;
          }
        }
      }
    }
    return true;
  }, []);

  const rotatePiece = useCallback((piece: Piece): Piece => {
    const rotated = piece.shape[0].map((_, i) =>
      piece.shape.map(row => row[i]).reverse()
    );
    
    return {
      ...piece,
      shape: rotated
    };
  }, []);

  const placePiece = useCallback((piece: Piece, board: number[][]): number[][] => {
    const newBoard = board.map(row => [...row]);
    
    for (let y = 0; y < piece.shape.length; y++) {
      for (let x = 0; x < piece.shape[y].length; x++) {
        if (piece.shape[y][x]) {
          const boardY = piece.y + y;
          const boardX = piece.x + x;
          if (boardY >= 0) {
            newBoard[boardY][boardX] = 1;
          }
        }
      }
    }
    
    return newBoard;
  }, []);

  const clearLines = useCallback((board: number[][]): { newBoard: number[][]; linesCleared: number } => {
    const newBoard = [...board];
    let linesCleared = 0;
    
    for (let y = BOARD_HEIGHT - 1; y >= 0; y--) {
      if (newBoard[y].every(cell => cell === 1)) {
        newBoard.splice(y, 1);
        newBoard.unshift(Array(BOARD_WIDTH).fill(0));
        linesCleared++;
        y++; // Check the same line again
      }
    }
    
    return { newBoard, linesCleared };
  }, []);

  const resetGame = useCallback(() => {
    setGameState({
      board: Array(BOARD_HEIGHT).fill(null).map(() => Array(BOARD_WIDTH).fill(0)),
      currentPiece: null,
      nextPiece: null,
      score: 0,
      lines: 0,
      level: 1,
      gameRunning: false,
      gameOver: false,
      dropTime: 1000
    });
  }, []);

  const startGame = useCallback(() => {
    const firstPiece = getRandomPiece();
    const secondPiece = getRandomPiece();
    
    setGameState(prev => ({
      ...prev,
      currentPiece: firstPiece,
      nextPiece: secondPiece,
      gameRunning: true,
      gameOver: false
    }));
  }, [getRandomPiece]);

  const movePiece = useCallback((deltaX: number, deltaY: number) => {
    setGameState(prev => {
      if (!prev.currentPiece || !prev.gameRunning) return prev;
      
      if (isValidPosition(prev.currentPiece, prev.board, deltaX, deltaY)) {
        return {
          ...prev,
          currentPiece: {
            ...prev.currentPiece,
            x: prev.currentPiece.x + deltaX,
            y: prev.currentPiece.y + deltaY
          }
        };
      }
      
      return prev;
    });
  }, [isValidPosition]);

  const rotatePieceInGame = useCallback(() => {
    setGameState(prev => {
      if (!prev.currentPiece || !prev.gameRunning) return prev;
      
      const rotated = rotatePiece(prev.currentPiece);
      
      if (isValidPosition(rotated, prev.board)) {
        return {
          ...prev,
          currentPiece: rotated
        };
      }
      
      return prev;
    });
  }, [rotatePiece, isValidPosition]);

  const dropPiece = useCallback(() => {
    setGameState(prev => {
      if (!prev.currentPiece || !prev.gameRunning) return prev;
      
      if (isValidPosition(prev.currentPiece, prev.board, 0, 1)) {
        return {
          ...prev,
          currentPiece: {
            ...prev.currentPiece,
            y: prev.currentPiece.y + 1
          }
        };
      } else {
        // Place the piece
        const newBoard = placePiece(prev.currentPiece, prev.board);
        const { newBoard: clearedBoard, linesCleared } = clearLines(newBoard);
        
        // Check for game over
        if (prev.nextPiece && !isValidPosition(prev.nextPiece, clearedBoard)) {
          return {
            ...prev,
            board: clearedBoard,
            gameRunning: false,
            gameOver: true
          };
        }
        
        const newScore = prev.score + (linesCleared * 100 * prev.level);
        const newLines = prev.lines + linesCleared;
        const newLevel = Math.floor(newLines / 10) + 1;
        const newDropTime = Math.max(100, 1000 - (newLevel - 1) * 100);
        
        return {
          ...prev,
          board: clearedBoard,
          currentPiece: prev.nextPiece,
          nextPiece: getRandomPiece(),
          score: newScore,
          lines: newLines,
          level: newLevel,
          dropTime: newDropTime
        };
      }
    });
  }, [isValidPosition, placePiece, clearLines, getRandomPiece]);

  // Game loop
  useEffect(() => {
    const gameLoop = (currentTime: number) => {
      if (!gameState.gameRunning) return;
      
      if (currentTime - lastTimeRef.current > gameState.dropTime) {
        dropPiece();
        lastTimeRef.current = currentTime;
      }
      
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };
    
    if (gameState.gameRunning) {
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    }
    
    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [gameState.gameRunning, gameState.dropTime, dropPiece]);

  // Canvas rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = '#0F0F23';
    ctx.fillRect(0, 0, BOARD_WIDTH * CELL_SIZE, BOARD_HEIGHT * CELL_SIZE);

    // Draw board
    for (let y = 0; y < BOARD_HEIGHT; y++) {
      for (let x = 0; x < BOARD_WIDTH; x++) {
        if (gameState.board[y][x]) {
          ctx.fillStyle = '#533483';
          ctx.fillRect(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE - 1, CELL_SIZE - 1);
        }
      }
    }

    // Draw current piece
    if (gameState.currentPiece) {
      ctx.fillStyle = gameState.currentPiece.color;
      for (let y = 0; y < gameState.currentPiece.shape.length; y++) {
        for (let x = 0; x < gameState.currentPiece.shape[y].length; x++) {
          if (gameState.currentPiece.shape[y][x]) {
            const drawX = (gameState.currentPiece.x + x) * CELL_SIZE;
            const drawY = (gameState.currentPiece.y + y) * CELL_SIZE;
            ctx.fillRect(drawX, drawY, CELL_SIZE - 1, CELL_SIZE - 1);
          }
        }
      }
    }

    // Draw grid
    ctx.strokeStyle = '#1A1A2E';
    ctx.lineWidth = 1;
    for (let i = 0; i <= BOARD_WIDTH; i++) {
      ctx.beginPath();
      ctx.moveTo(i * CELL_SIZE, 0);
      ctx.lineTo(i * CELL_SIZE, BOARD_HEIGHT * CELL_SIZE);
      ctx.stroke();
    }
    for (let i = 0; i <= BOARD_HEIGHT; i++) {
      ctx.beginPath();
      ctx.moveTo(0, i * CELL_SIZE);
      ctx.lineTo(BOARD_WIDTH * CELL_SIZE, i * CELL_SIZE);
      ctx.stroke();
    }
  }, [gameState]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!gameState.gameRunning) return;

      switch (e.key.toLowerCase()) {
        case 'a':
        case 'arrowleft':
          e.preventDefault();
          movePiece(-1, 0);
          break;
        case 'd':
        case 'arrowright':
          e.preventDefault();
          movePiece(1, 0);
          break;
        case 's':
        case 'arrowdown':
          e.preventDefault();
          movePiece(0, 1);
          break;
        case 'w':
        case 'arrowup':
        case ' ':
          e.preventDefault();
          rotatePieceInGame();
          break;
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [gameState.gameRunning, movePiece, rotatePieceInGame]);

  return (
    <div className="tetris-game text-white p-4">
      <div className="text-center mb-4">
        <div className="flex items-center justify-center mb-4">
          <Square className="w-6 h-6 mr-2 text-purple-400" />
          <h2 className="text-xl font-bold">Tetris</h2>
        </div>
        
        <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
          <div>
            <span className="block text-xs opacity-75">Score</span>
            <span data-testid="tetris-score" className="font-bold text-purple-400">{gameState.score}</span>
          </div>
          <div>
            <span className="block text-xs opacity-75">Lines</span>
            <span data-testid="tetris-lines" className="font-bold text-blue-400">{gameState.lines}</span>
          </div>
          <div>
            <span className="block text-xs opacity-75">Level</span>
            <span data-testid="tetris-level" className="font-bold text-green-400">{gameState.level}</span>
          </div>
        </div>
        
        <div className="flex justify-center space-x-2 mb-4">
          {!gameState.gameRunning && !gameState.gameOver && (
            <button
              onClick={startGame}
              className="px-4 py-2 bg-green-600 hover:bg-green-500 rounded-lg transition-colors flex items-center"
              data-testid="button-start-tetris"
            >
              <Play className="w-4 h-4 mr-2" />
              Start Game
            </button>
          )}
          
          {gameState.gameOver && (
            <button
              onClick={resetGame}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors flex items-center"
              data-testid="button-restart-tetris"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Play Again
            </button>
          )}
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <canvas
          ref={canvasRef}
          width={BOARD_WIDTH * CELL_SIZE}
          height={BOARD_HEIGHT * CELL_SIZE}
          className="border-2 border-cosmic-600 bg-cosmic-900 game-canvas"
          data-testid="tetris-canvas"
        />
      </div>

      {gameState.gameOver && (
        <div className="text-center bg-cosmic-800 bg-opacity-50 rounded-lg p-4 mb-4">
          <h3 className="text-lg font-bold text-red-400 mb-2">Game Over!</h3>
          <p className="text-cosmic-100">Final Score: {gameState.score}</p>
          <p className="text-cosmic-100">Lines Cleared: {gameState.lines}</p>
        </div>
      )}

      <div className="text-center text-sm opacity-75 space-y-1">
        <p>A/D or ←/→: Move left/right</p>
        <p>S or ↓: Soft drop</p>
        <p>W, ↑, or Space: Rotate piece</p>
        <p>Clear horizontal lines to score!</p>
      </div>

      {/* Touch controls for mobile */}
      <div className="grid grid-cols-4 gap-2 mt-4 max-w-sm mx-auto md:hidden">
        <button
          onClick={() => movePiece(-1, 0)}
          className="p-3 bg-cosmic-600 hover:bg-cosmic-500 rounded-lg transition-colors"
          data-testid="button-move-left"
        >
          ←
        </button>
        <button
          onClick={() => movePiece(0, 1)}
          className="p-3 bg-cosmic-600 hover:bg-cosmic-500 rounded-lg transition-colors"
          data-testid="button-move-down"
        >
          ↓
        </button>
        <button
          onClick={() => movePiece(1, 0)}
          className="p-3 bg-cosmic-600 hover:bg-cosmic-500 rounded-lg transition-colors"
          data-testid="button-move-right"
        >
          →
        </button>
        <button
          onClick={rotatePieceInGame}
          className="p-3 bg-purple-600 hover:bg-purple-500 rounded-lg transition-colors"
          data-testid="button-rotate"
        >
          ↻
        </button>
      </div>
    </div>
  );
}
