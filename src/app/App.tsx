import { useLocale } from '@/shared/i18n';
import { useGameStore } from '@/store/game.store';
import { selectGame } from '@/store/selectors';
import { GameScreen } from '@/ui/layout/GameScreen';
import { GameOverScreen } from '@/ui/screens/GameOverScreen';
import { StartScreen } from '@/ui/screens/StartScreen';

function CurrentScreen() {
  const game = useGameStore(selectGame);
  if (!game) return <StartScreen />;
  if (game.status !== 'PLAYING') return <GameOverScreen />;
  return <GameScreen />;
}

export function App() {
  const locale = useLocale();
  // Texts are read through t() at render time; remounting on a language change redraws every screen.
  return <CurrentScreen key={locale} />;
}
