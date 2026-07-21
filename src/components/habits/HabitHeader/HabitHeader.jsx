import styles from "./HabitHeader.module.css";

function HabitHeader({ days }) {
  return (
    <div className={styles.header}>
      <div className={styles.habitColumn}>Habit</div>

      <div className={styles.days}>
        {days.map((day) => (
          <div key={day} className={styles.day}>
            {day}
          </div>
        ))}
      </div>
    </div>
  );
}

export default HabitHeader;
