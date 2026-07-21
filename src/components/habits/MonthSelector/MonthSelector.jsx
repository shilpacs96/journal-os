import styles from "./MonthSelector.module.css";

function MonthSelector({ selectedDate, onPreviousMonth, onNextMonth }) {
  const monthName = selectedDate.toLocaleString("default", {
    month: "long",
  });

  const year = selectedDate.getFullYear();

  return (
    <div className={styles.container}>
      <button onClick={onPreviousMonth} className={styles.button}>
        ◀
      </button>

      <h2>
        {monthName} {year}
      </h2>

      <button onClick={onNextMonth} className={styles.button}>
        ▶
      </button>
    </div>
  );
}

export default MonthSelector;
