import { useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from '@/components/UserInterface/Logo/Logo'
import { requestPasswordReset } from '@/Service/authService'
import { getErrorMessage } from '@/Service/api'
import '../Login/Login.css'

function ForgotPassword(){
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setSubmitting(true);
    try {
      const responseMessage = await requestPasswordReset(email);
      setMessage(responseMessage);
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
            <h1>Forgot your <br/> password?</h1>
            <p>Enter your email and we'll send you a reset link.</p>
        </div>

        <div className="login-card-wrapper">

            <div className="login-card">

                {message ? (
                  <>
                    <p className="reset-success">{message}</p>
                    <p className="signup-prompt">Remembered your password? <Link to="/login">Back to Login</Link></p>
                  </>
                ) : (
                  <form onSubmit={handleSubmit}>

                      {error && <p className="form-error">{error}</p>}

                      <div className="form-group">
                          <label htmlFor="email">Email Address</label>
                          <input
                            type="email"
                            id="email"
                            placeholder="Email Address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                          />
                      </div>

                      <button type="submit" className="btn-login" disabled={submitting}>
                        {submitting ? 'Sending...' : 'Send Reset Link'}{' '}
                        <span className="arrow"><i className="ri-corner-down-left-line"></i></span>
                      </button>
                  </form>
                )}

                {!message && <p className="signup-prompt">Remembered it after all? <Link to="/login">Back to Login</Link></p>}
            </div>
        </div>

    </div>
  </div>
  )
}

export default ForgotPassword;
