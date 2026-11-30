import { useCallback, useEffect, useRef, useState } from 'react';
import { useActiveGame } from '@/store/hooks';
import { newsHeadline } from '../shared/catalogTexts';
import { buildEarningsToast, buildPaydayToast, isOwnedEarnings } from './buildToasts';
import { MAX_VISIBLE_TOASTS, TOAST_DURATION_MS } from './toast.constants';
import type { Toast } from './toast.types';
import { useCardToasts } from './useCardToasts';

function useToastQueue() {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const dismiss = useCallback(
    (id: string) => setToasts((current) => current.filter((toast) => toast.id !== id)),
    [],
  );
  const push = useCallback(
    (toast: Toast) => {
      setToasts((current) =>
        [...current.filter((item) => item.id !== toast.id), toast].slice(-MAX_VISIBLE_TOASTS),
      );
      setTimeout(() => dismiss(toast.id), TOAST_DURATION_MS);
    },
    [dismiss],
  );
  return { toasts, push, dismiss };
}

export function useGameToasts() {
  const { lastSettlement, news, player, market } = useActiveGame();
  const { toasts, push, dismiss } = useToastQueue();
  const seenSettlementMonth = useRef(lastSettlement?.month ?? null);
  const seenNewsCount = useRef(news.history.length);

  useEffect(() => {
    if (!lastSettlement || lastSettlement.month === seenSettlementMonth.current) return;
    seenSettlementMonth.current = lastSettlement.month;
    push(buildPaydayToast(lastSettlement));
  }, [lastSettlement, push]);

  useEffect(() => {
    const fresh = news.history.slice(seenNewsCount.current);
    seenNewsCount.current = news.history.length;
    const ownedIds = new Set(player.holdings.map((holding) => holding.companyId));
    fresh
      .filter((item) => isOwnedEarnings(item, ownedIds))
      .forEach((item) => push(buildEarningsToast(item, newsHeadline(item, market.companies))));
  }, [news.history, player.holdings, market.companies, push]);

  useCardToasts(push);

  return { toasts, dismiss };
}
