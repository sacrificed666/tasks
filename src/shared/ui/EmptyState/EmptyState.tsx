import Icon from "../Icon/Icon";
import type { IconName } from "../Icon/icons";

import styles from "./EmptyState.module.scss";

interface EmptyStateProps {
  icon: IconName;
  title: string;
  description: string;
  compact?: boolean;
  // A way forward, such as clearing the search or showing every task
  action?: { label: string; onClick: () => void };
}

// An icon, a title, a hint and a way forward for an empty list
const EmptyState = ({ icon, title, description, compact = false, action }: EmptyStateProps) => (
  <div className={styles.empty} data-compact={compact || undefined}>
    <span className={styles.icon}>
      <Icon name={icon} />
    </span>
    <p className={styles.title}>{title}</p>
    <p className={styles.description}>{description}</p>
    {action ? (
      <button type="button" className={styles.action} data-glass-light="" onClick={action.onClick}>
        {action.label}
      </button>
    ) : null}
  </div>
);

export default EmptyState;
