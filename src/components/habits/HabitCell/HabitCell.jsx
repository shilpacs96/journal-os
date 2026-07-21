import styles from "./HabitCell.module.css";

function HabitCell({ day, habit, toggleHabit }) {
  // Create the date key for this cell
  const dateKey = `2026-07-${String(day).padStart(2, "0")}`;

  // Check if this day is completed
  const completed = habit.logs[dateKey] || false;

  const handleClick = () => {
    toggleHabit(habit.id, dateKey);
  };

  return (
    <button
      onClick={handleClick}
      className={`${styles.cell} ${completed ? styles.completed : ""}`}
    />
  );
}

export default HabitCell;
