import PropTypes from "prop-types";
import { capitalize } from "../../../utils/formatters";
import AppointmentCard from "./AppointmentCard";

const FILTER_STATUSES = ["all", "pending", "confirmed", "cancelled"];

const EmptyAppointments = () => (
  <div className="no-appointments">
    <div className="empty-state-icon">📅</div>
    <p>No appointments found</p>
    <small>Try adjusting your filters or search term</small>
  </div>
);

/**
 * AppointmentsList displays the list of appointments with filters, search, and quick status update
 */
const AppointmentsList = ({
  filteredAppointments,
  filterStatus,
  setFilterStatus,
  fetchState,
  searchTerm,
  setSearchTerm,
  handleStatusChange,
  handleExport,
}) => (
  <section className="appointments-list-section">
    <div className="list-header">
      <h2>📋 Scheduled Appointments</h2>
      <div className="list-controls">
        <input
          type="search"
          className="apt-search-input"
          placeholder="Search name, email, phone..."
          aria-label="Search appointments by name, email, or phone"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="filter-buttons">
          {FILTER_STATUSES.map((status) => (
            <button
              key={status}
              className={`filter-btn ${filterStatus === status ? "active" : ""}`}
              onClick={() => setFilterStatus(status)}
              aria-pressed={filterStatus === status}
            >
              {capitalize(status)}
            </button>
          ))}
        </div>
        <button className="apt-export-btn" onClick={handleExport} title="Export to CSV">
          ⬇ Export CSV
        </button>
      </div>
    </div>
    <div className="appointments-list">
      {fetchState.isLoading && <div className="loading">⏳ Loading appointments...</div>}
      {!fetchState.isLoading &&
        !fetchState.isError &&
        (filteredAppointments?.length ? (
          filteredAppointments.map((appointment) => (
            <AppointmentCard
              key={appointment._id}
              appointment={appointment}
              onStatusChange={handleStatusChange}
            />
          ))
        ) : (
          <EmptyAppointments />
        ))}
      {fetchState.isError && (
        <div className="error">⚠️ Error: {fetchState.message || "Failed to load appointments"}</div>
      )}
    </div>
  </section>
);

AppointmentsList.propTypes = {
  filteredAppointments: PropTypes.array,
  filterStatus: PropTypes.string.isRequired,
  setFilterStatus: PropTypes.func.isRequired,
  fetchState: PropTypes.shape({
    isLoading: PropTypes.bool,
    isError: PropTypes.bool,
    message: PropTypes.string,
  }).isRequired,
  searchTerm: PropTypes.string,
  setSearchTerm: PropTypes.func,
  handleStatusChange: PropTypes.func.isRequired,
  handleExport: PropTypes.func.isRequired,
};

export default AppointmentsList;
