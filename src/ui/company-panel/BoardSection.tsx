import { BOARD_SEAT_STAKE, type BoardProposal, type Company } from '@/game';
import { Button, ProgressBar } from '@/shared/components';
import { t } from '@/shared/i18n';
import { formatPercent } from '@/shared/format';
import { useGameStore } from '@/store/game.store';
import styles from './CompanyPanel.module.css';
import { useBoardSeat, type BoardSeat } from './useBoardSeat';

const PROPOSALS: readonly BoardProposal[] = ['RAISE_DIVIDEND', 'BUYBACK'];

type BoardSectionProps = { company: Company };

function BoardVoting({ companyId, seat }: { companyId: string; seat: BoardSeat }) {
  const proposeToBoard = useGameStore((state) => state.proposeToBoard);
  const texts = t().BOARD_TEXTS;
  const isCoolingDown = seat.monthsUntilVote > 0;
  return (
    <>
      <p className={styles.boardHint}>{texts.seatHint}</p>
      <p className={styles.boardHint}>
        {isCoolingDown
          ? texts.cooldown(seat.monthsUntilVote)
          : texts.approvalChance(formatPercent(seat.approvalChance))}
      </p>
      <div className={styles.boardActions}>
        {PROPOSALS.map((proposal) => (
          <Button
            key={proposal}
            size="small"
            variant="ghost"
            title={texts.proposals[proposal]}
            disabled={isCoolingDown}
            onClick={() => proposeToBoard(companyId, proposal)}
          >
            {texts.actions[proposal]}
          </Button>
        ))}
      </div>
    </>
  );
}

export function BoardSection({ company }: BoardSectionProps) {
  const seat = useBoardSeat(company);
  const texts = t().BOARD_TEXTS;
  return (
    <section className={styles.board}>
      <div className={styles.boardHeader}>
        <strong>{texts.title}</strong>
        <span>
          {texts.stake}: <strong>{formatPercent(seat.stake)}</strong>
        </span>
      </div>
      {seat.hasSeat ? (
        <BoardVoting companyId={company.id} seat={seat} />
      ) : (
        <>
          <ProgressBar ratio={seat.seatProgress} label={texts.seatProgress} isThin />
          <p className={styles.boardHint}>{texts.noSeatHint(formatPercent(BOARD_SEAT_STAKE))}</p>
        </>
      )}
    </section>
  );
}
