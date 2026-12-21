import { useDashboardStore } from "../../../stores/dashboardStore";

/** Builds the overview stat cards from the dashboard stats (null until they load). */
export function useStatsOverview() {
  const overview = useDashboardStore((s) => s.stats?.overview);
  if (!overview) return null;

  return [
    {
      icon: "👥",
      title: "Users",
      number: overview.totalUsers,
      subtitle: `Admins: ${overview.adminCount} | Regular: ${overview.regularUserCount}`,
    },
    { icon: "🚗", title: "Cars", number: overview.totalCars },
    { icon: "🔧", title: "Services", number: overview.totalServices },
    { icon: "📅", title: "Appointments", number: overview.totalAppointments },
    { icon: "💬", title: "Messages", number: overview.totalMessages },
    {
      icon: "⭐",
      title: "Reviews",
      number: overview.totalReviews,
      subtitle: `Average: ${overview.averageRating}`,
    },
  ];
}
