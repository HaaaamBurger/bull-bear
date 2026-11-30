import type { ButtonHTMLAttributes, MouseEvent } from 'react';
import type { SoundName } from '@/shared/constants/sounds';
import { playSound } from '@/shared/lib/sound';
import styles from './Button.module.css';

type ButtonVariant = 'primary' | 'buy' | 'sell' | 'ghost';
type ButtonSize = 'normal' | 'small';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  sound?: SoundName | null;
};

export function Button({
  variant = 'primary',
  size = 'normal',
  sound = 'click',
  className = '',
  onClick,
  ...rest
}: ButtonProps) {
  const sizeClass = size === 'small' ? styles.small : '';
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (sound) playSound(sound);
    onClick?.(event);
  };

  return (
    <button
      type="button"
      className={`${styles.button} ${styles[variant]} ${sizeClass} ${className}`}
      onClick={handleClick}
      {...rest}
    />
  );
}
