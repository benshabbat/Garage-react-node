import PropTypes from "prop-types";

/** Titled dashboard section; shows `emptyText` instead of the content when `isEmpty`. */
const DashboardSection = ({ title, isEmpty = false, emptyText, children }) => (
  <section className="section">
    <h2>{title}</h2>
    {isEmpty ? <div className="empty-state">{emptyText}</div> : children}
  </section>
);

DashboardSection.propTypes = {
  title: PropTypes.string.isRequired,
  isEmpty: PropTypes.bool,
  emptyText: PropTypes.string,
  children: PropTypes.node,
};

export default DashboardSection;
