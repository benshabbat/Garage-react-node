import PropTypes from "prop-types";

const VIEWS = [
  { key: "list", label: "📋 List" },
  { key: "calendar", label: "📅 Calendar" },
];

const AppointmentViewToggle = ({ view, setView }) => (
  <div className="apt-view-toggle">
    {VIEWS.map(({ key, label }) => (
      <button
        key={key}
        className={`apt-view-btn${view === key ? " active" : ""}`}
        onClick={() => setView(key)}
        aria-pressed={view === key}
      >
        {label}
      </button>
    ))}
  </div>
);

AppointmentViewToggle.propTypes = {
  view: PropTypes.oneOf(["list", "calendar"]).isRequired,
  setView: PropTypes.func.isRequired,
};

export default AppointmentViewToggle;
