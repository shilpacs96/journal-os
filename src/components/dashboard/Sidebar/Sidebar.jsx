import {
  LayoutDashboard,
  BookOpen,
  CheckSquare,
  Dumbbell,
  Utensils,
  Pill,
  Wallet,
  Timer,
  BarChart3,
  Settings,
} from "lucide-react";

import styles from "./Sidebar.module.css";

const menuItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Journal",
    icon: BookOpen,
  },
  {
    title: "Tasks",
    icon: CheckSquare,
  },
  {
    title: "Workout",
    icon: Dumbbell,
  },
  {
    title: "Meals",
    icon: Utensils,
  },
  {
    title: "Medicine",
    icon: Pill,
  },
  {
    title: "Finance",
    icon: Wallet,
  },
  {
    title: "Pomodoro",
    icon: Timer,
  },
  {
    title: "Analytics",
    icon: BarChart3,
  },
];

function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>J</div>

          <div>
            <h2>JournalOS</h2>
            <p>Productivity</p>
          </div>
        </div>

        <nav className={styles.nav}>
          {menuItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <button
                key={item.title}
                className={`${styles.navItem} ${
                  index === 0 ? styles.active : ""
                }`}
              >
                <Icon size={20} />

                <span>{item.title}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div>
        <button className={styles.navItem}>
          <Settings size={20} />

          <span>Settings</span>
        </button>

        <div className={styles.profile}>
          <div className={styles.avatar}>S</div>

          <div>
            <h4>Shilpa</h4>
            <p>Frontend Developer</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
