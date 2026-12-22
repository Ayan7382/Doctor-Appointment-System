import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import Logo from '@/components/UserInterface/Logo/Logo'
import { resetPassword } from '@/Service/authService'
import { getErrorMessage } from '@/Service/api'
import '../Login/Login.css'

function ResetPassword(){
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords don't match.");
      return;
    }

    setSubmitting(true);
    try {
      await resetPassword(token, password);
      setDone(true);
      setTimeout(() => navigate('/login', { replace: true }), 2000);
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
            <h1>Set a new <br/> password</h1>
            <p>Choose a new password for your account.</p>
        </div>

        <div className="login-card-wrapper">

            <div className="login-card">

                {done ? (
                  <p className="reset-success">Password updated! Redirecting you to the login page...</p>
                ) : (
                  <form onSubmit={handleSubmit}>

                      {error && <p className="form-error">{error}</p>}

                      <div className="form-group">
                          <label htmlFor="password">New Password</label>
                          <input
                            type="password"
                            id="password"
                            placeholder="New Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            minLength={6}
                            required
                          />
                      </div>

                      <div className="form-group">
                          <label htmlFor="confirmPassword">Confirm Password</label>
                          <input
                            type="password"
                            id="confirmPassword"
                            placeholder="Confirm Password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            minLength={6}
                            required
                          />
                      </div>

                      <button type="submit" className="btn-login" disabled={submitting}>
                        {submitting ? 'Updating...' : 'Update Password'}{' '}
                        <span className="arrow"><i className="ri-corner-down-left-line"></i></span>
                      </button>
                  </form>
                )}

                {!done && <p className="signup-prompt">Remembered it after all? <Link to="/login">Back to Login</Link></p>}
            </div>
        </div>

    </div>
  </div>
  )
}

export default ResetPassword;
