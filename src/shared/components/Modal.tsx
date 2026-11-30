import type { ReactNode } from 'react';
import { t } from '@/shared/i18n';
import { Button } from './Button';
import styles from './Modal.module.css';
import { Panel } from './Panel';

type ModalProps = {
  title: string;
  onClose?: () => void;
  isWide?: boolean;
  children: ReactNode;
};

export function Modal({ title, onClose, isWide = false, children }: ModalProps) {
  const closeButton = onClose ? (
    <Button variant="ghost" size="small" onClick={onClose} aria-label={t().COMMON_TEXTS.close}>
      ✕
    </Button>
  ) : null;

  return (
    <div className={styles.backdrop} role="dialog" aria-modal="true" aria-label={title}>
      <div className={`${styles.dialog} ${isWide ? styles.wide : ''}`}>
        <Panel title={title} actions={closeButton}>
          {children}
        </Panel>
      </div>
    </div>
  );
}
