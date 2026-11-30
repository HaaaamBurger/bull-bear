import { useEffect, useRef } from 'react';
import { EARNINGS_TEMPLATE_ID, type GameNotice, type NewsEvent, type PlayerState } from '@/game';
import type { SoundName } from '@/shared/constants/sounds';
import { playSound } from '@/shared/lib/sound';
import { useActiveGame } from '@/store/hooks';

function isOwnedCompanyNews(news: NewsEvent, player: PlayerState): boolean {
  const { target } = news;
  if (target.kind !== 'COMPANY') return false;
  return player.holdings.some((holding) => holding.companyId === target.companyId);
}

function soundForNews(fresh: NewsEvent[], player: PlayerState): SoundName | null {
  const ownedEarnings = fresh.find(
    (news) => news.templateId === EARNINGS_TEMPLATE_ID && isOwnedCompanyNews(news, player),
  );
  if (ownedEarnings?.tone === 'POSITIVE') return 'earningsBeat';
  if (ownedEarnings?.tone === 'NEGATIVE') return 'earningsMiss';
  return fresh.length > 0 ? 'news' : null;
}

const NOTICE_SOUND_DELAY_MS = 450;

const NOTICE_SOUNDS: Record<GameNotice['kind'], SoundName> = {
  CARD_DRAWN: 'cardDraw',
  HEDGE_PAYOUT: 'payday',
  MARGIN_REPAID: 'sell',
  BOARD_VOTE: 'cardPlay',
};

function useNoticeSounds() {
  const { notices } = useActiveGame();
  const lastSeenId = useRef(notices.at(-1)?.id ?? null);

  useEffect(() => {
    const latest = notices.at(-1);
    if (!latest || latest.id === lastSeenId.current) return;
    lastSeenId.current = latest.id;
    const timer = setTimeout(() => playSound(NOTICE_SOUNDS[latest.kind]), NOTICE_SOUND_DELAY_MS);
    return () => clearTimeout(timer);
  }, [notices]);
}

export function useGameSounds() {
  useNoticeSounds();
  const { lastSettlement, pendingLifeEvent, news, player } = useActiveGame();
  const seen = useRef({
    settlementMonth: lastSettlement?.month ?? null,
    lifeEvent: pendingLifeEvent,
    newsCount: news.history.length,
  });

  useEffect(() => {
    const previous = seen.current;
    const fresh = news.history.slice(previous.newsCount);
    seen.current = {
      settlementMonth: lastSettlement?.month ?? null,
      lifeEvent: pendingLifeEvent,
      newsCount: news.history.length,
    };

    if (pendingLifeEvent && pendingLifeEvent !== previous.lifeEvent) return playSound('lifeEvent');
    if (lastSettlement && lastSettlement.month !== previous.settlementMonth) return playSound('payday');
    const newsSound = soundForNews(fresh, player);
    if (newsSound) playSound(newsSound);
  }, [lastSettlement, pendingLifeEvent, news.history, player]);
}
