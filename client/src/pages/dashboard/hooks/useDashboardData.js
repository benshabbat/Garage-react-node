import { useEffect } from "react";
import { useDashboardStore } from "../../../stores/dashboardStore";
import { exportToCsv } from "../../../utils/exportCsv";

const OVERVIEW_METRICS = [
  ["Total Users", "totalUsers"],
  ["Total Cars", "totalCars"],
  ["Total Services", "totalServices"],
  ["Total Appointments", "totalAppointments"],
  ["Total Messages", "totalMessages"],
  ["Total Reviews", "totalReviews"],
  ["Average Rating", "averageRating"],
];

export function useDashboardData() {
  const stats = useDashboardStore((s) => s.stats);
  const isLoading = useDashboardStore((s) => s.isLoading);
  const isError = useDashboardStore((s) => s.isError);
  const message = useDashboardStore((s) => s.message);
  const getDashboardStats = useDashboardStore((s) => s.getDashboardStats);

  useEffect(() => {
    getDashboardStats();
  }, [getDashboardStats]);

  const handleExport = () =>
    exportToCsv(
      OVERVIEW_METRICS.map(([metric, key]) => ({ metric, value: stats?.overview?.[key] })),
      "dashboard-stats"
    );

  return { stats, isLoading, isError, message, handleExport };
}
