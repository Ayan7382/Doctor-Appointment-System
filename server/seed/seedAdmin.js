// Run with: npm run seed:admin
// Creates a default admin account if one doesn't already exist.
require("dotenv").config();
const connectDB = require("../config/db");
const User = require("../models/User");

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@precure.med";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Admin@12345";

const run = async () => {
  await connectDB();

  const existing = await User.findOne({ email: ADMIN_EMAIL });
  if (existing) {
    if (existing.role !== "admin") {
      existing.role = "admin";
      await existing.save();
      console.log(`Existing user ${ADMIN_EMAIL} promoted to admin.`);
    } else {
      console.log(`Admin account already exists: ${ADMIN_EMAIL}`);
    }
    process.exit(0);
  }

  await User.create({
    fullName: "Precure Admin",
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
    role: "admin",
  });

  console.log("Admin account created:");
  console.log(`  email:    ${ADMIN_EMAIL}`);
  console.log(`  password: ${ADMIN_PASSWORD}`);
  console.log(
    "Change this password after first login, or set ADMIN_EMAIL / ADMIN_PASSWORD in .env before seeding.",
  );
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
