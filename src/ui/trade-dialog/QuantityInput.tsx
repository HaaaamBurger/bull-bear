import { useEffect, useState, type ChangeEvent } from 'react';
import { Button } from '@/shared/components';
import { t } from '@/shared/i18n';
import styles from './TradeDialog.module.css';

const QUANTITY_INPUT_ID = 'trade-quantity';
const NON_DIGITS = /\D/g;
const LEADING_ZEROS = /^0+(?=\d)/;

function parseQuantity(text: string): number {
  return text === '' ? 0 : Number.parseInt(text, 10);
}

type QuantityInputProps = {
  quantity: number;
  maxQuantity: number;
  onChange: (quantity: number) => void;
  onFraction: (fraction: number) => void;
};

export function QuantityInput({ quantity, maxQuantity, onChange, onFraction }: QuantityInputProps) {
  const [text, setText] = useState(String(quantity));

  useEffect(() => {
    setText((current) => (parseQuantity(current) === quantity ? current : String(quantity)));
  }, [quantity]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const digits = event.target.value.replace(NON_DIGITS, '').replace(LEADING_ZEROS, '');
    setText(digits);
    onChange(parseQuantity(digits));
  };

  return (
    <div>
      <label className={styles.label} htmlFor={QUANTITY_INPUT_ID}>
        {t().TRADE_TEXTS.quantity} ({t().TRADE_TEXTS.max.toLowerCase()} {maxQuantity})
      </label>
      <div className={styles.inputRow}>
        <input
          id={QUANTITY_INPUT_ID}
          className={styles.input}
          type="text"
          inputMode="numeric"
          value={text}
          onFocus={(event) => event.target.select()}
          onChange={handleChange}
          autoFocus
        />
        {t().QUICK_AMOUNTS.map((option) => (
          <Button key={option.label} variant="ghost" size="small" onClick={() => onFraction(option.fraction)}>
            {option.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
