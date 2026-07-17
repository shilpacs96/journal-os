import { Footprints, Droplets, Beef } from "lucide-react";

import StatCard from "../../StatCard/StatCard";
import { progress } from "../../../../data/dashboard";

import styles from "./ProgressOverview.module.css";

const iconMap = {
  running: Footprints,
  droplets: Droplets,
  beef: Beef,
};

function ProgressOverview() {
  return (
    <div className={styles.grid}>
      {progress.map((item) => {
        const Icon = iconMap[item.icon];

        return (
          <StatCard
            key={item.id}
            icon={<Icon size={18} />}
            title={item.title}
            current={item.current}
            target={item.target}
            unit={item.unit}
          />
        );
      })}
    </div>
  );
}

export default ProgressOverview;
