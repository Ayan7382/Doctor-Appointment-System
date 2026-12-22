import { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import Logo from '@/components/UserInterface/Logo/Logo'
import LoginBG from "@/assets/images/LoginBG.jpg"

import { useAuth } from '@/Hooks/useAuth'
import { getErrorMessage } from '@/Service/api'
import './Login.css'

function Login(){
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(form);
      const redirectTo = location.state?.from?.pathname || "/";
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
  <div className='login-page'>
    <div className="login-wrapper">

        <div className="login-header">
            <div className="login-logo">
              <Logo/>
            </div>
            <h1>Healthcare Platform</h1>
            <p>Sign in to access your dashboard.</p>
        </div>

        <div className="login-card-wrapper">

            <div className="login-card">
                <form onSubmit={handleSubmit}>

                    {error && <p className="form-error">{error}</p>}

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
                        <div className="label-row">
                            <label htmlFor="password">Password</label>
                            <Link to="/forgot-password" className="forgot-password-link">Forgot password?</Link>
                        </div>
                        <input
                          type="password"
                          id="password"
                          placeholder="Password"
                          value={form.password}
                          onChange={handleChange}
                          required
                        />
                    </div>

                    <button type="submit" className="btn-login" disabled={submitting}>
                      {submitting ? "Signing In..." : "Login Now"}{" "}
                      <span className="arrow"><i className="ri-corner-down-left-line"></i></span>
                    </button>
                </form>

                    <p className="signup-prompt">Don't have an account? <Link to="/register">Sign Up</Link></p>
            </div>
        </div>

    </div>
  </div>
  )
}

export default Login;
