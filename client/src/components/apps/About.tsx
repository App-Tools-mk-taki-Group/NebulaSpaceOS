import { Rocket, Star, Zap, Globe, Gamepad2, Shield } from "lucide-react";

export default function About() {
  return (
    <div className="about-app text-white text-center p-4">
      <div className="mb-6">
        <Rocket className="w-16 h-16 mx-auto mb-4 text-purple-400 animate-float" />
        <h2 className="text-3xl font-bold mb-2">NebulaMKOS</h2>
        <p className="text-xl opacity-75">Version 1.0.0</p>
        <p className="text-sm opacity-60 mt-1">Cosmic Desktop Environment</p>
      </div>

      <div className="text-left space-y-6">
        <div>
          <p className="text-lg leading-relaxed">
            NebulaMKOS is a modern web-based desktop environment featuring a cosmic theme 
            with mountains, stars, and celestial beauty. Experience the future of computing 
            in your browser.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-3 flex items-center">
            <Star className="w-5 h-5 mr-2 text-yellow-400" />
            Key Features
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="flex items-start space-x-3">
              <Zap className="w-4 h-4 mt-1 text-blue-400" />
              <span className="text-sm">Full desktop environment with window management</span>
            </div>
            <div className="flex items-start space-x-3">
              <Globe className="w-4 h-4 mt-1 text-green-400" />
              <span className="text-sm">Built-in applications and utilities</span>
            </div>
            <div className="flex items-start space-x-3">
              <Gamepad2 className="w-4 h-4 mt-1 text-red-400" />
              <span className="text-sm">2D games collection</span>
            </div>
            <div className="flex items-start space-x-3">
              <Shield className="w-4 h-4 mt-1 text-purple-400" />
              <span className="text-sm">Spatial navigation support</span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-3">Built-in Applications</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
            <div className="flex items-center space-x-2">
              <span>📅</span><span>Calendar</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>🧮</span><span>Calculator</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>🌐</span><span>Translator</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>💬</span><span>Real-time Chat</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>📝</span><span>Text Editor</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>🛒</span><span>App Shop</span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-3">Gaming Collection</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="flex items-center space-x-2">
              <span>🐍</span><span>Snake Game</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>🧩</span><span>Tetris</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>🧩</span><span>Puzzle Games</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>🎮</span><span>More Coming Soon</span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-3">Technical Features</h3>
          <ul className="text-sm space-y-1 opacity-90">
            <li>• Virtual keyboard support for all devices</li>
            <li>• Scalable interface with zoom functionality</li>
            <li>• Spatial navigation for TV/remote control usage</li>
            <li>• Real-time WebSocket communication</li>
            <li>• Responsive design for all screen sizes</li>
            <li>• Local storage for user preferences</li>
          </ul>
        </div>

        <div className="bg-cosmic-800 bg-opacity-50 rounded-lg p-4">
          <h3 className="text-lg font-bold mb-3">Acknowledgments</h3>
          <div className="text-sm space-y-1 opacity-90">
            <p>• Based on XenOS, webOS, and Norigin Spatial Navigation</p>
            <p>• Game engine inspiration from Flutter Games and Crafty</p>
            <p>• Virtual keyboard from virtual-keyboard-prototype-1</p>
            <p>• Translation architecture from translator_app</p>
            <p>• Built with modern React, TypeScript, and Tailwind CSS</p>
          </div>
        </div>
      </div>

      <div className="text-center mt-8 pt-4 border-t border-cosmic-600">
        <p className="text-sm opacity-75">Built with modern web technologies</p>
        <p className="text-sm opacity-75">© 2024 NebulaMKOS Project</p>
      </div>
    </div>
  );
}
