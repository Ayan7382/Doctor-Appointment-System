const User = require("../models/User");
const Doctor = require("../models/Doctor");
const { sanitizeUser } = require("./authController");

// @route GET /api/users  (admin only) — optional ?role=patient|doctor|admin
const getUsers = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.role) filter.role = req.query.role;

    const users = await User.find(filter).sort({ createdAt: -1 });
    res.json({ count: users.length, users: users.map(sanitizeUser) });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/users/:id (admin only)
const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ user: sanitizeUser(user) });
  } catch (error) {
    next(error);
  }
};

// @route PATCH /api/users/:id/role (admin only) — promote/demote a user
const updateUserRole = async (req, res, next) => {
  try {
    const { role } = req.body;
    if (!["patient", "doctor", "admin"].includes(role)) {
      return res.status(400).json({ message: "role must be patient, doctor, or admin" });
    }

    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Promoting a patient to doctor: create a public Doctor profile if missing
    if (role === "doctor" && !user.doctorProfile) {
      const doctorDoc = await Doctor.create({
        name: user.fullName,
        specialization: "General Practice",
        department: "General",
        experienceYears: 1,
        email: user.email,
        phone: user.phone,
      });
      user.doctorProfile = doctorDoc._id;
    }

    user.role = role;
    await user.save();
    res.json({ user: sanitizeUser(user) });
  } catch (error) {
    next(error);
  }
};

// @route DELETE /api/users/:id (admin only)
const deleteUser = async (req, res, next) => {
  try {
    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ message: "You can't delete your own account" });
    }

    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({ message: "User removed" });
  } catch (error) {
    next(error);
  }
};

module.exports = { getUsers, getUserById, updateUserRole, deleteUser };
