import { useEffect, useRef } from 'react';
import { useGameStore } from '@/store/game.store';
import { useActiveGame } from '@/store/hooks';
import { buildCardOutcomeToast, buildNoticeToast } from './buildCardToasts';
import type { Toast } from './toast.types';

export function useCardToasts(push: (toast: Toast) => void) {
  const { notices, market } = useActiveGame();
  const lastCardPlay = useGameStore((state) => state.lastCardPlay);
  const seenCardPlay = useRef(lastCardPlay);
  const seenNoticeIds = useRef(new Set(notices.map((notice) => notice.id)));

  useEffect(() => {
    if (!lastCardPlay || lastCardPlay === seenCardPlay.current) return;
    seenCardPlay.current = lastCardPlay;
    push(buildCardOutcomeToast(lastCardPlay.sequence, lastCardPlay.outcome, market.companies));
  }, [lastCardPlay, market.companies, push]);

  useEffect(() => {
    const fresh = notices.filter((notice) => !seenNoticeIds.current.has(notice.id));
    fresh.forEach((notice) => {
      seenNoticeIds.current.add(notice.id);
      push(buildNoticeToast(notice));
    });
  }, [notices, push]);
}
