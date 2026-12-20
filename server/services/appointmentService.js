import Appointment from "../models/Appointment.js";
import { templatePhone } from "../utils/templates.js";
import { createError } from "../utils/error.js";
import { pickAllowed, paginate } from "../utils/queryHelpers.js";
import { sendAppointmentConfirmation, sendStatusUpdate } from "./emailService.js";

const ALLOWED_APPOINTMENT_CREATE_FIELDS = [
  "clientName",
  "email",
  "phone",
  "date",
  "time",
  "notes",
  "user",
];
const ALLOWED_APPOINTMENT_UPDATE_FIELDS = [
  "clientName",
  "email",
  "phone",
  "date",
  "time",
  "notes",
  "status",
];

const createAppointment = async (req) => {
  const { phone } = req.body;
  const formattedPhone = phone ? templatePhone(phone) : phone;

  const safeBody = pickAllowed(req.body, ALLOWED_APPOINTMENT_CREATE_FIELDS);

  const newAppointment = new Appointment({ ...safeBody, phone: formattedPhone });
  const savedAppointment = await newAppointment.save();
  sendAppointmentConfirmation(savedAppointment); // fire-and-forget
  return savedAppointment;
};

const USER_POPULATE = { path: "user", select: "username email phone" };

const getAppointments = async (req) =>
  paginate(Appointment, req, { populate: USER_POPULATE, sort: { date: -1, createdAt: -1 } });

const getAppointment = async (req) => {
  const appointment = await Appointment.findById(req.params.id).populate(USER_POPULATE);
  if (!appointment) throw createError(404, "Appointment not found");
  return appointment;
};

const updateAppointment = async (req) => {
  const updateData = pickAllowed(req.body, ALLOWED_APPOINTMENT_UPDATE_FIELDS);
  if (updateData.phone) updateData.phone = templatePhone(updateData.phone);

  const updatedAppointment = await Appointment.findByIdAndUpdate(
    req.params.id,
    { $set: updateData },
    { new: true }
  ).populate(USER_POPULATE);
  if (!updatedAppointment) throw createError(404, "Appointment not found");
  return updatedAppointment;
};

const updateAppointmentStatus = async (req) => {
  const { status } = req.body;
  const updatedAppointment = await Appointment.findByIdAndUpdate(
    req.params.id,
    { $set: { status } },
    { new: true }
  ).populate(USER_POPULATE);
  if (!updatedAppointment) throw createError(404, "Appointment not found");
  sendStatusUpdate(updatedAppointment); // fire-and-forget
  return updatedAppointment;
};

const deleteAppointment = async (req) => {
  const deleted = await Appointment.findByIdAndDelete(req.params.id);
  if (!deleted) throw createError(404, "Appointment not found");
  return "Appointment has been deleted";
};

const VALID_STATUSES = ["pending", "confirmed", "cancelled"];

const getAppointmentsByStatus = async (req) => {
  const { status } = req.query;
  if (!status || !VALID_STATUSES.includes(status)) {
    throw createError(400, `Status must be one of: ${VALID_STATUSES.join(", ")}`);
  }
  return paginate(Appointment, req, { filter: { status }, sort: { date: -1 } });
};

const getAppointmentsByDateRange = async (req) => {
  const { startDate, endDate } = req.query;

  if (!startDate || !endDate) {
    throw createError(400, "startDate and endDate are required");
  }

  const start = new Date(startDate);
  const end = new Date(endDate);

  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    throw createError(400, "Invalid date format");
  }

  if (start > end) {
    throw createError(400, "startDate must be before endDate");
  }

  return paginate(Appointment, req, {
    filter: { date: { $gte: start, $lte: end } },
    sort: { date: 1 },
  });
};

const appointmentService = {
  createAppointment,
  getAppointments,
  getAppointment,
  updateAppointment,
  updateAppointmentStatus,
  deleteAppointment,
  getAppointmentsByStatus,
  getAppointmentsByDateRange,
};

export default appointmentService;
