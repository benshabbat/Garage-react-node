import { useDashboardStore } from "../../stores/dashboardStore";
import { truncate } from "../../utils/formatters";
import DashboardTable from "./DashboardTable";

const COLUMNS = [
  { header: "From", render: (m) => m.from?.username || m.from?.email || "System" },
  { header: "To", render: (m) => m.to?.username || m.to?.email || "User" },
  { header: "Subject", className: "message-title", render: (m) => m.title || "No Subject" },
  {
    header: "Description",
    className: "message-desc",
    render: (m) => truncate(m.description, 50) || "N/A",
  },
  {
    header: "Status",
    render: (m) => (
      <span className={`status-badge ${m.read ? "completed" : "pending"}`}>
        {m.read ? "Read" : "Unread"}
      </span>
    ),
  },
  { header: "Date", render: (m) => new Date(m.createdAt).toLocaleDateString("en-US") },
];

const RecentMessages = () => {
  const messages = useDashboardStore((s) => s.stats?.messages?.recent);

  return (
    <DashboardTable
      title="Recent Messages"
      rows={messages}
      columns={COLUMNS}
      emptyText="No messages to display"
    />
  );
};

export default RecentMessages;
