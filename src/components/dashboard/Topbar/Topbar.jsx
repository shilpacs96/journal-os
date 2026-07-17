import { Bell, Search } from "lucide-react";

import styles from "./Topbar.module.css";

function Topbar() {
  return (
    <header className={styles.topbar}>
      <div>
        <h1 className={styles.title}>Dashboard</h1>

        <p className={styles.subtitle}>Welcome back, Shilpa 👋</p>
      </div>

      <div className={styles.rightSection}>
        <div className={styles.searchBox}>
          <Search size={18} />

          <input type="text" placeholder="Search..." />
        </div>

        <button className={styles.iconButton}>
          <Bell size={20} />
        </button>

        <div className={styles.avatar}>S</div>
      </div>
    </header>
  );
}

export default Topbar;
