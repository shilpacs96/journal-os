import HabitRow from "../HabitRow/HabitRow";

function HabitGrid({ habits, toggleHabit, deleteHabit }) {
  return (
    <>
      {habits.map((habit) => (
        <HabitRow
          key={habit.id}
          habit={habit}
          toggleHabit={toggleHabit}
          deleteHabit={deleteHabit}
        />
      ))}
    </>
  );
}

export default HabitGrid;
