import { Badge } from '@/shared/components';
import styles from './CompanyPanel.module.css';
import { useCompanyIntel } from './useCompanyIntel';

type CompanyIntelProps = { companyId: string };

export function CompanyIntel({ companyId }: CompanyIntelProps) {
  const intel = useCompanyIntel(companyId);
  if (intel.length === 0) return null;
  return (
    <div className={styles.intel}>
      {intel.map((line) => (
        <Badge key={line.id} tone={line.tone}>
          ♠ {line.text}
        </Badge>
      ))}
    </div>
  );
}
