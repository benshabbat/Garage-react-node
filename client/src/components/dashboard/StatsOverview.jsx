import StatCard from "./StatCard";
import { useStatsOverview } from "./hooks/useStatsOverview";

/** The overview row of stat cards at the top of the dashboard. */
const StatsOverview = () => {
  const cards = useStatsOverview();
  if (!cards) return null;

  return (
    <section className="stats-overview">
      {cards.map(({ icon, title, number, subtitle }) => (
        <StatCard key={title} icon={icon} title={title} number={number} subtitle={subtitle} />
      ))}
    </section>
  );
};

export default StatsOverview;
