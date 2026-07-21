import HabitHeader from "../HabitHeader/HabitHeader";
import HabitGrid from "../HabitGrid/HabitGrid";
import styles from "./HabitTracker.module.css";
import useHabits from "../../../hooks/useHabits";
import MonthSelector from "../MonthSelector/MonthSelector";
import { useState } from "react";
import HabitForm from "../HabitForm/HabitForm";
import Modal from "../../common/Modal/Modal";
function HabitTracker() {
  const { habits, toggleHabit, addHabit, deleteHabit } = useHabits();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const year = selectedDate.getFullYear();

  const month = selectedDate.getMonth();

  const totalDays = new Date(year, month + 1, 0).getDate();

  const days = Array.from({ length: totalDays }, (_, i) => i + 1);
  // const toggleHabit = (habitId, dateKey) => {
  //   setHabits((prevHabits) =>
  //     prevHabits.map((habit) => {
  //       if (habit.id !== habitId) {
  //         return habit;
  //       }

  //       return {
  //         ...habit,
  //         logs: {
  //           ...habit.logs,
  //           [dateKey]: !habit.logs[dateKey],
  //         },
  //       };
  //     }),
  //   );
  // };

  const previousMonth = () => {
    setSelectedDate(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1),
    );
  };

  const nextMonth = () => {
    setSelectedDate(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1),
    );
  };

  return (
    <div className={styles.tableWrapper}>
      <MonthSelector
        selectedDate={selectedDate}
        onPreviousMonth={previousMonth}
        onNextMonth={nextMonth}
      />
      {/* <HabitForm onAddHabit={addHabit} /> */}
      <button className={styles.addButton} onClick={() => setIsModalOpen(true)}>
        + Add Habit
      </button>
      <Modal
        isOpen={isModalOpen}
        title="Add New Habit"
        onClose={() => setIsModalOpen(false)}
      >
        <HabitForm
          onAddHabit={(habit) => {
            addHabit(habit);
            setIsModalOpen(false);
          }}
        />
      </Modal>
      <div className={styles.table}>
        <HabitHeader
          days={days}
          calendar={{
            year,
            month,
            selectedDate,
          }}
        />
        <HabitGrid
          habits={habits}
          toggleHabit={toggleHabit}
          deleteHabit={deleteHabit}
        />
      </div>
    </div>
  );
}

export default HabitTracker;
