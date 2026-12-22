// One-off generator — run with: node generateSeedData.cjs
// Produces doctors-50.json and users-50.json in this same folder.
const fs = require("fs");
const path = require("path");

const firstNames = [
  "Sarah","Liam","Aisha","Maria","James","Elena","Noah","Fatima","Ethan","Priya",
  "Daniel","Sofia","Michael","Layla","William","Grace","Benjamin","Amara","Lucas","Hana",
  "Henry","Zara","Alexander","Mei","David","Ingrid","Samuel","Chidi","Oliver","Ana",
  "Thomas","Yuki","Joseph","Nadia","Andrew","Elif","Matthew","Ines","Christopher","Ola",
  "Nathan","Sana","Ryan","Petra","Adam","Amina","Victor","Lena","Isaac","Tara"
];

const lastNames = [
  "Chen","Patel","Khan","Garcia","Okafor","Petrova","Kim","Hassan","Rossi","Sharma",
  "Nguyen","Muller","Johnson","Haddad","Bennett","Kowalski","Ibrahim","Tanaka","Silva","Park",
  "Novak","Zhang","Osei","Andersson","Costa","Popescu","Reyes","Adeyemi","Fischer","Moreno",
  "Wright","Sato","Kaur","Demir","Bianchi","Larsen","Ferreira","Dubois","Adams","Diallo",
  "Kowalczyk","Alvi","Meyer","Novotny","Barros","Rahman","Schmidt","Okonkwo","Lindqvist","Mensah"
];

const departments = ["Cardiology", "Neurology", "Endocrinology", "Gastroenterology", "Nephrology", "General"];

const specializationsByDept = {
  Cardiology: ["Cardiologist", "Interventional Cardiologist", "Cardiac Electrophysiologist"],
  Neurology: ["Neurologist", "Pediatric Neurologist", "Neurophysiologist"],
  Endocrinology: ["Endocrinologist", "Diabetes Specialist", "Thyroid Specialist"],
  Gastroenterology: ["Gastroenterologist", "Hepatologist", "Colorectal Specialist"],
  Nephrology: ["Nephrologist", "Dialysis Specialist", "Transplant Nephrologist"],
  General: ["General Physician", "Family Medicine Doctor", "Primary Care Physician"],
};

const subSpecialtiesByDept = {
  Cardiology: ["Heart Surgery", "Preventive Cardiology", "Heart Failure", "Arrhythmia Management"],
  Neurology: ["Movement Disorders", "Epilepsy", "Stroke Care", "Headache Medicine"],
  Endocrinology: ["Diabetes & Metabolism", "Thyroid Disorders", "Pediatric Endocrinology", "Bone Health"],
  Gastroenterology: ["Digestive Health", "Liver Disease", "IBD Management", "Endoscopic Surgery"],
  Nephrology: ["Kidney Care", "Dialysis Management", "Hypertension", "Chronic Kidney Disease"],
  General: ["Preventive Care", "Chronic Disease Management", "Wellness Medicine", "Geriatric Care"],
};

const educationOptions = [
  "MD, Harvard Medical School", "MD, Johns Hopkins University", "MD, Stanford University",
  "MD, University of Toronto", "MD, Charité Berlin", "MD, UCLA", "MD, Karolinska Institute",
  "MD, University of Tokyo", "MD, University College London", "MD, All India Institute of Medical Sciences",
  "Fellowship, Cleveland Clinic", "Fellowship, Mayo Clinic", "Residency, Massachusetts General Hospital",
];

const cities = [
  "Downtown Medical Center", "Nuvica North Wing", "Nuvica South Campus", "Nuvica Wellness Clinic",
  "Nuvica Neuroscience Center", "Nuvica Renal Center", "Riverside Health Complex", "Lakeside Clinic",
  "Central Nuvica Tower", "Eastview Medical Plaza",
];

const bios = {
  Cardiology: "Dedicated to advancing heart health through personalized, evidence-based cardiac care.",
  Neurology: "Focused on precise diagnosis and compassionate treatment of complex neurological conditions.",
  Endocrinology: "Helps patients manage hormonal and metabolic health for long-term wellbeing.",
  Gastroenterology: "Specializes in digestive health with an emphasis on minimally invasive care.",
  Nephrology: "Committed to preserving kidney function and guiding patients through chronic care.",
  General: "Provides comprehensive primary care focused on prevention and whole-person wellness.",
};

function pick(arr, seedIndex) {
  return arr[seedIndex % arr.length];
}

function pickMultiple(arr, count, offset) {
  const result = [];
  for (let i = 0; i < count; i += 1) {
    result.push(arr[(offset + i) % arr.length]);
  }
  return [...new Set(result)];
}

const doctors = [];
for (let i = 0; i < 50; i += 1) {
  const first = pick(firstNames, i);
  const last = pick(lastNames, i * 3 + 1);
  const department = departments[i % departments.length];
  const specialization = pick(specializationsByDept[department], i);
  const subSpecialty = pick(subSpecialtiesByDept[department], i + 2);
  const experienceYears = 2 + (i % 25);
  const consultationFee = 60 + (i % 12) * 10;
  const rating = Number((4.3 + (i % 7) * 0.1).toFixed(1));

  doctors.push({
    name: `Dr. ${first} ${last}`,
    specialization,
    subSpecialty,
    department,
    experienceYears,
    image: "",
    bio: bios[department],
    education: pickMultiple(educationOptions, 2, i),
    specializations: pickMultiple(subSpecialtiesByDept[department], 2, i + 1),
    publications: i % 3 === 0 ? `Author of ${5 + (i % 20)}+ peer-reviewed articles in ${department.toLowerCase()}.` : "",
    email: `${first.toLowerCase()}.${last.toLowerCase()}${i}@nuvica.med`,
    phone: `+1555${String(1000000 + i * 137).slice(0, 7)}`,
    address: `${100 + i} Health Avenue, Wellness City`,
    location: pick(cities, i),
    consultationFee,
    rating,
    workingDays: i % 5 === 0 ? [1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5],
    workingHours: { start: i % 4 === 0 ? "08:00" : "09:00", end: i % 4 === 0 ? "16:00" : "17:00" },
    slotDurationMinutes: i % 6 === 0 ? 30 : 60,
    reviews: [],
  });
}

const roles = ["patient", "patient", "patient", "patient", "doctor"]; // ~80% patients, 20% doctors
const genders = ["Male", "Female", "Other"];
const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const allergiesOptions = ["", "", "None reported", "Penicillin", "Peanuts", "Pollen", "Shellfish", "Latex"];
const emergencyRelations = ["Spouse", "Parent", "Sibling", "Friend", "Partner"];

const users = [];
for (let i = 0; i < 50; i += 1) {
  const first = pick(firstNames, i + 7);
  const last = pick(lastNames, i * 5 + 2);
  const role = roles[i % roles.length];
  const gender = genders[i % genders.length];
  const emergencyFirst = pick(firstNames, i + 20);
  const emergencyLast = pick(lastNames, i + 9);

  users.push({
    fullName: `${first} ${last}`,
    email: `${first.toLowerCase()}.${last.toLowerCase()}${i}@example.com`,
    password: "Password@123",
    role,
    phone: `+1555${String(2000000 + i * 211).slice(0, 7)}`,
    dateOfBirth: `19${60 + (i % 45)}-${String(1 + (i % 12)).padStart(2, "0")}-${String(1 + (i % 28)).padStart(2, "0")}`,
    gender,
    bloodGroup: pick(bloodGroups, i),
    heightCm: 150 + (i % 45),
    weightKg: 50 + (i % 50),
    allergies: pick(allergiesOptions, i),
    emergencyContact: `${emergencyFirst} ${emergencyLast} (${pick(emergencyRelations, i)}) - +1555${String(3000000 + i * 173).slice(0, 7)}`,
    avatar: "",
  });
}

fs.writeFileSync(path.join(__dirname, "doctors-50.json"), JSON.stringify(doctors, null, 2));
fs.writeFileSync(path.join(__dirname, "users-50.json"), JSON.stringify(users, null, 2));

console.log(`Generated ${doctors.length} doctors and ${users.length} users.`);
