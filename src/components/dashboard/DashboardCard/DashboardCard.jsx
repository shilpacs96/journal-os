import styles from "./DashboardCard.module.css";

function DashboardCard({
  icon,
  title,
  subtitle,
  action,
  children,
  className = "",
}) {
  return (
    <section className={`${styles.card} ${className}`}>
      <div className={styles.header}>
        <div className={styles.titleSection}>
          {icon && <div className={styles.icon}>{icon}</div>}

          <div>
            <h3>{title}</h3>

            {subtitle && <p>{subtitle}</p>}
          </div>
        </div>

        {action && <div>{action}</div>}
      </div>

      <div className={styles.body}>{children}</div>
    </section>
  );
}

export default DashboardCard;
