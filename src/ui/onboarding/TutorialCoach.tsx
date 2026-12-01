import { Button } from '@/shared/components';
import { t } from '@/shared/i18n';
import { useOnboardingStore } from './onboarding.store';
import styles from './Onboarding.module.css';
import { TUTORIAL_STEPS } from './tutorial.steps';
import { useTutorial } from './useTutorial';

export function TutorialCoach() {
  const { step, stepIndex } = useTutorial();
  const advanceTutorial = useOnboardingStore((state) => state.advanceTutorial);
  const skipTutorial = useOnboardingStore((state) => state.skipTutorial);
  if (!step) return null;

  const texts = t().TUTORIAL_TEXTS;
  const isLast = stepIndex === TUTORIAL_STEPS.length - 1;
  return (
    <aside className={styles.coach} role="dialog" aria-label={texts.mentor} key={step.id}>
      <div className={styles.coachHeader}>
        <span className={styles.avatar} aria-hidden="true">
          {texts.mentor.charAt(0)}
        </span>
        <span className={styles.mentor}>{texts.mentor}</span>
        <span className={styles.counter}>{texts.stepCounter(stepIndex + 1, TUTORIAL_STEPS.length)}</span>
      </div>
      <p className={styles.coachText}>{texts.steps[step.id]}</p>
      <div className={styles.coachActions}>
        <Button variant="ghost" size="small" onClick={skipTutorial}>
          {texts.skip}
        </Button>
        {step.completion === 'NEXT' ? (
          <Button size="small" onClick={advanceTutorial}>
            {isLast ? texts.finish : texts.next}
          </Button>
        ) : (
          <span className={styles.waiting}>{texts.waiting}</span>
        )}
      </div>
    </aside>
  );
}
