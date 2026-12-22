const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    name: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
  },
  { timestamps: true }
);

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    specialization: { type: String, required: true, trim: true },
    subSpecialty: { type: String, default: "" },
    department: {
      type: String,
      required: true,
      // matches the departments already shown on the Department page
      enum: ["Cardiology", "Neurology", "Endocrinology", "Gastroenterology", "Nephrology", "General"],
      default: "General",
    },
    experienceYears: { type: Number, required: true, default: 1 },
    image: { type: String, default: "" },
    bio: { type: String, default: "" },
    education: [{ type: String }],
    specializations: [{ type: String }],
    publications: { type: String, default: "" },
    email: { type: String, default: "" },
    phone: { type: String, default: "" },
    address: { type: String, default: "" },
    location: { type: String, default: "" },
    consultationFee: { type: Number, default: 50 },
    rating: { type: Number, default: 4.8 },
    reviews: [reviewSchema],
    // Days of the week the doctor accepts bookings, used to generate open slots
    workingDays: {
      type: [Number], // 0 = Sunday ... 6 = Saturday
      default: [1, 2, 3, 4, 5],
    },
    workingHours: {
      start: { type: String, default: "09:00" },
      end: { type: String, default: "17:00" },
    },
    slotDurationMinutes: { type: Number, default: 60 },
  },
  { timestamps: true }
);

doctorSchema.virtual("numReviews").get(function numReviews() {
  return this.reviews ? this.reviews.length : 0;
});

doctorSchema.set("toJSON", { virtuals: true });
doctorSchema.set("toObject", { virtuals: true });

module.exports = mongoose.model("Doctor", doctorSchema);
