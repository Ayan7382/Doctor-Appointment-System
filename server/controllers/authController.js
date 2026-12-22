const crypto = require("crypto");
const User = require("../models/User");
const Doctor = require("../models/Doctor");
const generateToken = require("../utils/generateToken");
const sendEmail = require("../utils/sendEmail");

const sanitizeUser = (user) => ({
  id: user._id,
  fullName: user.fullName,
  email: user.email,
  role: user.role,
  phone: user.phone,
  dateOfBirth: user.dateOfBirth,
  gender: user.gender,
  bloodGroup: user.bloodGroup,
  heightCm: user.heightCm,
  weightKg: user.weightKg,
  allergies: user.allergies,
  emergencyContact: user.emergencyContact,
  avatar: user.avatar,
  doctorProfile: user.doctorProfile || null,
  createdAt: user.createdAt,
});

// @route POST /api/auth/register
const register = async (req, res, next) => {
  try {
    const { fullName, email, password, role, phone } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({ message: "Full name, email and password are required" });
    }

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(409).json({ message: "An account with this email already exists" });
    }

    // Public registration can only ever create patients or doctors,
    // never admins (admin accounts are provisioned separately).
    const user = await User.create({
      fullName,
      email,
      password,
      phone,
      role: role === "doctor" ? "doctor" : "patient",
    });

    // If registering as a doctor, auto-create a bare-bones public Doctor profile
    // that the doctor (or an admin) can flesh out later.
    if (user.role === "doctor") {
      const doctorDoc = await Doctor.create({
        name: user.fullName,
        specialization: "General Practice",
        department: "General",
        experienceYears: 1,
        email: user.email,
        phone: user.phone,
      });
      user.doctorProfile = doctorDoc._id;
      await user.save();
    }

    const token = generateToken(user._id);
    res.status(201).json({ token, user: sanitizeUser(user) });
  } catch (error) {
    next(error);
  }
};

// @route POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = generateToken(user._id);
    res.json({ token, user: sanitizeUser(user) });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/auth/me
const getMe = async (req, res, next) => {
  try {
    res.json({ user: sanitizeUser(req.user) });
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/auth/me  (logged-in user updates their own profile)
const updateProfile = async (req, res, next) => {
  try {
    const editableFields = [
      "fullName",
      "phone",
      "dateOfBirth",
      "gender",
      "bloodGroup",
      "heightCm",
      "weightKg",
      "allergies",
      "emergencyContact",
      "avatar",
    ];

    editableFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        req.user[field] = req.body[field];
      }
    });

    await req.user.save();
    res.json({ user: sanitizeUser(req.user) });
  } catch (error) {
    next(error);
  }
};

// @route POST /api/auth/forgot-password
const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await User.findOne({ email: email.toLowerCase() });

    // Always respond the same way whether or not the account exists,
    // so this endpoint can't be used to check which emails are registered.
    const genericResponse = {
      message: "If an account with that email exists, a password reset link has been sent.",
    };

    if (!user) {
      return res.json(genericResponse);
    }

    const rawToken = crypto.randomBytes(32).toString("hex");
    user.resetPasswordToken = crypto.createHash("sha256").update(rawToken).digest("hex");
    user.resetPasswordExpire = Date.now() + 60 * 60 * 1000; // 1 hour
    await user.save();

    const clientOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";
    const resetUrl = `${clientOrigin}/reset-password/${rawToken}`;

    try {
      await sendEmail({
        to: user.email,
        subject: "Reset your Nuvica password",
        text: `You requested a password reset. Click the link below to choose a new password (valid for 1 hour):\n\n${resetUrl}\n\nIf you didn't request this, you can safely ignore this email.`,
      });
    } catch (emailError) {
      // Don't leave the account in a broken state if email sending fails
      user.resetPasswordToken = null;
      user.resetPasswordExpire = null;
      await user.save();
      return next(emailError);
    }

    res.json(genericResponse);
  } catch (error) {
    next(error);
  }
};

// @route POST /api/auth/reset-password/:token
const resetPassword = async (req, res, next) => {
  try {
    const { password } = req.body;
    if (!password || password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    const hashedToken = crypto.createHash("sha256").update(req.params.token).digest("hex");

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpire: { $gt: Date.now() },
    }).select("+resetPasswordToken +resetPasswordExpire");

    if (!user) {
      return res.status(400).json({ message: "This reset link is invalid or has expired" });
    }

    user.password = password;
    user.resetPasswordToken = null;
    user.resetPasswordExpire = null;
    await user.save();

    const token = generateToken(user._id);
    res.json({ token, user: sanitizeUser(user), message: "Password updated successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login, getMe, updateProfile, forgotPassword, resetPassword, sanitizeUser };
