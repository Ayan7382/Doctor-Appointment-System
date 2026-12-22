const ContactMessage = require("../models/ContactMessage");
const sendEmail = require("../utils/sendEmail");

// @route POST /api/contact  (public)
const submitContactMessage = async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: "Name, email, subject, and message are required" });
    }

    const contactMessage = await ContactMessage.create({ name, email, phone, subject, message });

    // Best-effort notification email; never block the user's submission on this.
    try {
      await sendEmail({
        to: process.env.ADMIN_EMAIL || "admin@nuvica.med",
        subject: `New contact form message: ${subject}`,
        text: `From: ${name} <${email}>\nPhone: ${phone || "—"}\n\n${message}`,
      });
    } catch (emailError) {
      console.error("Contact form notification email failed:", emailError.message);
    }

    res.status(201).json({ message: "Thanks for reaching out — we'll get back to you soon.", contactMessage });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/contact  (admin only)
const getContactMessages = async (req, res, next) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.json({ count: messages.length, messages });
  } catch (error) {
    next(error);
  }
};

// @route PATCH /api/contact/:id/status (admin only)
const updateContactMessageStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!["new", "read", "resolved"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const contactMessage = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!contactMessage) {
      return res.status(404).json({ message: "Message not found" });
    }
    res.json({ contactMessage });
  } catch (error) {
    next(error);
  }
};

module.exports = { submitContactMessage, getContactMessages, updateContactMessageStatus };
