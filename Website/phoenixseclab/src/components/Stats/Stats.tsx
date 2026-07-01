import "./Stats.css";

import StatCard from "../StatCard";
import { stats } from "../../data/stats";

function Stats() {
  return (
    <section className="stats">
      {stats.map((stat) => (
        <StatCard
          key={stat.title}
          icon={stat.icon}
          value={stat.value}
          title={stat.title}
          subtitle={stat.subtitle}
        />
      ))}
    </section>
  );
}

export default Stats;