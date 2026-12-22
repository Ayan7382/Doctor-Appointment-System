import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import './Register.css';
import Logo from '@/components/UserInterface/Logo/Logo';
import { useAuth } from '@/Hooks/useAuth'
import { getErrorMessage } from '@/Service/api'

function Register(){
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "",
  });
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!agreed) {
      setError("Please accept the Terms & Privacy Policy to continue.");
      return;
    }
    if (!form.role) {
      setError("Please select whether you're a patient or a doctor.");
      return;
    }

    setSubmitting(true);
    try {
      await register(form);
      navigate("/", { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return(
  <div className='register-wrapper-main'>

    <div className="register-wrapper">

        <div className="register-login-header">
            <Logo/>
            <h1>Healthcare Platform</h1>
            <p>Create your profile to get started today.</p>
        </div>

        <div className="register-card-wrapper">

            <div className="register-card">
                <form onSubmit={handleSubmit}>

                    {error && <p className="form-error">{error}</p>}

                    <div className="form-group">
                        <label htmlFor="fullName">Full Name</label>
                        <input
                          type="text"
                          id="fullName"
                          placeholder="Enter Full Name"
                          value={form.fullName}
                          onChange={handleChange}
                          required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                          type="email"
                          id="email"
                          placeholder="Email Address"
                          value={form.email}
                          onChange={handleChange}
                          required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                          type="password"
                          id="password"
                          placeholder="Create Password"
                          value={form.password}
                          onChange={handleChange}
                          minLength={6}
                          required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="role">I am a...</label>
                        <div className="select-wrapper select-register">
                            <select id="role" value={form.role} onChange={handleChange} required>
                                <option value="" disabled hidden>Select Role</option>
                                <option value="patient">Patient</option>
                                <option value="doctor">Medical Specialist / Doctor</option>
                            </select>
                            <span className="select-arrow">▾</span>
                        </div>
                    </div>

                    <div className="terms-group">
                        <input
                          type="checkbox"
                          id="terms"
                          checked={agreed}
                          onChange={(e) => setAgreed(e.target.checked)}
                          required
                        />
                        <label htmlFor="terms">I agree to the <a href="#">Terms</a> & <a href="#">Privacy Policy</a></label>
                    </div>

                    <button type="submit" className="btn-login" disabled={submitting}>
                      {submitting ? "Creating Account..." : "Register Now"} <span className="arrow">→</span>
                    </button>
                </form>

                <p className="signup-prompt">Already have an account? <Link to="/login">Login</Link></p>
            </div>
        </div>

    </div>
  </div>

  );
}

export default Register;
