import { useEffect, useState } from "react";
import { habits as initialHabits } from "../data/habits";

function useHabits() {
  const [habits, setHabits] = useState(() => {
    const savedHabits = localStorage.getItem("habits");

    if (savedHabits) {
      return JSON.parse(savedHabits);
    }

    return initialHabits;
  });

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  const toggleHabit = (habitId, dateKey) => {
    setHabits((prevHabits) =>
      prevHabits.map((habit) => {
        if (habit.id !== habitId) {
          return habit;
        }

        return {
          ...habit,
          logs: {
            ...habit.logs,
            [dateKey]: !habit.logs[dateKey],
          },
        };
      }),
    );
  };
  const addHabit = ({ title, category, color, icon, description }) => {
    const newHabit = {
      id: crypto.randomUUID(),
      title,
      category,
      color,
      icon,
      description,
      logs: {},
    };

    setHabits((prevHabits) => [...prevHabits, newHabit]);
  };

  const deleteHabit = (id) => {
    setHabits((prev) => prev.filter((habit) => habit.id !== id));
  };
  return {
    habits,
    toggleHabit,
    addHabit,
    deleteHabit,
  };
}

export default useHabits;
