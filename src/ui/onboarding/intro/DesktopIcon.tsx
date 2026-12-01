import styles from './Intro.module.css';

type DesktopIconProps = {
  glyph: string;
  label: string;
  badge?: string;
  isDisabled?: boolean;
  title?: string;
  onOpen: () => void;
};

export function DesktopIcon({ glyph, label, badge, isDisabled = false, title, onOpen }: DesktopIconProps) {
  return (
    <button type="button" className={styles.icon} disabled={isDisabled} title={title} onClick={onOpen}>
      <span className={styles.iconGlyph} aria-hidden="true">
        {glyph}
        {badge && <span className={styles.iconBadge}>{badge}</span>}
      </span>
      <span className={styles.iconLabel}>{label}</span>
    </button>
  );
}
