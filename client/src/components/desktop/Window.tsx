import { ReactNode, useState, useRef, useEffect } from "react";
import { X, Minus, Square, Maximize2 } from "lucide-react";

interface WindowProps {
  id: string;
  title: string;
  content: ReactNode;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  isMinimized: boolean;
  isMaximized: boolean;
  onClose: () => void;
  onFocus: () => void;
}

export default function Window({
  id,
  title,
  content,
  x,
  y,
  width,
  height,
  zIndex,
  isMinimized,
  isMaximized,
  onClose,
  onFocus
}: WindowProps) {
  const [position, setPosition] = useState({ x, y });
  const [size, setSize] = useState({ width, height });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isScaled, setIsScaled] = useState(false);
  
  const windowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      
      setPosition({
        x: e.clientX - dragOffset.x,
        y: e.clientY - dragOffset.y
      });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset]);

  const handleMouseDown = (e: React.MouseEvent) => {
    const rect = windowRef.current?.getBoundingClientRect();
    if (rect) {
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
      setIsDragging(true);
      onFocus();
    }
  };

  const toggleScale = () => {
    setIsScaled(!isScaled);
  };

  if (isMinimized) return null;

  return (
    <div
      ref={windowRef}
      className={`window glass-morphism window-shadow animate-fadeIn ${isScaled ? 'scale-110' : ''}`}
      style={{
        left: position.x,
        top: position.y,
        width: isMaximized ? '100vw' : size.width,
        height: isMaximized ? '100vh' : size.height,
        zIndex,
        transform: isScaled ? 'scale(1.2)' : 'scale(1)',
        transition: 'transform 0.3s ease'
      }}
      onClick={onFocus}
      data-testid={`window-${id}`}
    >
      {/* Window Header */}
      <div
        className="window-header bg-cosmic-800 bg-opacity-50 p-3 rounded-t-2xl flex justify-between items-center cursor-move"
        onMouseDown={handleMouseDown}
        data-testid={`window-header-${id}`}
      >
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded-full" />
          <div className="w-3 h-3 bg-yellow-500 rounded-full" />
          <div className="w-3 h-3 bg-green-500 rounded-full" />
        </div>
        
        <h3 className="text-white font-medium capitalize">{title}</h3>
        
        <div className="flex space-x-2">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleScale();
            }}
            className="text-white hover:bg-white hover:bg-opacity-20 p-1 rounded"
            data-testid={`button-scale-${id}`}
          >
            <Maximize2 size={14} />
          </button>
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onClose();
            }}
            className="text-white hover:bg-red-500 p-1 rounded"
            data-testid={`button-close-${id}`}
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Window Content */}
      <div 
        className="window-content p-4 overflow-auto"
        style={{ height: 'calc(100% - 60px)' }}
        data-testid={`window-content-${id}`}
      >
        {content}
      </div>
    </div>
  );
}
