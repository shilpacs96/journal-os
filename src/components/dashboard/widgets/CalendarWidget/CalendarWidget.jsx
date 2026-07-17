import styles from "./CalendarWidget.module.css";

function CalendarWidget() {
  const today = new Date();

  const month = today.toLocaleString("default", {
    month: "long",
  });

  const year = today.getFullYear();

  const date = today.getDate();

  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className={styles.container}>
      <h3>
        {month} {year}
      </h3>

      <div className={styles.weekdays}>
        <span>Mo</span>
        <span>Tu</span>
        <span>We</span>
        <span>Th</span>
        <span>Fr</span>
        <span>Sa</span>
        <span>Su</span>
      </div>

      <div className={styles.days}>
        {days.map((day) => (
          <button
            key={day}
            className={day === date ? styles.today : styles.day}
          >
            {day}
          </button>
        ))}
      </div>
    </div>
  );
}

export default CalendarWidget;
