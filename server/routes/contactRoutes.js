const express = require("express");
const {
  submitContactMessage,
  getContactMessages,
  updateContactMessageStatus,
} = require("../controllers/contactController");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.post("/", submitContactMessage);
router.get("/", protect, authorize("admin"), getContactMessages);
router.patch("/:id/status", protect, authorize("admin"), updateContactMessageStatus);

module.exports = router;
