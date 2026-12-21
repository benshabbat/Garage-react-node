import { useDashboardStore } from "../../stores/dashboardStore";
import { truncate } from "../../utils/formatters";
import { formatShortDate } from "../../utils/dateUtils";
import DashboardTable from "./DashboardTable";

const COLUMNS = [
  { header: "Client Name", className: "client-name", render: (a) => a.clientName || "Unknown" },
  { header: "Email", className: "email-cell", render: (a) => a.email || "N/A" },
  { header: "Phone", className: "phone-cell", render: (a) => a.phone || "N/A" },
  { header: "Date", render: (a) => formatShortDate(a.date) },
  { header: "Time", className: "time-cell", render: (a) => a.time },
  { header: "Notes", className: "notes-cell", render: (a) => truncate(a.notes, 40) || "None" },
  {
    header: "Status",
    render: (a) => <span className={`status-badge ${a.status}`}>{a.status || "pending"}</span>,
  },
];

const RecentAppointments = () => {
  const appointments = useDashboardStore((s) => s.stats?.appointments?.recent);

  return (
    <DashboardTable
      title="Recent Appointments"
      rows={appointments}
      columns={COLUMNS}
      emptyText="No appointments to display"
    />
  );
};

export default RecentAppointments;
