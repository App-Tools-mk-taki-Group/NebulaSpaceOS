import { useEffect, useState } from "react";

export function useSpatialNavigation() {
  const [focusedElement, setFocusedElement] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const getFocusableElements = (): HTMLElement[] => {
      const selectors = 'button, input, textarea, select, [tabindex]:not([tabindex="-1"]), .app-item';
      const elements = Array.from(document.querySelectorAll(selectors)) as HTMLElement[];
      return elements.filter(el => {
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0 && !el.hasAttribute('disabled');
      });
    };

    const findNearestElement = (direction: string, currentElement: HTMLElement): HTMLElement | null => {
      const focusableElements = getFocusableElements();
      const currentRect = currentElement.getBoundingClientRect();
      const currentCenter = {
        x: currentRect.left + currentRect.width / 2,
        y: currentRect.top + currentRect.height / 2
      };

      let bestElement: HTMLElement | null = null;
      let bestDistance = Infinity;

      focusableElements.forEach(element => {
        if (element === currentElement) return;

        const rect = element.getBoundingClientRect();
        const center = {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2
        };

        let isValidDirection = false;
        let distance = 0;

        switch (direction) {
          case 'ArrowUp':
            isValidDirection = center.y < currentCenter.y;
            distance = Math.sqrt(
              Math.pow(center.x - currentCenter.x, 2) + 
              Math.pow(Math.max(0, currentCenter.y - center.y), 2)
            );
            break;
          case 'ArrowDown':
            isValidDirection = center.y > currentCenter.y;
            distance = Math.sqrt(
              Math.pow(center.x - currentCenter.x, 2) + 
              Math.pow(Math.max(0, center.y - currentCenter.y), 2)
            );
            break;
          case 'ArrowLeft':
            isValidDirection = center.x < currentCenter.x;
            distance = Math.sqrt(
              Math.pow(Math.max(0, currentCenter.x - center.x), 2) + 
              Math.pow(center.y - currentCenter.y, 2)
            );
            break;
          case 'ArrowRight':
            isValidDirection = center.x > currentCenter.x;
            distance = Math.sqrt(
              Math.pow(Math.max(0, center.x - currentCenter.x), 2) + 
              Math.pow(center.y - currentCenter.y, 2)
            );
            break;
        }

        if (isValidDirection && distance < bestDistance) {
          bestDistance = distance;
          bestElement = element;
        }
      });

      return bestElement;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const isArrowKey = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key);
      
      if (isArrowKey) {
        e.preventDefault();
        
        const currentFocused = document.activeElement as HTMLElement;
        const focusableElements = getFocusableElements();
        
        if (!currentFocused || !focusableElements.includes(currentFocused)) {
          // Focus first element if nothing is focused
          if (focusableElements.length > 0) {
            focusableElements[0].focus();
            setFocusedElement(focusableElements[0]);
          }
          return;
        }

        const nextElement = findNearestElement(e.key, currentFocused);
        if (nextElement) {
          nextElement.focus();
          setFocusedElement(nextElement);
          nextElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      } else if (e.key === 'Enter') {
        const currentFocused = document.activeElement as HTMLElement;
        if (currentFocused && currentFocused.click) {
          currentFocused.click();
        }
      }
    };

    // Add spatial navigation focus styles
    const addFocusStyles = () => {
      const style = document.createElement('style');
      style.textContent = `
        *:focus {
          outline: 2px solid #533483 !important;
          outline-offset: 2px !important;
          border-radius: 8px;
        }
      `;
      document.head.appendChild(style);
      return style;
    };

    const styleElement = addFocusStyles();
    document.addEventListener('keydown', handleKeyDown);

    // Focus first element on mount
    setTimeout(() => {
      const focusableElements = getFocusableElements();
      if (focusableElements.length > 0) {
        focusableElements[0].focus();
        setFocusedElement(focusableElements[0]);
      }
    }, 100);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (styleElement.parentNode) {
        styleElement.parentNode.removeChild(styleElement);
      }
    };
  }, []);

  return { focusedElement };
}
