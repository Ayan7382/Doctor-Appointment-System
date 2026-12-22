// Run with: npm run seed        (populate)
//           npm run seed:destroy (wipe the doctors collection)
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Doctor = require("../models/Doctor");

const doctors = [
  {
    name: "Dr. Sarah Chen",
    specialization: "Cardiologist",
    subSpecialty: "Heart Surgery Specialist",
    department: "Cardiology",
    experienceYears: 15,
    bio: "Interventional cardiologist focused on minimally invasive heart procedures.",
    education: ["MD Cardiology, Harvard Medical School", "Fellowship, Cleveland Clinic"],
    specializations: ["Interventional Cardiology", "Heart Valve Repair", "TAVR"],
    publications: "Over 25 peer-reviewed articles on cardiovascular innovations",
    email: "sarah.chen@nuvica.med",
    phone: "+8801167073600",
    address: "123 Health Ave, City, Country",
    location: "Downtown Medical Center",
    consultationFee: 120,
    rating: 4.9,
  },
  {
    name: "Dr. Liam Patel",
    specialization: "Cardiologist",
    subSpecialty: "Preventive Cardiology",
    department: "Cardiology",
    experienceYears: 8,
    bio: "Focuses on preventive cardiac care and long-term heart health plans.",
    education: ["MD, Johns Hopkins University"],
    specializations: ["Preventive Cardiology", "Cardiac Imaging"],
    consultationFee: 90,
    location: "Nuvica North Wing",
    rating: 4.7,
  },
  {
    name: "Dr. Aisha Khan",
    specialization: "Neurologist",
    subSpecialty: "Movement Disorders",
    department: "Neurology",
    experienceYears: 12,
    bio: "Specialist in movement disorders including Parkinson's disease.",
    education: ["MD Neurology, Stanford University"],
    specializations: ["Movement Disorders", "Epilepsy Management"],
    consultationFee: 110,
    location: "Nuvica Neuroscience Center",
    rating: 4.8,
  },
  {
    name: "Dr. Maria Chen",
    specialization: "Endocrinologist",
    subSpecialty: "Diabetes & Metabolism",
    department: "Endocrinology",
    experienceYears: 10,
    bio: "Helps patients manage diabetes, thyroid disorders, and metabolic health.",
    education: ["MD Endocrinology, UCLA"],
    specializations: ["Diabetes Management", "Thyroid Disorders"],
    consultationFee: 95,
    location: "Nuvica Wellness Clinic",
    rating: 4.9,
  },
  {
    name: "Dr. James Okafor",
    specialization: "Gastroenterologist",
    subSpecialty: "Digestive Health",
    department: "Gastroenterology",
    experienceYears: 9,
    bio: "Treats digestive disorders with a focus on minimally invasive endoscopy.",
    education: ["MD, University of Toronto"],
    specializations: ["Endoscopy", "IBD Management"],
    consultationFee: 100,
    location: "Nuvica South Campus",
    rating: 4.6,
  },
  {
    name: "Dr. Elena Petrova",
    specialization: "Nephrologist",
    subSpecialty: "Kidney Care",
    department: "Nephrology",
    experienceYears: 14,
    bio: "Specializes in chronic kidney disease management and dialysis care.",
    education: ["MD Nephrology, Charité Berlin"],
    specializations: ["Dialysis Care", "Chronic Kidney Disease"],
    consultationFee: 105,
    location: "Nuvica Renal Center",
    rating: 4.8,
  },
];

const run = async () => {
  await connectDB();

  if (process.argv.includes("-d")) {
    await Doctor.deleteMany();
    console.log("Doctors collection cleared");
    process.exit(0);
  }

  await Doctor.deleteMany();
  await Doctor.insertMany(doctors);
  console.log(`Seeded ${doctors.length} doctors`);
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  mongoose.connection.close();
  process.exit(1);
});
