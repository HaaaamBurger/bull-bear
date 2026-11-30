import type { CSSProperties } from 'react';
import { useGameStore } from '@/store/game.store';
import styles from './TickerTape.module.css';
import { TickerItemView } from './TickerItemView';
import { useTickerItems } from './useTickerItems';

const SECONDS_PER_ITEM = 4;
const COPIES = [0, 1];

export function TickerTape() {
  const items = useTickerItems();
  const selectCompany = useGameStore((state) => state.selectCompany);
  const duration = { '--ticker-duration': `${items.length * SECONDS_PER_ITEM}s` } as CSSProperties;

  return (
    <div className={styles.tape} aria-hidden="true">
      <div className={styles.track} style={duration}>
        {COPIES.map((copy) => (
          <div key={copy} className={styles.group}>
            {items.map((item) => (
              <TickerItemView key={item.id} item={item} onSelect={selectCompany} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
