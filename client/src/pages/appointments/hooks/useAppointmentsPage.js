import { useEffect, useState } from "react";
import { format } from "date-fns";
import { useAppointmentsStore } from "../../../stores/appointmentsStore";
import { useAdminStore } from "../../../stores/adminStore";
import { useUserStore } from "../../../stores/userStore";
import { useToastAction } from "../../../hooks/useToastAction";
import { exportToCsv } from "../../../utils/exportCsv";
import { useAppointmentForm } from "./useAppointmentForm";
import { useAppointmentStats } from "./useAppointmentStats";
import { useAppointmentFilters } from "./useAppointmentFilters";

const appointmentToCsvRow = (a) => ({
  clientName: a.clientName,
  email: a.email,
  phone: a.phone,
  date: new Date(a.date).toLocaleDateString(),
  time: a.time,
  status: a.status,
  notes: a.notes || "",
});

/**
 * Appointments page state. Everyone can book; listing, stats, the calendar and
 * status changes are admin-only (the API rejects them for regular users).
 */
export function useAppointmentsPage() {
  const isAdmin = useUserStore((s) => Boolean(s.user?.isAdmin));
  const appointments = useAppointmentsStore((s) => s.appointments);
  const isLoading = useAppointmentsStore((s) => s.isLoading);
  const isError = useAppointmentsStore((s) => s.isError);
  const message = useAppointmentsStore((s) => s.message);
  const fetchAppointments = useAppointmentsStore((s) => s.fetchAppointments);
  const createAppointment = useAppointmentsStore((s) => s.createAppointment);
  const updateAppointmentStatus = useAppointmentsStore((s) => s.updateAppointmentStatus);
  const users = useAdminStore((s) => s.users);
  const getUsers = useAdminStore((s) => s.getUsers);
  const run = useToastAction();

  const [view, setView] = useState("list");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isAdmin) return;
    fetchAppointments();
    getUsers();
  }, [isAdmin, fetchAppointments, getUsers]);

  const appointmentForm = useAppointmentForm(users);
  const stats = useAppointmentStats(appointments);
  const appointmentFilters = useAppointmentFilters(appointments);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await run(() => createAppointment(appointmentForm.prepareSubmitData()), {
      success: "Appointment booked ✓",
      onSuccess: appointmentForm.resetForm,
    });
    setIsSubmitting(false);
  };

  const handleStatusChange = (id, status) =>
    run(() => updateAppointmentStatus(id, status), { success: `Status changed to ${status} ✓` });

  const handleExport = () =>
    exportToCsv(appointmentFilters.filteredAppointments.map(appointmentToCsvRow), "appointments");

  return {
    isAdmin,
    view,
    setView,
    users: isAdmin ? users : [],
    minDate: format(new Date(), "yyyy-MM-dd"),
    stats,
    appointmentForm,
    appointmentFilters,
    handleSubmit,
    isSubmitting,
    handleStatusChange,
    handleExport,
    fetchState: { isLoading, isError, message },
  };
}
