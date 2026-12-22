const express = require("express");
const {
  getDoctors,
  getDoctorById,
  createDoctor,
  updateDoctor,
  deleteDoctor,
  addReview,
  getAvailableSlots,
  getMyDoctorProfile,
} = require("../controllers/doctorController");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.get("/mine/profile", protect, authorize("doctor"), getMyDoctorProfile);

router.get("/", getDoctors);
router.get("/:id", getDoctorById);
router.get("/:id/available-slots", getAvailableSlots);
router.post("/:id/reviews", protect, addReview);

router.post("/", protect, authorize("admin", "doctor"), createDoctor);
router.put("/:id", protect, authorize("admin", "doctor"), updateDoctor);
router.delete("/:id", protect, authorize("admin"), deleteDoctor);

module.exports = router;
