import styles from "./StatCard.module.css";

function StatCard({ icon, title, current, target, unit }) {
  const percentage = Math.min((current / target) * 100, 100);

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.icon}>{icon}</div>

        <h4>{title}</h4>
      </div>

      <div className={styles.value}>
        {current}
        <span>
          {" "}
          / {target} {unit}
        </span>
      </div>

      <div className={styles.progressBar}>
        <div
          className={styles.progress}
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>

      <p className={styles.percent}>{Math.round(percentage)}% Complete</p>
    </div>
  );
}

export default StatCard;
