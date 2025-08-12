import { useState, useEffect, useRef, useCallback } from "react";
import { Play, RotateCcw, Gamepad2 } from "lucide-react";

interface Position {
  x: number;
  y: number;
}

interface GameState {
  snake: Position[];
  food: Position;
  direction: Position;
  gameRunning: boolean;
  score: number;
  gameOver: boolean;
}

const CANVAS_SIZE = 400;
const GRID_SIZE = 20;
const GRID_COUNT = CANVAS_SIZE / GRID_SIZE;

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameLoopRef = useRef<number>();
  
  const [gameState, setGameState] = useState<GameState>({
    snake: [{ x: 10, y: 10 }],
    food: { x: 5, y: 5 },
    direction: { x: 1, y: 0 },
    gameRunning: false,
    score: 0,
    gameOver: false
  });

  const generateFood = useCallback((): Position => {
    return {
      x: Math.floor(Math.random() * GRID_COUNT),
      y: Math.floor(Math.random() * GRID_COUNT)
    };
  }, []);

  const resetGame = useCallback(() => {
    setGameState({
      snake: [{ x: 10, y: 10 }],
      food: generateFood(),
      direction: { x: 1, y: 0 },
      gameRunning: false,
      score: 0,
      gameOver: false
    });
  }, [generateFood]);

  const startGame = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      gameRunning: true,
      gameOver: false
    }));
  }, []);

  const stopGame = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      gameRunning: false,
      gameOver: true
    }));
  }, []);

  const moveSnake = useCallback(() => {
    setGameState(prev => {
      if (!prev.gameRunning || prev.gameOver) return prev;

      const newSnake = [...prev.snake];
      const head = { 
        x: newSnake[0].x + prev.direction.x, 
        y: newSnake[0].y + prev.direction.y 
      };

      // Check wall collision
      if (head.x < 0 || head.x >= GRID_COUNT || head.y < 0 || head.y >= GRID_COUNT) {
        return { ...prev, gameRunning: false, gameOver: true };
      }

      // Check self collision
      if (newSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
        return { ...prev, gameRunning: false, gameOver: true };
      }

      newSnake.unshift(head);

      // Check food collision
      if (head.x === prev.food.x && head.y === prev.food.y) {
        return {
          ...prev,
          snake: newSnake,
          food: generateFood(),
          score: prev.score + 10
        };
      } else {
        newSnake.pop();
        return {
          ...prev,
          snake: newSnake
        };
      }
    });
  }, [generateFood]);

  const changeDirection = useCallback((newDirection: Position) => {
    setGameState(prev => {
      // Prevent reversing into itself
      if (prev.direction.x === -newDirection.x && prev.direction.y === -newDirection.y) {
        return prev;
      }
      return { ...prev, direction: newDirection };
    });
  }, []);

  // Game loop
  useEffect(() => {
    if (gameState.gameRunning) {
      gameLoopRef.current = setInterval(moveSnake, 150) as any;
    } else {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
    }

    return () => {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
    };
  }, [gameState.gameRunning, moveSnake]);

  // Canvas rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = '#0F0F23'; // cosmic-900
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Draw snake
    ctx.fillStyle = '#533483'; // cosmic-600
    gameState.snake.forEach(segment => {
      ctx.fillRect(
        segment.x * GRID_SIZE,
        segment.y * GRID_SIZE,
        GRID_SIZE - 2,
        GRID_SIZE - 2
      );
    });

    // Draw food
    ctx.fillStyle = '#ef4444'; // red-500
    ctx.fillRect(
      gameState.food.x * GRID_SIZE,
      gameState.food.y * GRID_SIZE,
      GRID_SIZE - 2,
      GRID_SIZE - 2
    );

    // Draw grid lines
    ctx.strokeStyle = '#1A1A2E'; // cosmic-800
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_COUNT; i++) {
      ctx.beginPath();
      ctx.moveTo(i * GRID_SIZE, 0);
      ctx.lineTo(i * GRID_SIZE, CANVAS_SIZE);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i * GRID_SIZE);
      ctx.lineTo(CANVAS_SIZE, i * GRID_SIZE);
      ctx.stroke();
    }
  }, [gameState]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!gameState.gameRunning) return;

      switch (e.key.toLowerCase()) {
        case 'w':
        case 'arrowup':
          e.preventDefault();
          changeDirection({ x: 0, y: -1 });
          break;
        case 's':
        case 'arrowdown':
          e.preventDefault();
          changeDirection({ x: 0, y: 1 });
          break;
        case 'a':
        case 'arrowleft':
          e.preventDefault();
          changeDirection({ x: -1, y: 0 });
          break;
        case 'd':
        case 'arrowright':
          e.preventDefault();
          changeDirection({ x: 1, y: 0 });
          break;
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [gameState.gameRunning, changeDirection]);

  return (
    <div className="snake-game text-white p-4">
      <div className="text-center mb-4">
        <div className="flex items-center justify-center mb-4">
          <Gamepad2 className="w-6 h-6 mr-2 text-purple-400" />
          <h2 className="text-xl font-bold">Snake Game</h2>
        </div>
        
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center space-x-4">
            <span className="text-lg">Score: <span data-testid="snake-score" className="font-bold text-purple-400">{gameState.score}</span></span>
            <span className="text-sm opacity-75">Length: {gameState.snake.length}</span>
          </div>
          
          <div className="flex space-x-2">
            {!gameState.gameRunning && !gameState.gameOver && (
              <button
                onClick={startGame}
                className="px-4 py-2 bg-green-600 hover:bg-green-500 rounded-lg transition-colors flex items-center"
                data-testid="button-start-snake"
              >
                <Play className="w-4 h-4 mr-2" />
                Start Game
              </button>
            )}
            
            {gameState.gameOver && (
              <button
                onClick={resetGame}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors flex items-center"
                data-testid="button-restart-snake"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Play Again
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <canvas
          ref={canvasRef}
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
          className="border-2 border-cosmic-600 bg-cosmic-900 game-canvas"
          data-testid="snake-canvas"
        />
      </div>

      {gameState.gameOver && (
        <div className="text-center bg-cosmic-800 bg-opacity-50 rounded-lg p-4 mb-4">
          <h3 className="text-lg font-bold text-red-400 mb-2">Game Over!</h3>
          <p className="text-cosmic-100">Final Score: {gameState.score}</p>
        </div>
      )}

      <div className="text-center text-sm opacity-75 space-y-1">
        <p>Use WASD or Arrow Keys to move</p>
        <p>Eat the red food to grow and score points</p>
        <p>Don't hit the walls or yourself!</p>
      </div>

      {/* Touch controls for mobile */}
      <div className="grid grid-cols-3 gap-2 mt-4 max-w-xs mx-auto md:hidden">
        <div></div>
        <button
          onClick={() => changeDirection({ x: 0, y: -1 })}
          className="p-3 bg-cosmic-600 hover:bg-cosmic-500 rounded-lg transition-colors"
          data-testid="button-up"
        >
          ↑
        </button>
        <div></div>
        
        <button
          onClick={() => changeDirection({ x: -1, y: 0 })}
          className="p-3 bg-cosmic-600 hover:bg-cosmic-500 rounded-lg transition-colors"
          data-testid="button-left"
        >
          ←
        </button>
        <div></div>
        <button
          onClick={() => changeDirection({ x: 1, y: 0 })}
          className="p-3 bg-cosmic-600 hover:bg-cosmic-500 rounded-lg transition-colors"
          data-testid="button-right"
        >
          →
        </button>
        
        <div></div>
        <button
          onClick={() => changeDirection({ x: 0, y: 1 })}
          className="p-3 bg-cosmic-600 hover:bg-cosmic-500 rounded-lg transition-colors"
          data-testid="button-down"
        >
          ↓
        </button>
        <div></div>
      </div>
    </div>
  );
}
