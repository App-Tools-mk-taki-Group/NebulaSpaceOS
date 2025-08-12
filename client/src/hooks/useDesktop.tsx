import { useState, useCallback } from "react";
import { ReactNode } from "react";
import Calendar from "@/components/apps/Calendar";
import Calculator from "@/components/apps/Calculator";
import Translator from "@/components/apps/Translator";
import Chat from "@/components/apps/Chat";
import TextEditor from "@/components/apps/TextEditor";
import Settings from "@/components/apps/Settings";
import About from "@/components/apps/About";
import Shop from "@/components/apps/Shop";
import SnakeGame from "@/components/games/SnakeGame";
import TetrisGame from "@/components/games/TetrisGame";
import PuzzleGame from "@/components/games/PuzzleGame";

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

export function useDesktop() {
  const [windows, setWindows] = useState<Map<string, WindowData>>(new Map());
  const [scale, setScale] = useState(1);
  const [showAppGrid, setShowAppGrid] = useState(false);
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [zIndexCounter, setZIndexCounter] = useState(1000);

  const createAppContent = (appName: string): ReactNode => {
    switch (appName) {
      case 'calendar':
        return <Calendar />;
      case 'calculator':
        return <Calculator />;
      case 'translator':
        return <Translator />;
      case 'chat':
        return <Chat />;
      case 'texteditor':
        return <TextEditor />;
      case 'settings':
        return <Settings onScaleChange={setScale} />;
      case 'about':
        return <About />;
      case 'shop':
        return <Shop />;
      case 'snake':
        return <SnakeGame />;
      case 'tetris':
        return <TetrisGame />;
      case 'puzzle':
        return <PuzzleGame />;
      default:
        return (
          <div className="text-center text-white">
            <div className="text-6xl mb-4 opacity-50">⚙️</div>
            <h3 className="text-xl mb-2">{appName.charAt(0).toUpperCase() + appName.slice(1)}</h3>
            <p className="opacity-75">This application is under development.</p>
          </div>
        );
    }
  };

  const launchApp = useCallback((appName: string) => {
    if (windows.has(appName)) {
      focusWindow(appName);
      return;
    }

    const newZIndex = zIndexCounter + 1;
    setZIndexCounter(newZIndex);

    const newWindow: WindowData = {
      id: appName,
      title: appName.charAt(0).toUpperCase() + appName.slice(1),
      content: createAppContent(appName),
      x: 50 + windows.size * 20,
      y: 50 + windows.size * 20,
      width: 600,
      height: 400,
      zIndex: newZIndex,
      isMinimized: false,
      isMaximized: false
    };

    setWindows(prev => new Map(prev.set(appName, newWindow)));
  }, [windows, zIndexCounter]);

  const closeWindow = useCallback((appName: string) => {
    setWindows(prev => {
      const newWindows = new Map(prev);
      newWindows.delete(appName);
      return newWindows;
    });
  }, []);

  const focusWindow = useCallback((appName: string) => {
    const window = windows.get(appName);
    if (window) {
      const newZIndex = zIndexCounter + 1;
      setZIndexCounter(newZIndex);
      
      setWindows(prev => new Map(prev.set(appName, {
        ...window,
        zIndex: newZIndex
      })));
    }
  }, [windows, zIndexCounter]);

  return {
    windows,
    scale,
    showAppGrid,
    showKeyboard,
    setShowAppGrid,
    setShowKeyboard,
    setScale,
    launchApp,
    closeWindow,
    focusWindow
  };
}
