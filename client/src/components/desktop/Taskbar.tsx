import { Clock, Grid3X3, Search, Keyboard, Settings } from "lucide-react";
import { useState, useEffect } from "react";

interface TaskbarProps {
  windows: Map<string, any>;
  scale: number;
  onLaunchApp: () => void;
  onToggleScale: (scale: number) => void;
  onToggleKeyboard: () => void;
  onOpenSettings: () => void;
  onFocusWindow: (appName: string) => void;
}

export default function Taskbar({
  windows,
  scale,
  onLaunchApp,
  onToggleScale,
  onToggleKeyboard,
  onOpenSettings,
  onFocusWindow
}: TaskbarProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const toggleScale = () => {
    const newScale = scale === 1 ? 0.75 : (scale === 0.75 ? 1.25 : 1);
    onToggleScale(newScale);
  };

  const getAppIcon = (appName: string) => {
    const icons: Record<string, string> = {
      calendar: '📅',
      calculator: '🧮',
      translator: '🌐',
      chat: '💬',
      texteditor: '📝',
      snake: '🐍',
      tetris: '🧩',
      settings: '⚙️',
      about: 'ℹ️',
      shop: '🛒'
    };
    return icons[appName] || '📱';
  };

  return (
    <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 mb-4 z-50">
      <div className="glass-morphism rounded-2xl px-4 py-3 window-shadow">
        <div className="flex items-center space-x-4">
          {/* App Launcher */}
          <button
            onClick={onLaunchApp}
            className="p-3 rounded-xl hover:bg-white hover:bg-opacity-20 transition-all duration-300"
            data-testid="button-app-launcher"
          >
            <Grid3X3 className="text-white" size={20} />
          </button>

          {/* Running Apps */}
          <div className="flex space-x-2" data-testid="running-apps">
            {Array.from(windows.keys()).map((appName) => (
              <button
                key={appName}
                onClick={() => onFocusWindow(appName)}
                className="w-8 h-8 bg-cosmic-600 rounded-lg flex items-center justify-center cursor-pointer hover:bg-cosmic-500 transition-colors text-xs"
                data-testid={`button-focus-${appName}`}
              >
                {getAppIcon(appName)}
              </button>
            ))}
          </div>

          {/* System Controls */}
          <div className="flex items-center space-x-2 border-l border-white border-opacity-20 pl-4">
            <button
              onClick={toggleScale}
              className="p-2 rounded-lg hover:bg-white hover:bg-opacity-20 transition-all"
              data-testid="button-scale-toggle"
            >
              <Search className="text-white" size={16} />
            </button>
            <button
              onClick={onToggleKeyboard}
              className="p-2 rounded-lg hover:bg-white hover:bg-opacity-20 transition-all"
              data-testid="button-keyboard-toggle"
            >
              <Keyboard className="text-white" size={16} />
            </button>
            <button
              onClick={onOpenSettings}
              className="p-2 rounded-lg hover:bg-white hover:bg-opacity-20 transition-all"
              data-testid="button-settings"
            >
              <Settings className="text-white" size={16} />
            </button>

            {/* Digital Clock */}
            <div className="text-white font-mono text-sm px-2" data-testid="digital-clock">
              <div>{currentTime.toLocaleTimeString('en-US', { hour12: false })}</div>
              <div className="text-xs opacity-75">
                {currentTime.toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
