import { Plus, BookOpen, Dumbbell, Utensils } from "lucide-react";

import styles from "./QuickActions.module.css";

const actions = [
  {
    icon: <Plus size={18} />,
    label: "New Task",
  },
  {
    icon: <BookOpen size={18} />,
    label: "Journal",
  },
  {
    icon: <Dumbbell size={18} />,
    label: "Workout",
  },
  {
    icon: <Utensils size={18} />,
    label: "Log Meal",
  },
];

function QuickActions() {
  return (
    <div className={styles.grid}>
      {actions.map((action) => (
        <button key={action.label} className={styles.button}>
          {action.icon}
          <span>{action.label}</span>
        </button>
      ))}
    </div>
  );
}

export default QuickActions;
