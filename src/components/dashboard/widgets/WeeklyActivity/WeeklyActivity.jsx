import { weeklyActivity } from "../../../../data/dashboard";
import styles from "./WeeklyActivity.module.css";

function WeeklyActivity() {
  const maxValue = Math.max(...weeklyActivity.map((item) => item.value));

  return (
    <div className={styles.container}>
      {weeklyActivity.map((item) => (
        <div key={item.day} className={styles.row}>
          <span className={styles.day}>{item.day}</span>

          <div className={styles.bar}>
            <div
              className={styles.fill}
              style={{
                width: `${(item.value / maxValue) * 100}%`,
              }}
            />
          </div>

          <span className={styles.value}>{item.value}</span>
        </div>
      ))}
    </div>
  );
}

export default WeeklyActivity;
