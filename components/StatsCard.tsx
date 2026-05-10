import styles from './StatsCard.module.css';

interface StatsCardProps {
  label: string;
  value: string | number;
  icon: string;
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

export default function StatsCard({ label, value, icon, trend }: StatsCardProps) {
  return (
    <div className={`${styles.statsCard} card glass`}>
      <div className={styles.icon}>{icon}</div>
      <div className={styles.label}>{label}</div>
      <div className={styles.value}>{value}</div>
      {trend && (
        <div className={`${styles.trend} ${trend.isPositive ? styles.positive : styles.negative}`}>
          {trend.isPositive ? '↑' : '↓'} {trend.value}
          <span style={{ color: '#64748b', marginLeft: '4px' }}>vs last month</span>
        </div>
      )}
    </div>
  );
}
