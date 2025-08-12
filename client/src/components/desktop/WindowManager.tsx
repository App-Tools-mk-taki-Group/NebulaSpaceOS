import { ReactNode } from "react";
import Window from "./Window";

interface WindowData {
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
}

interface WindowManagerProps {
  windows: Map<string, WindowData>;
  onCloseWindow: (id: string) => void;
  onFocusWindow: (id: string) => void;
}

export default function WindowManager({ 
  windows, 
  onCloseWindow, 
  onFocusWindow 
}: WindowManagerProps) {
  return (
    <div className="absolute inset-0" data-testid="window-manager">
      {Array.from(windows.entries()).map(([id, windowData]) => (
        <Window
          key={id}
          {...windowData}
          onClose={() => onCloseWindow(id)}
          onFocus={() => onFocusWindow(id)}
        />
      ))}
    </div>
  );
}
