import { X } from "lucide-react";

interface AppGridProps {
  onLaunchApp: (appName: string) => void;
  onClose: () => void;
}

const apps = [
  { id: 'calendar', name: 'Calendar', icon: '📅', color: 'from-blue-500 to-blue-700' },
  { id: 'calculator', name: 'Calculator', icon: '🧮', color: 'from-gray-600 to-gray-800' },
  { id: 'translator', name: 'Translator', icon: '🌐', color: 'from-green-500 to-green-700' },
  { id: 'chat', name: 'Chat', icon: '💬', color: 'from-purple-500 to-purple-700' },
  { id: 'texteditor', name: 'Text Editor', icon: '📝', color: 'from-orange-500 to-orange-700' },
  { id: 'filemanager', name: 'Files', icon: '📁', color: 'from-yellow-500 to-yellow-700' },
  { id: 'snake', name: 'Snake', icon: '🐍', color: 'from-red-500 to-red-700' },
  { id: 'tetris', name: 'Tetris', icon: '🧩', color: 'from-cyan-500 to-cyan-700' },
  { id: 'puzzle', name: 'Puzzle', icon: '🧩', color: 'from-pink-500 to-pink-700' },
  { id: 'weather', name: 'Weather', icon: '☁️', color: 'from-indigo-500 to-indigo-700' },
  { id: 'notes', name: 'Notes', icon: '📋', color: 'from-teal-500 to-teal-700' },
  { id: 'music', name: 'Music', icon: '🎵', color: 'from-rose-500 to-rose-700' },
  { id: 'shop', name: 'Shop', icon: '🛒', color: 'from-emerald-500 to-emerald-700' },
  { id: 'about', name: 'About', icon: 'ℹ️', color: 'from-violet-500 to-violet-700' },
  { id: 'settings', name: 'Settings', icon: '⚙️', color: 'from-slate-500 to-slate-700' }
];

export default function AppGrid({ onLaunchApp, onClose }: AppGridProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-40 animate-fadeIn">
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4/5 max-w-4xl h-4/5 glass-morphism rounded-3xl window-shadow overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">Applications</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-white hover:bg-opacity-20 transition-all"
              data-testid="button-close-app-grid"
            >
              <X className="text-white" size={20} />
            </button>
          </div>

          <div className="app-grid">
            {apps.map((app) => (
              <div
                key={app.id}
                className="app-item text-center cursor-pointer group"
                onClick={() => onLaunchApp(app.id)}
                data-testid={`app-item-${app.id}`}
              >
                <div className={`w-16 h-16 mx-auto mb-2 bg-gradient-to-br ${app.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform text-2xl`}>
                  {app.icon}
                </div>
                <span className="text-white text-xs">{app.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
