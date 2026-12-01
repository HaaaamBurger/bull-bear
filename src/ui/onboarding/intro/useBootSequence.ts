import { useEffect, useState } from 'react';
import { BOOT_LINE_INTERVAL_MS, BOOT_TO_DESKTOP_DELAY_MS } from './intro.constants';

export function useBootSequence(lineCount: number, onBooted: () => void): number {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (visibleLines >= lineCount) {
      const timer = setTimeout(onBooted, BOOT_TO_DESKTOP_DELAY_MS);
      return () => clearTimeout(timer);
    }
    const timer = setTimeout(() => setVisibleLines((count) => count + 1), BOOT_LINE_INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [visibleLines, lineCount, onBooted]);

  return visibleLines;
}
