import { Badge } from '@/shared/components';
import styles from './CompanyPanel.module.css';
import type { VerdictTag } from './buildVerdict';

type CompanyVerdictProps = { tags: VerdictTag[] };

export function CompanyVerdict({ tags }: CompanyVerdictProps) {
  return (
    <div className={styles.verdict}>
      {tags.map((tag) => (
        <Badge key={tag.label} tone={tag.tone}>
          {tag.label}
        </Badge>
      ))}
    </div>
  );
}
