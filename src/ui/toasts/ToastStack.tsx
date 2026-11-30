import { ToastCard } from './ToastCard';
import styles from './Toasts.module.css';
import { useGameToasts } from './useGameToasts';

export function ToastStack() {
  const { toasts, dismiss } = useGameToasts();
  return (
    <ul className={styles.stack} aria-live="polite">
      {toasts.map((toast) => (
        <ToastCard key={toast.id} toast={toast} onDismiss={dismiss} />
      ))}
    </ul>
  );
}
