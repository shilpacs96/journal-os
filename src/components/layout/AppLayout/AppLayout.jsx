import Sidebar from "../../dashboard/Sidebar/Sidebar";
import Topbar from "../../dashboard/Topbar/Topbar";
import styles from "./AppLayout.module.css";

function AppLayout({ children }) {
  return (
    <div className={styles.layout}>
      <Sidebar />

      <div className={styles.main}>
        <Topbar />

        <main className={styles.content}>{children}</main>
      </div>
    </div>
  );
}

export default AppLayout;
