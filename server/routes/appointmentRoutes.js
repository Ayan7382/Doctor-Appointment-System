const express = require("express");
const {
  createAppointment,
  getMyAppointments,
  getDoctorAppointments,
  getAllAppointments,
  updateAppointmentStatus,
  cancelAppointment,
} = require("../controllers/appointmentController");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.use(protect);

router.post("/", createAppointment);
router.get("/me", getMyAppointments);
router.get("/", authorize("admin"), getAllAppointments);
router.get("/doctor/:doctorId", getDoctorAppointments);
router.patch("/:id/status", updateAppointmentStatus);
router.patch("/:id/cancel", cancelAppointment);

module.exports = router;
