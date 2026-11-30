import { formatSignedPercent, toneOf } from '@/shared/format';
import styles from './TickerTape.module.css';
import type { TickerItem } from './useTickerItems';

const UP_ARROW = '▲';
const DOWN_ARROW = '▼';

type TickerItemViewProps = {
  item: TickerItem;
  onSelect: (id: string) => void;
};

export function TickerItemView({ item, onSelect }: TickerItemViewProps) {
  const tone = toneOf(item.change);
  return (
    <button type="button" className={styles.item} onClick={() => onSelect(item.id)} tabIndex={-1}>
      <span className={styles.label}>{item.label}</span>
      <span>{item.value}</span>
      <span className={tone}>
        {item.change >= 0 ? UP_ARROW : DOWN_ARROW} {formatSignedPercent(item.change)}
      </span>
    </button>
  );
}
