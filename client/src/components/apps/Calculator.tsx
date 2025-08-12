import { useState } from "react";

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputNumber = (num: string) => {
    if (waitingForOperand) {
      setDisplay(num);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const inputDot = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const result = calculate(currentValue, inputValue, operation);

      setDisplay(`${parseFloat(result.toFixed(7))}`);
      setPreviousValue(result);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue: number, secondValue: number, operation: string): number => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '*':
        return firstValue * secondValue;
      case '/':
        return secondValue !== 0 ? firstValue / secondValue : 0;
      case '=':
        return secondValue;
      default:
        return secondValue;
    }
  };

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      performOperation('=');
      setOperation(null);
      setPreviousValue(null);
      setWaitingForOperand(true);
    }
  };

  const handleBackspace = () => {
    if (!waitingForOperand) {
      if (display.length > 1) {
        setDisplay(display.slice(0, -1));
      } else {
        setDisplay('0');
      }
    }
  };

  return (
    <div className="calculator-app text-white max-w-xs mx-auto">
      <div className="mb-4">
        <input
          type="text"
          value={display}
          className="w-full p-4 bg-cosmic-800 rounded-lg text-right text-2xl font-mono text-white"
          readOnly
          data-testid="calculator-display"
        />
      </div>

      <div className="grid grid-cols-4 gap-2">
        <button
          onClick={clear}
          className="calc-btn bg-cosmic-600 hover:bg-cosmic-500 p-4 rounded-lg font-bold"
          data-testid="button-clear"
        >
          C
        </button>
        <button
          onClick={handleBackspace}
          className="calc-btn bg-cosmic-600 hover:bg-cosmic-500 p-4 rounded-lg font-bold"
          data-testid="button-backspace"
        >
          ⌫
        </button>
        <button
          onClick={() => performOperation('/')}
          className="calc-btn bg-cosmic-600 hover:bg-cosmic-500 p-4 rounded-lg font-bold"
          data-testid="button-divide"
        >
          ÷
        </button>
        <button
          onClick={() => performOperation('*')}
          className="calc-btn bg-cosmic-600 hover:bg-cosmic-500 p-4 rounded-lg font-bold"
          data-testid="button-multiply"
        >
          ×
        </button>

        {/* Numbers 7-9 */}
        {['7', '8', '9'].map(num => (
          <button
            key={num}
            onClick={() => inputNumber(num)}
            className="calc-btn bg-cosmic-700 hover:bg-cosmic-600 p-4 rounded-lg font-bold"
            data-testid={`button-${num}`}
          >
            {num}
          </button>
        ))}
        <button
          onClick={() => performOperation('-')}
          className="calc-btn bg-cosmic-600 hover:bg-cosmic-500 p-4 rounded-lg font-bold"
          data-testid="button-subtract"
        >
          -
        </button>

        {/* Numbers 4-6 */}
        {['4', '5', '6'].map(num => (
          <button
            key={num}
            onClick={() => inputNumber(num)}
            className="calc-btn bg-cosmic-700 hover:bg-cosmic-600 p-4 rounded-lg font-bold"
            data-testid={`button-${num}`}
          >
            {num}
          </button>
        ))}
        <button
          onClick={() => performOperation('+')}
          className="calc-btn bg-cosmic-600 hover:bg-cosmic-500 p-4 rounded-lg font-bold"
          data-testid="button-add"
        >
          +
        </button>

        {/* Numbers 1-3 */}
        {['1', '2', '3'].map(num => (
          <button
            key={num}
            onClick={() => inputNumber(num)}
            className="calc-btn bg-cosmic-700 hover:bg-cosmic-600 p-4 rounded-lg font-bold"
            data-testid={`button-${num}`}
          >
            {num}
          </button>
        ))}
        <button
          onClick={handleEquals}
          className="calc-btn bg-purple-600 hover:bg-purple-500 p-4 rounded-lg font-bold row-span-2"
          style={{ gridRow: 'span 2' }}
          data-testid="button-equals"
        >
          =
        </button>

        {/* Number 0 and decimal */}
        <button
          onClick={() => inputNumber('0')}
          className="calc-btn bg-cosmic-700 hover:bg-cosmic-600 p-4 rounded-lg font-bold col-span-2"
          style={{ gridColumn: 'span 2' }}
          data-testid="button-0"
        >
          0
        </button>
        <button
          onClick={inputDot}
          className="calc-btn bg-cosmic-700 hover:bg-cosmic-600 p-4 rounded-lg font-bold"
          data-testid="button-decimal"
        >
          .
        </button>
      </div>
    </div>
  );
}
