import HabitCell from "../HabitCell/HabitCell";
import styles from "./HabitRow.module.css";

function HabitRow({ habit, toggleHabit, deleteHabit }) {
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className={styles.row}>
      <div className={styles.title}>
        <span>{habit.icon}</span>

        <span>{habit.title}</span>
      </div>

      <div className={styles.cells}>
        {days.map((day) => (
          <HabitCell
            key={day}
            day={day}
            habit={habit}
            toggleHabit={toggleHabit}
            deleteHabit={deleteHabit}
          />
        ))}
      </div>
      <button onClick={() => deleteHabit(habit.id)}>🗑️</button>
    </div>
  );
}

export default HabitRow;
