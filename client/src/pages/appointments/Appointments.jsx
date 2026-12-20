import "./appointments.css";
import { useAppointmentsPage } from "./hooks/useAppointmentsPage";
import AppointmentStats from "./components/AppointmentStats";
import AppointmentForm from "./components/AppointmentForm";
import AppointmentsList from "./components/AppointmentsList";
import AppointmentCalendar from "./components/AppointmentCalendar";
import AppointmentViewToggle from "./components/AppointmentViewToggle";

const Appointments = () => {
  const {
    isAdmin,
    view,
    setView,
    users,
    minDate,
    stats,
    appointmentForm,
    appointmentFilters,
    handleSubmit,
    isSubmitting,
    handleStatusChange,
    handleExport,
    fetchState,
  } = useAppointmentsPage();

  const form = (
    <AppointmentForm
      formData={appointmentForm.formData}
      users={users}
      minDate={minDate}
      handleChange={appointmentForm.handleChange}
      handleSubmit={handleSubmit}
      isLoading={isSubmitting}
    />
  );

  return (
    <div className="appointments-container">
      <div className="appointments-header">
        <h1>🗓️ Appointment Management</h1>
        <p>Schedule and manage your garage appointments</p>
      </div>

      {!isAdmin ? (
        <div className="appointments-content">{form}</div>
      ) : (
        <>
          <AppointmentStats stats={stats} />
          <AppointmentViewToggle view={view} setView={setView} />

          {view === "calendar" ? (
            <AppointmentCalendar appointments={appointmentFilters.filteredAppointments} />
          ) : (
            <div className="appointments-content">
              {form}
              <AppointmentsList
                filteredAppointments={appointmentFilters.filteredAppointments}
                filterStatus={appointmentFilters.filterStatus}
                setFilterStatus={appointmentFilters.setFilterStatus}
                fetchState={fetchState}
                searchTerm={appointmentFilters.searchTerm}
                setSearchTerm={appointmentFilters.setSearchTerm}
                handleStatusChange={handleStatusChange}
                handleExport={handleExport}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Appointments;
