import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword";
import ResetPassword from "./pages/ResetPassword/ResetPassword";
import Departments from "./pages/Department/Department";
import Doctors from "./pages/Doctors/Doctors";
import DoctorsProfile from "./pages/DoctorsProfile/DoctorsProfile";
import MyAppointments from "./pages/MyAppointments/MyAppointments";
import UserProfile from "./pages/UserProfile/UserProfile";
import DoctorPanel from "./pages/DoctorPanel/DoctorPanel";
import AdminPanel from "./pages/AdminPanel/AdminPanel";
import ProtectedRoute from "./Layouts/ProtectedRoute";
import RoleProtectedRoute from "./Layouts/RoleProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password/:token" element={<ResetPassword />} />
      <Route path="/departments" element={<Departments />} />
      <Route path="/doctors" element={<Doctors />} />
      <Route path="/doctorsProfile/:id" element={<DoctorsProfile />} />
      <Route
        path="/appointments"
        element={
          <ProtectedRoute>
            <MyAppointments />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <RoleProtectedRoute roles={["patient"]}>
            <UserProfile />
          </RoleProtectedRoute>
        }
      />
      <Route
        path="/doctor-panel"
        element={
          <RoleProtectedRoute roles={["doctor"]}>
            <DoctorPanel />
          </RoleProtectedRoute>
        }
      />
      <Route
        path="/admin"
        element={
          <RoleProtectedRoute roles={["admin"]}>
            <AdminPanel />
          </RoleProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
