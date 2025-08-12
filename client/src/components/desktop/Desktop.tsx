import { useState, useEffect } from "react";
import Taskbar from "./Taskbar";
import AppGrid from "./AppGrid";
import WindowManager from "./WindowManager";
import VirtualKeyboard from "./VirtualKeyboard";
import { useDesktop } from "@/hooks/useDesktop";
import { useSpatialNavigation } from "@/hooks/useSpatialNavigation";

export default function Desktop() {
  const {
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
  } = useDesktop();

  useSpatialNavigation();

  useEffect(() => {
    createStars();
  }, []);

  const createStars = () => {
    const container = document.getElementById('starsContainer');
    if (!container) return;

    container.innerHTML = '';
    for (let i = 0; i < 100; i++) {
      const star = document.createElement('div');
      star.className = 'star';
      star.style.left = Math.random() * 100 + '%';
      star.style.top = Math.random() * 100 + '%';
      star.style.width = Math.random() * 3 + 1 + 'px';
      star.style.height = star.style.width;
      star.style.animationDelay = Math.random() * 2 + 's';
      container.appendChild(star);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div
        className="fixed inset-0"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-cosmic-900 bg-opacity-60" />
        <div id="starsContainer" />
        <div className="meteor" style={{ top: '20%', left: '80%' }} />
        <div className="meteor" style={{ top: '60%', left: '90%', animationDelay: '1s' }} />
      </div>

      {/* Desktop */}
      <div
        className="relative z-10 w-full h-screen scale-mode"
        style={{ transform: `scale(${scale})` }}
        data-testid="desktop-workspace"
      >
        <WindowManager
          windows={windows}
          onCloseWindow={closeWindow}
          onFocusWindow={focusWindow}
        />

        <Taskbar
          windows={windows}
          scale={scale}
          onLaunchApp={() => setShowAppGrid(true)}
          onToggleScale={setScale}
          onToggleKeyboard={() => setShowKeyboard(!showKeyboard)}
          onOpenSettings={() => launchApp('settings')}
          onFocusWindow={focusWindow}
        />

        {showAppGrid && (
          <AppGrid
            onLaunchApp={(appName) => {
              launchApp(appName);
              setShowAppGrid(false);
            }}
            onClose={() => setShowAppGrid(false)}
          />
        )}
      </div>

      {showKeyboard && <VirtualKeyboard onClose={() => setShowKeyboard(false)} />}
    </div>
  );
}
