import DashboardCard from "../../components/dashboard/DashboardCard/DashboardCard";
import TodayFocus from "../../components/dashboard/widgets/TodayFocus/TodayFocus";
import styles from "./Dashboard.module.css";
import { Target, Zap } from "lucide-react";
import QuickActions from "../../components/dashboard/widgets/QuickActions/QuickActions";
import { Activity } from "lucide-react";
import ProgressOverview from "../../components/dashboard/widgets/ProgressOverview/ProgressOverview";
import { CalendarDays } from "lucide-react";
import CalendarWidget from "../../components/dashboard/widgets/CalendarWidget/CalendarWidget";
import { BookOpen } from "lucide-react";
import JournalWidget from "../../components/dashboard/widgets/JournalWidget/JournalWidget";
import { Wallet } from "lucide-react";
import FinanceWidget from "../../components/dashboard/widgets/FinanceWidget/FinanceWidget";
import { BarChart3 } from "lucide-react";
import WeeklyActivity from "../../components/dashboard/widgets/WeeklyActivity/WeeklyActivity";

function Dashboard() {
  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <div>
          <h2>Good Evening, Shilpa 👋</h2>
          <p>Let's make today productive.</p>
        </div>

        <div className={styles.date}>Friday, 17 July</div>
      </div>

      <div className={styles.grid}>
        <DashboardCard
          icon={<Target size={20} />}
          title="Today's Focus"
          subtitle="Stay on track today"
        >
          <TodayFocus />
        </DashboardCard>
        <DashboardCard
          icon={<CalendarDays size={20} />}
          title="Calendar"
          subtitle="Your month at a glance"
        >
          <CalendarWidget />
        </DashboardCard>
        <DashboardCard
          icon={<Zap size={20} />}
          title="Quick Actions"
          subtitle="Start something new"
        >
          <QuickActions />
        </DashboardCard>
        <DashboardCard
          icon={<Activity size={20} />}
          title="Today's Progress"
          subtitle="Keep pushing forward"
        >
          <ProgressOverview />
        </DashboardCard>
        <DashboardCard
          icon={<BookOpen size={20} />}
          title="Recent Journal"
          subtitle="Capture your thoughts"
        >
          <JournalWidget />
        </DashboardCard>
        <DashboardCard
          icon={<Wallet size={20} />}
          title="Finance"
          subtitle="This Month"
        >
          <FinanceWidget />
        </DashboardCard>
        <DashboardCard
          icon={<BarChart3 size={20} />}
          title="Weekly Activity"
          subtitle="Your consistency"
        >
          <WeeklyActivity />
        </DashboardCard>
      </div>
    </div>
  );
}

export default Dashboard;
