import styles from './Toasts.module.css';
import type { Toast } from './toast.types';

type ToastCardProps = {
  toast: Toast;
  onDismiss: (id: string) => void;
};

export function ToastCard({ toast, onDismiss }: ToastCardProps) {
  return (
    <li className={`${styles.toast} ${styles[toast.tone]}`} onClick={() => onDismiss(toast.id)}>
      <strong className={styles.title}>{toast.title}</strong>
      {toast.message && <p className={styles.message}>{toast.message}</p>}
      {toast.lines.map((line) => (
        <div key={line.label} className={styles.line}>
          <span>{line.label}</span>
          <span className={line.tone ?? ''}>{line.value}</span>
        </div>
      ))}
    </li>
  );
}
