const express = require("express");
const upload = require("../middleware/upload");
const { handleImageUpload } = require("../controllers/uploadController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.post("/", protect, upload.single("image"), handleImageUpload);

module.exports = router;
