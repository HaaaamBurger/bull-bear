import type { ValueTone } from '@/shared/format';

export type ToastLine = { label: string; value: string; tone?: ValueTone };

export type Toast = {
  id: string;
  title: string;
  message?: string;
  lines: ToastLine[];
  tone: ValueTone;
};
