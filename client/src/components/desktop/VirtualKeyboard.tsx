import { X } from "lucide-react";
import { useState } from "react";

interface VirtualKeyboardProps {
  onClose: () => void;
}

const keyRows = [
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
];

export default function VirtualKeyboard({ onClose }: VirtualKeyboardProps) {
  const [activeInput, setActiveInput] = useState<HTMLInputElement | HTMLTextAreaElement | null>(null);

  const handleKeyPress = (key: string) => {
    const activeElement = document.activeElement as HTMLInputElement | HTMLTextAreaElement;
    if (activeElement && (activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA')) {
      const currentValue = activeElement.value || '';
      
      switch (key) {
        case 'SPACE':
          activeElement.value = currentValue + ' ';
          break;
        case 'BACKSPACE':
          activeElement.value = currentValue.slice(0, -1);
          break;
        case 'ENTER':
          activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
          break;
        default:
          activeElement.value = currentValue + key.toLowerCase();
      }
      
      activeElement.dispatchEvent(new Event('input', { bubbles: true }));
    }
  };

  return (
    <div className="virtual-keyboard fixed bottom-0 left-0 right-0 z-50 animate-slideUp">
      <div className="glass-morphism m-4 rounded-t-3xl p-4 window-shadow">
        {/* Number row */}
        <div className="grid grid-cols-10 gap-2 mb-2">
          {keyRows[0].map((key) => (
            <button
              key={key}
              onClick={() => handleKeyPress(key)}
              className="keyboard-key"
              data-testid={`key-${key}`}
            >
              {key}
            </button>
          ))}
        </div>

        {/* QWERTY row */}
        <div className="grid grid-cols-10 gap-2 mb-2">
          {keyRows[1].map((key) => (
            <button
              key={key}
              onClick={() => handleKeyPress(key)}
              className="keyboard-key"
              data-testid={`key-${key}`}
            >
              {key}
            </button>
          ))}
        </div>

        {/* ASDF row */}
        <div className="grid grid-cols-9 gap-2 mb-2">
          {keyRows[2].map((key) => (
            <button
              key={key}
              onClick={() => handleKeyPress(key)}
              className="keyboard-key"
              data-testid={`key-${key}`}
            >
              {key}
            </button>
          ))}
        </div>

        {/* ZXCV row */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {keyRows[3].map((key) => (
            <button
              key={key}
              onClick={() => handleKeyPress(key)}
              className="keyboard-key"
              data-testid={`key-${key}`}
            >
              {key}
            </button>
          ))}
        </div>

        {/* Control row */}
        <div className="grid grid-cols-5 gap-2">
          <button
            onClick={() => handleKeyPress('SPACE')}
            className="keyboard-key col-span-2"
            data-testid="key-space"
          >
            Space
          </button>
          <button
            onClick={() => handleKeyPress('BACKSPACE')}
            className="keyboard-key"
            data-testid="key-backspace"
          >
            ⌫
          </button>
          <button
            onClick={() => handleKeyPress('ENTER')}
            className="keyboard-key"
            data-testid="key-enter"
          >
            ⏎
          </button>
          <button
            onClick={onClose}
            className="keyboard-key"
            data-testid="button-close-keyboard"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
