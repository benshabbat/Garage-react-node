import PropTypes from "prop-types";
import { capitalize } from "../../../utils/formatters";

const STATUS_OPTIONS = ["pending", "confirmed", "cancelled"];

/** One appointment with its details and the quick status buttons. */
const AppointmentCard = ({ appointment, onStatusChange }) => (
  <div className="appointment-card">
    <div className="appointment-header">
      <h3>{appointment.clientName}</h3>
      <span className={`status status-${appointment.status}`}>{appointment.status}</span>
    </div>
    <div className="appointment-details">
      {appointment.user && (
        <p className="linked-user">
          <strong>👤 Linked User:</strong> {appointment.user.username || appointment.user.email}
        </p>
      )}
      <p>
        <strong>📧 Email:</strong> {appointment.email}
      </p>
      <p>
        <strong>📞 Phone:</strong> {appointment.phone}
      </p>
      <p>
        <strong>📅 Date:</strong> {new Date(appointment.date).toLocaleDateString()}
      </p>
      <p>
        <strong>🕐 Time:</strong> {appointment.time}
      </p>
      {appointment.notes && (
        <p>
          <strong>📝 Notes:</strong> {appointment.notes}
        </p>
      )}
    </div>
    <div className="appointment-actions">
      <span className="action-label">Update status:</span>
      {STATUS_OPTIONS.map((s) => (
        <button
          key={s}
          className={`action-status-btn action-${s} ${appointment.status === s ? "active-status" : ""}`}
          disabled={appointment.status === s}
          onClick={() => onStatusChange(appointment._id, s)}
          aria-pressed={appointment.status === s}
        >
          {capitalize(s)}
        </button>
      ))}
    </div>
  </div>
);

AppointmentCard.propTypes = {
  appointment: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    clientName: PropTypes.string,
    email: PropTypes.string,
    phone: PropTypes.string,
    date: PropTypes.string,
    time: PropTypes.string,
    notes: PropTypes.string,
    status: PropTypes.string,
    user: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  }).isRequired,
  onStatusChange: PropTypes.func.isRequired,
};

export default AppointmentCard;
