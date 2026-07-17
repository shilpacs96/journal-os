import { CheckCircle2, Circle } from "lucide-react";
import styles from "./TodayFocus.module.css";

const tasks = [
  {
    id: 1,
    title: "Morning Run",
    completed: true,
  },
  {
    id: 2,
    title: "Workout",
    completed: false,
  },
  {
    id: 3,
    title: "React Study",
    completed: false,
  },
  {
    id: 4,
    title: "Journal Entry",
    completed: false,
  },
];

function TodayFocus() {
  const completed = tasks.filter((task) => task.completed).length;
  const progress = (completed / tasks.length) * 100;

  return (
    <div className={styles.container}>
      <div className={styles.progressHeader}>
        <span>
          {completed}/{tasks.length} Completed
        </span>

        <span>{Math.round(progress)}%</span>
      </div>

      <div className={styles.progressBar}>
        <div className={styles.progress} style={{ width: `${progress}%` }} />
      </div>

      <div className={styles.taskList}>
        {tasks.map((task) => (
          <div key={task.id} className={styles.task}>
            {task.completed ? (
              <CheckCircle2 size={20} color="#22c55e" />
            ) : (
              <Circle size={20} />
            )}

            <span className={task.completed ? styles.completed : ""}>
              {task.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TodayFocus;
