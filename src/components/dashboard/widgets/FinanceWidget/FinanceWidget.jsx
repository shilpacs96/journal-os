import { ArrowRight } from "lucide-react";
import { finance } from "../../../../data/dashboard";
import styles from "./FinanceWidget.module.css";

function FinanceWidget() {
  const { income, expenses, savings } = finance;

  const percentSaved = Math.round((savings / income) * 100);

  return (
    <div className={styles.container}>
      <div className={styles.stats}>
        <div className={styles.row}>
          <span>Income</span>
          <strong>₹{income.toLocaleString()}</strong>
        </div>

        <div className={styles.row}>
          <span>Expenses</span>
          <strong>₹{expenses.toLocaleString()}</strong>
        </div>

        <div className={styles.row}>
          <span>Savings</span>
          <strong className={styles.green}>₹{savings.toLocaleString()}</strong>
        </div>
      </div>

      <div className={styles.progressBar}>
        <div
          className={styles.progress}
          style={{
            width: `${percentSaved}%`,
          }}
        />
      </div>

      <p className={styles.saved}>{percentSaved}% of income saved</p>

      <button className={styles.button}>
        View Details
        <ArrowRight size={18} />
      </button>
    </div>
  );
}

export default FinanceWidget;
