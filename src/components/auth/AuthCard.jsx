import styles from "./AuthCard.module.css";

function AuthCard({ children }) {
  return <div className={styles.card}>{children}</div>;
}

export default AuthCard;
