// Run with: npm run seed:bulk        (import both files)
//           npm run seed:bulk -- -d   (wipe doctors + non-admin users first)
//
// Imports server/seed/data/doctors-50.json and users-50.json through the
// actual Mongoose models (not a raw mongoimport), so password hashing and
// schema validation happen exactly as they would through the API.
require("dotenv").config();
const fs = require("fs");
const path = require("path");
const connectDB = require("../config/db");
const Doctor = require("../models/Doctor");
const User = require("../models/User");

const doctorsPath = path.join(__dirname, "data", "doctors-50.json");
const usersPath = path.join(__dirname, "data", "users-50.json");

const run = async () => {
  await connectDB();

  if (process.argv.includes("-d")) {
    await Doctor.deleteMany();
    await User.deleteMany({ role: { $ne: "admin" } });
    console.log("Cleared doctors and non-admin users.");
    process.exit(0);
  }

  const doctors = JSON.parse(fs.readFileSync(doctorsPath, "utf8"));
  const users = JSON.parse(fs.readFileSync(usersPath, "utf8"));

  let doctorsCreated = 0;
  let doctorsSkipped = 0;
  for (const doctorData of doctors) {
    const exists = await Doctor.findOne({ email: doctorData.email });
    if (exists) {
      doctorsSkipped += 1;
      continue;
    }
    await Doctor.create(doctorData);
    doctorsCreated += 1;
  }

  let usersCreated = 0;
  let usersSkipped = 0;
  for (const userData of users) {
    const exists = await User.findOne({ email: userData.email.toLowerCase() });
    if (exists) {
      usersSkipped += 1;
      continue;
    }

    // If this "user" record is a doctor account, link it to a matching
    // Doctor listing (by name) if one was just created above, otherwise
    // leave doctorProfile unset — it'll behave like any other doctor
    // account until an admin/the doctor fills in a listing.
    const user = await User.create(userData);
    if (user.role === "doctor") {
      const matchingDoctor = await Doctor.findOne({ name: { $regex: user.fullName, $options: "i" } });
      if (matchingDoctor && !matchingDoctor.email) {
        matchingDoctor.email = user.email;
        await matchingDoctor.save();
      }
      if (matchingDoctor) {
        user.doctorProfile = matchingDoctor._id;
        await user.save();
      }
    }
    usersCreated += 1;
  }

  console.log(`Doctors: ${doctorsCreated} created, ${doctorsSkipped} skipped (already existed).`);
  console.log(`Users: ${usersCreated} created, ${usersSkipped} skipped (already existed).`);
  console.log("Note: every seeded user's password is 'Password@123' unless you edited the JSON files.");
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
