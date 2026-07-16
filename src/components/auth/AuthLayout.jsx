import styles from "./AuthLayout.module.css";
import AuthSidebar from "./AuthSidebar";

function AuthLayout({ children }) {
  return (
    <main className={styles.authLayout}>
      <div className={styles.leftPanel}>
        <AuthSidebar />
      </div>

      <div className={styles.rightPanel}>{children}</div>
    </main>
  );
}

export default AuthLayout;
