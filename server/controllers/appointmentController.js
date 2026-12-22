const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");

const isPastDateTime = (date, timeSlot) => {
  const [h, m] = timeSlot.split(":").map(Number);
  const dt = new Date(`${date}T00:00:00`);
  dt.setHours(h, m, 0, 0);
  return dt.getTime() < Date.now();
};

// @route POST /api/appointments  (logged-in patient)
const createAppointment = async (req, res, next) => {
  try {
    const { doctorId, date, timeSlot, reason } = req.body;

    if (!doctorId || !date || !timeSlot) {
      return res.status(400).json({ message: "doctorId, date and timeSlot are required" });
    }

    if (isPastDateTime(date, timeSlot)) {
      return res.status(400).json({ message: "You can't book a slot in the past" });
    }

    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    const appointment = await Appointment.create({
      patient: req.user._id,
      doctor: doctorId,
      date,
      timeSlot,
      reason: reason || "",
    });

    const populated = await appointment.populate([
      { path: "doctor", select: "name specialization image" },
      { path: "patient", select: "fullName email" },
    ]);

    res.status(201).json({ appointment: populated });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/appointments/me  (logged-in patient's own appointments)
const getMyAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.find({ patient: req.user._id })
      .populate("doctor", "name specialization image consultationFee")
      .sort({ date: 1, timeSlot: 1 });

    res.json({ count: appointments.length, appointments });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/appointments/doctor/:doctorId  (that doctor, or admin)
const getDoctorAppointments = async (req, res, next) => {
  try {
    const isOwner =
      req.user.role === "doctor" && String(req.user.doctorProfile) === req.params.doctorId;
    if (!isOwner && req.user.role !== "admin") {
      return res.status(403).json({ message: "You can only view your own appointments" });
    }

    const appointments = await Appointment.find({ doctor: req.params.doctorId })
      .populate("patient", "fullName email phone")
      .sort({ date: 1, timeSlot: 1 });

    res.json({ count: appointments.length, appointments });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/appointments  (admin only — every appointment in the system)
const getAllAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.find()
      .populate("patient", "fullName email")
      .populate("doctor", "name specialization")
      .sort({ date: -1, timeSlot: 1 });

    res.json({ count: appointments.length, appointments });
  } catch (error) {
    next(error);
  }
};

// @route PATCH /api/appointments/:id/status  (owning doctor or admin) — confirm/complete
const updateAppointmentStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!["pending", "confirmed", "completed", "cancelled"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const appointment = await Appointment.findById(req.params.id).populate("doctor", "_id");
    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    const isOwningDoctor =
      req.user.role === "doctor" &&
      String(req.user.doctorProfile) === String(appointment.doctor._id);
    if (!isOwningDoctor && req.user.role !== "admin") {
      return res.status(403).json({ message: "You can't update this appointment" });
    }

    appointment.status = status;
    await appointment.save();
    res.json({ appointment });
  } catch (error) {
    next(error);
  }
};

// @route PATCH /api/appointments/:id/cancel
const cancelAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    const isOwner = appointment.patient.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== "admin") {
      return res.status(403).json({ message: "You can only cancel your own appointments" });
    }

    appointment.status = "cancelled";
    await appointment.save();

    res.json({ appointment });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createAppointment,
  getMyAppointments,
  getDoctorAppointments,
  getAllAppointments,
  updateAppointmentStatus,
  cancelAppointment,
};
