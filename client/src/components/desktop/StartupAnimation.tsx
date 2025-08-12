import { Rocket } from "lucide-react";

export default function StartupAnimation() {
  return (
    <div className="fixed inset-0 cosmic-gradient z-50 flex items-center justify-center animate-startup">
      <div className="text-center text-white animate-glow">
        <div className="mb-4">
          <Rocket className="w-24 h-24 mx-auto animate-float" />
        </div>
        <h1 className="text-4xl font-bold mb-2">NebulaMKOS</h1>
        <p className="text-xl opacity-75 mb-6">Initializing Desktop Environment...</p>
        <div className="w-64 h-2 bg-cosmic-700 rounded-full mx-auto">
          <div 
            className="h-full bg-gradient-to-r from-cosmic-600 to-purple-500 rounded-full"
            style={{
              width: '0%',
              animation: 'loading 3s ease-out forwards'
            }}
          />
        </div>
      </div>
      <style jsx>{`
        @keyframes loading {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
}
