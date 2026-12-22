const Doctor = require("../models/Doctor");

// @route GET /api/doctors
// supports ?search=name-or-specialization & ?department=Cardiology
const getDoctors = async (req, res, next) => {
  try {
    const { search, department } = req.query;
    const filter = {};

    if (department) {
      filter.department = department;
    }

    if (search) {
      const regex = new RegExp(search, "i");
      filter.$or = [{ name: regex }, { specialization: regex }, { subSpecialty: regex }];
    }

    const doctors = await Doctor.find(filter).sort({ createdAt: -1 });
    res.json({ count: doctors.length, doctors });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/doctors/:id
const getDoctorById = async (req, res, next) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    res.json({ doctor });
  } catch (error) {
    next(error);
  }
};

// @route POST /api/doctors  (admin/doctor only)
const createDoctor = async (req, res, next) => {
  try {
    const doctor = await Doctor.create(req.body);
    res.status(201).json({ doctor });
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/doctors/:id (admin, or the doctor editing their own profile)
const updateDoctor = async (req, res, next) => {
  try {
    if (req.user.role === "doctor" && String(req.user.doctorProfile) !== req.params.id) {
      return res.status(403).json({ message: "You can only edit your own doctor profile" });
    }

    const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    res.json({ doctor });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/doctors/mine/profile (doctor only) — the logged-in doctor's own listing
const getMyDoctorProfile = async (req, res, next) => {
  try {
    if (!req.user.doctorProfile) {
      return res.status(404).json({ message: "No doctor profile linked to this account" });
    }
    const doctor = await Doctor.findById(req.user.doctorProfile);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor profile not found" });
    }
    res.json({ doctor });
  } catch (error) {
    next(error);
  }
};

// @route DELETE /api/doctors/:id (admin only)
const deleteDoctor = async (req, res, next) => {
  try {
    const doctor = await Doctor.findByIdAndDelete(req.params.id);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    res.json({ message: "Doctor removed" });
  } catch (error) {
    next(error);
  }
};

// @route POST /api/doctors/:id/reviews (patient only)
const addReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;
    if (!rating || !comment) {
      return res.status(400).json({ message: "Rating and comment are required" });
    }

    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    doctor.reviews.unshift({
      user: req.user._id,
      name: req.user.fullName,
      rating: Number(rating),
      comment,
    });

    doctor.rating =
      doctor.reviews.reduce((sum, r) => sum + r.rating, 0) / doctor.reviews.length;

    await doctor.save();
    res.status(201).json({ doctor });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/doctors/:id/available-slots?date=YYYY-MM-DD
const getAvailableSlots = async (req, res, next) => {
  try {
    const Appointment = require("../models/Appointment");
    const { date } = req.query;
    if (!date) {
      return res.status(400).json({ message: "A date query param (YYYY-MM-DD) is required" });
    }

    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    const dayOfWeek = new Date(`${date}T00:00:00`).getDay();
    if (!doctor.workingDays.includes(dayOfWeek)) {
      return res.json({ slots: [] });
    }

    const toMinutes = (t) => {
      const [h, m] = t.split(":").map(Number);
      return h * 60 + m;
    };
    const toTime = (mins) => {
      const h = String(Math.floor(mins / 60)).padStart(2, "0");
      const m = String(mins % 60).padStart(2, "0");
      return `${h}:${m}`;
    };

    const start = toMinutes(doctor.workingHours.start);
    const end = toMinutes(doctor.workingHours.end);
    const step = doctor.slotDurationMinutes || 60;

    const allSlots = [];
    for (let t = start; t < end; t += step) {
      allSlots.push(toTime(t));
    }

    const booked = await Appointment.find({
      doctor: doctor._id,
      date,
      status: { $ne: "cancelled" },
    }).select("timeSlot -_id");
    const bookedSet = new Set(booked.map((b) => b.timeSlot));

    const slots = allSlots.map((time) => ({
      time,
      available: !bookedSet.has(time),
    }));

    res.json({ date, slots });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDoctors,
  getDoctorById,
  createDoctor,
  updateDoctor,
  deleteDoctor,
  addReview,
  getAvailableSlots,
  getMyDoctorProfile,
};
