export type GameError =
  | 'INVALID_QUANTITY'
  | 'UNKNOWN_COMPANY'
  | 'INSUFFICIENT_FUNDS'
  | 'INSUFFICIENT_SHARES'
  | 'UNKNOWN_LIABILITY'
  | 'UNKNOWN_CHOICE'
  | 'NO_PENDING_EVENT'
  | 'UNKNOWN_CARD'
  | 'TARGET_REQUIRED'
  | 'NOTHING_TO_HEDGE'
  | 'NOT_ON_BOARD'
  | 'BOARD_COOLDOWN';

export type GameResult<T> = { ok: true; value: T } | { ok: false; error: GameError };

export const success = <T>(value: T): GameResult<T> => ({ ok: true, value });
export const failure = <T>(error: GameError): GameResult<T> => ({ ok: false, error });
