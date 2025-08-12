import { useState, useEffect } from "react";
import { Monitor, Volume2, Palette, Info } from "lucide-react";

interface SettingsProps {
  onScaleChange: (scale: number) => void;
}

export default function Settings({ onScaleChange }: SettingsProps) {
  const [scale, setScale] = useState(1);
  const [backgroundAnimation, setBackgroundAnimation] = useState(true);
  const [systemVolume, setSystemVolume] = useState(50);
  const [soundEffects, setSoundEffects] = useState(true);

  useEffect(() => {
    // Apply background animation setting
    const stars = document.querySelectorAll('.star');
    const meteors = document.querySelectorAll('.meteor');
    
    if (backgroundAnimation) {
      stars.forEach(star => (star as HTMLElement).style.animation = 'twinkle 2s infinite');
      meteors.forEach(meteor => (meteor as HTMLElement).style.animation = 'meteor 3s linear infinite');
    } else {
      stars.forEach(star => (star as HTMLElement).style.animation = 'none');
      meteors.forEach(meteor => (meteor as HTMLElement).style.animation = 'none');
    }
  }, [backgroundAnimation]);

  const handleScaleChange = (newScale: number) => {
    setScale(newScale);
    onScaleChange(newScale);
  };

  return (
    <div className="settings-app text-white p-4">
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-bold mb-4 flex items-center">
            <Monitor className="w-5 h-5 mr-2" />
            Display Settings
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label>Desktop Scale</label>
              <select
                value={scale}
                onChange={(e) => handleScaleChange(parseFloat(e.target.value))}
                className="p-2 bg-cosmic-800 rounded border border-cosmic-600 text-white"
                data-testid="select-desktop-scale"
              >
                <option value={0.75}>75%</option>
                <option value={1}>100%</option>
                <option value={1.25}>125%</option>
                <option value={1.5}>150%</option>
              </select>
            </div>
            <div className="flex justify-between items-center">
              <label>Background Animation</label>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={backgroundAnimation}
                  onChange={(e) => setBackgroundAnimation(e.target.checked)}
                  className="sr-only peer"
                  data-testid="checkbox-background-animation"
                />
                <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
              </label>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4 flex items-center">
            <Volume2 className="w-5 h-5 mr-2" />
            Audio Settings
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label>System Volume</label>
              <div className="flex items-center space-x-2">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={systemVolume}
                  onChange={(e) => setSystemVolume(parseInt(e.target.value))}
                  className="w-32"
                  data-testid="slider-system-volume"
                />
                <span className="text-sm w-10">{systemVolume}%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <label>Sound Effects</label>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={soundEffects}
                  onChange={(e) => setSoundEffects(e.target.checked)}
                  className="sr-only peer"
                  data-testid="checkbox-sound-effects"
                />
                <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
              </label>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4 flex items-center">
            <Palette className="w-5 h-5 mr-2" />
            Appearance
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label>Theme</label>
              <select className="p-2 bg-cosmic-800 rounded border border-cosmic-600 text-white">
                <option value="cosmic">Cosmic</option>
                <option value="galaxy" disabled>Galaxy (Coming Soon)</option>
                <option value="nebula" disabled>Nebula (Coming Soon)</option>
              </select>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4 flex items-center">
            <Info className="w-5 h-5 mr-2" />
            System Information
          </h3>
          <div className="bg-cosmic-800 bg-opacity-50 rounded-lg p-4 space-y-2" data-testid="system-info">
            <div><strong>OS:</strong> NebulaMKOS v1.0</div>
            <div><strong>Kernel:</strong> Web-based Desktop Environment</div>
            <div><strong>Memory:</strong> {(navigator as any).deviceMemory || 'Unknown'} GB</div>
            <div><strong>CPU Cores:</strong> {navigator.hardwareConcurrency || 'Unknown'}</div>
            <div><strong>Platform:</strong> {navigator.platform}</div>
            <div><strong>User Agent:</strong> {navigator.userAgent.split(' ').slice(0, 3).join(' ')}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
