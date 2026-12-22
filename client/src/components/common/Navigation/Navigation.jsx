import { Link, useNavigate } from "react-router-dom";

import Logo from "../../UserInterface/Logo/Logo";
import PrimaryButton from "../../UserInterface/Buttons/PrimaryButton/PrimaryButton";
import SecondaryButton from "@/components/UserInterface/Buttons/SecondaryButton/SecondaryButton";
import { useAuth } from "@/Hooks/useAuth";
import "./Navigation.css";

// Where the "Profile" button should send each role
const dashboardPathFor = (role) => {
  if (role === "doctor") return "/doctor-panel";
  if (role === "admin") return "/admin";
  return "/profile";
};

function Navigation(props) {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  const handleAuthAreaClick = () => {
    if (isAuthenticated) {
      navigate(dashboardPathFor(user?.role));
    } else {
      navigate("/login");
    }
  };
  
  return (
    <header className="navbar">
      <Logo />

      <nav className="nav-links">
        <Link className={props.isHome?"current-navigation-link":"nav-links-anchor"} to="/">Home</Link>
        <Link className={props.isAbout?"current-navigation-link":"nav-links-anchor"} to="/about">About</Link>
        <Link className={props.isDept?"current-navigation-link":"nav-links-anchor"} to="/departments">Departments</Link>
        <Link className={props.isDoct?"current-navigation-link":"nav-links-anchor"} to="/doctors">Doctors</Link>
        {isAuthenticated && user?.role === "patient" && (
          <Link className={props.isAppiont?"current-navigation-link":"nav-links-anchor"} to="/appointments">My Appointments</Link>
        )}
      </nav>

      <div className="navbar_last_wrapper">
        {isAuthenticated && user?.fullName && (
          <span className="navbar_greeting">Hi, {user.fullName.split(" ")[0]}</span>
        )}

        <SecondaryButton onClick={handleAuthAreaClick}>
          {isAuthenticated ? (
            <>
              <i className="ri-user-3-line"></i>
              <span>Profile</span>
            </>
          ) : (
            <>
              <i className="fa-solid fa-arrow-right-to-bracket"></i>
              <span>Log In</span>
            </>
          )}
        </SecondaryButton>

        <PrimaryButton onClick={() => navigate("/contact")}>
          Contact Us <i className="ri-arrow-right-up-line"></i>
        </PrimaryButton>
      </div>
    </header>
  );
}

export default Navigation;
