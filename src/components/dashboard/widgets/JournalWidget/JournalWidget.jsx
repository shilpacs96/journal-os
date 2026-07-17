import { ArrowRight } from "lucide-react";
import { recentJournal } from "../../../../data/dashboard";
import styles from "./JournalWidget.module.css";

function JournalWidget() {
  return (
    <div className={styles.container}>
      <div className={styles.top}>
        <div>
          <h4>{recentJournal.title}</h4>
          <p>{recentJournal.date}</p>
        </div>

        <span className={styles.mood}>{recentJournal.mood}</span>
      </div>

      <p className={styles.preview}>{recentJournal.preview}</p>

      <button className={styles.button}>
        Read Entry
        <ArrowRight size={18} />
      </button>
    </div>
  );
}

export default JournalWidget;
