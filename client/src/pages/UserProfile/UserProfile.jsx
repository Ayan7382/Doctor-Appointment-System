import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '@/components/common/Navigation/Navigation';
import Footer from '@/components/common/Footer/Footer';
import { useAuth } from '@/Hooks/useAuth';
import { updateProfile } from '@/Service/authService';
import { getMyAppointments } from '@/Service/appointmentService';
import { uploadImage } from '@/Service/uploadService';
import { getErrorMessage } from '@/Service/api';
import '@/Styles/Dashboard.css';
import './UserProfile.css';

const formatDate = (value) => {
  if (!value) return '—';
  return new Date(value).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
};

const toDateInputValue = (value) => {
  if (!value) return '';
  return new Date(value).toISOString().split('T')[0];
};

function EditProfileModal({ user, onClose, onSaved }) {
  const [form, setForm] = useState({
    fullName: user.fullName || '',
    phone: user.phone || '',
    dateOfBirth: toDateInputValue(user.dateOfBirth),
    gender: user.gender || '',
    bloodGroup: user.bloodGroup || '',
    heightCm: user.heightCm ?? '',
    weightKg: user.weightKg ?? '',
    allergies: user.allergies || '',
    emergencyContact: user.emergencyContact || '',
    avatar: user.avatar || '',
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleAvatarSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingAvatar(true);
    setError('');
    try {
      const url = await uploadImage(file);
      setForm((prev) => ({ ...prev, avatar: url }));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = {
        ...form,
        heightCm: form.heightCm === '' ? null : Number(form.heightCm),
        weightKg: form.weightKg === '' ? null : Number(form.weightKg),
      };
      const updated = await updateProfile(payload);
      onSaved(updated);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <h2>Edit Personal Information</h2>
        <form onSubmit={handleSubmit}>
          {error && <p className="dashboard-error">{error}</p>}

          <div className="avatar-upload-row">
            <div className="avatar-upload-preview">
              {form.avatar ? <img src={form.avatar} alt="Avatar preview" /> : (user.fullName?.charAt(0)?.toUpperCase() || 'U')}
            </div>
            <label className="avatar-upload-btn">
              {uploadingAvatar ? 'Uploading...' : 'Change Photo'}
              <input type="file" accept="image/*" onChange={handleAvatarSelect} disabled={uploadingAvatar} hidden />
            </label>
          </div>

          <div className="modal-form-grid">
            <div>
              <label htmlFor="fullName">Full Name</label>
              <input id="fullName" value={form.fullName} onChange={handleChange} required />
            </div>
            <div>
              <label htmlFor="phone">Phone Number</label>
              <input id="phone" value={form.phone} onChange={handleChange} />
            </div>
            <div>
              <label htmlFor="dateOfBirth">Date of Birth</label>
              <input id="dateOfBirth" type="date" value={form.dateOfBirth} onChange={handleChange} />
            </div>
            <div>
              <label htmlFor="gender">Gender</label>
              <select id="gender" value={form.gender} onChange={handleChange}>
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label htmlFor="bloodGroup">Blood Group</label>
              <select id="bloodGroup" value={form.bloodGroup} onChange={handleChange}>
                <option value="">Select</option>
                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bg) => (
                  <option key={bg} value={bg}>{bg}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="emergencyContact">Emergency Contact</label>
              <input id="emergencyContact" value={form.emergencyContact} onChange={handleChange} placeholder="Name (Relation) - Phone" />
            </div>
            <div>
              <label htmlFor="heightCm">Height (cm)</label>
              <input id="heightCm" type="number" min="0" value={form.heightCm} onChange={handleChange} />
            </div>
            <div>
              <label htmlFor="weightKg">Weight (kg)</label>
              <input id="weightKg" type="number" min="0" value={form.weightKg} onChange={handleChange} />
            </div>
            <div className="full-width">
              <label htmlFor="allergies">Known Allergies</label>
              <textarea id="allergies" value={form.allergies} onChange={handleChange} placeholder="None reported" />
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-modal-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-modal-save" disabled={saving}>
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function UserProfile() {
  const { user, logout, refreshUser } = useAuth();
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showEdit, setShowEdit] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await getMyAppointments();
        setAppointments(data);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const upcoming = useMemo(() => {
    const now = Date.now();
    return appointments
      .filter((a) => a.status !== 'cancelled' && new Date(`${a.date}T00:00:00`).getTime() >= now - 86400000)
      .sort((a, b) => (a.date + a.timeSlot).localeCompare(b.date + b.timeSlot))
      .slice(0, 5);
  }, [appointments]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSaved = (updatedUser) => {
    refreshUser?.(updatedUser);
    setShowEdit(false);
  };

  if (!user) return null;

  return (
    <>
      <Navigation />

      <main className="dashboard-container">

        <aside className="dashboard-sidebar">
          <div className="user-avatar-meta">
            <div className="avatar-box">
              {user.avatar ? <img src={user.avatar} alt={user.fullName} /> : (user.fullName?.charAt(0)?.toUpperCase() || 'U')}
            </div>
            <h2>{user.fullName}</h2>
            <span className="role-badge">Patient Account</span>
          </div>

          <ul className="sidebar-menu">
            <li className="active"><span className="menu-icon"><i className="ri-user-line"></i></span> Profile Overview</li>
            <li onClick={() => navigate('/appointments')}><span className="menu-icon"><i className="ri-calendar-check-line"></i></span> My Appointments</li>
            <li onClick={() => navigate('/doctors')}><span className="menu-icon"><i className="ri-stethoscope-line"></i></span> Find a Doctor</li>
            <li onClick={() => setShowEdit(true)}><span className="menu-icon"><i className="ri-settings-3-line"></i></span> Account Settings</li>
            <li className="logout-item" onClick={handleLogout}><span className="menu-icon"><i className="ri-logout-box-line"></i></span> Log Out</li>
          </ul>
        </aside>

        <div className="dashboard-main-content">

          <section className="metrics-grid">
            <div className="metric-card blue-metric">
              <span className="metric-icon"><i className="ri-drop-line"></i></span>
              <div>
                <small>Blood Group</small>
                <h3>{user.bloodGroup || 'Not set'}</h3>
              </div>
            </div>
            <div className="metric-card">
              <span className="metric-icon green-icon"><i className="ri-body-scan-line"></i></span>
              <div>
                <small>Height & Weight</small>
                <h3>{user.heightCm ? `${user.heightCm} cm` : '—'} / {user.weightKg ? `${user.weightKg} kg` : '—'}</h3>
              </div>
            </div>
            <div className="metric-card">
              <span className="metric-icon"><i className="ri-alert-line"></i></span>
              <div>
                <small>Known Allergies</small>
                <h3>{user.allergies || 'None Reported'}</h3>
              </div>
            </div>
          </section>

          <section className="details-panel">
            <div className="panel-header">
              <h2>Personal Information</h2>
              <button className="btn-edit-profile" onClick={() => setShowEdit(true)}>
                Edit Details <span className="edit-icon"><i className="ri-pencil-line"></i></span>
              </button>
            </div>

            <div className="info-details-grid">
              <div className="detail-item">
                <label>Full Name</label>
                <p>{user.fullName}</p>
              </div>
              <div className="detail-item">
                <label>Email Address</label>
                <p>{user.email}</p>
              </div>
              <div className="detail-item">
                <label>Phone Number</label>
                <p>{user.phone || '—'}</p>
              </div>
              <div className="detail-item">
                <label>Date of Birth</label>
                <p>{formatDate(user.dateOfBirth)}</p>
              </div>
              <div className="detail-item">
                <label>Gender</label>
                <p>{user.gender || '—'}</p>
              </div>
              <div className="detail-item">
                <label>Emergency Contact</label>
                <p>{user.emergencyContact || '—'}</p>
              </div>
            </div>
          </section>

          <section className="details-panel">
            <div className="panel-header">
              <h2>Upcoming Consultations</h2>
            </div>

            {loading && <p className="empty-state">Loading your appointments...</p>}
            {error && <p className="dashboard-error">{error}</p>}
            {!loading && !error && upcoming.length === 0 && (
              <p className="empty-state">No upcoming appointments. <span onClick={() => navigate('/doctors')} style={{ color: '#2563eb', cursor: 'pointer', fontWeight: 600 }}>Book one now</span>.</p>
            )}

            <div className="activity-list">
              {upcoming.map((appt) => (
                <div className="activity-item" key={appt._id}>
                  <div className="activity-left">
                    <span className={`status-indicator ${appt.status === 'confirmed' ? 'active-status' : appt.status === 'completed' ? 'completed-status' : 'pending-status'}`}>
                      <i className="ri-check-line"></i>
                    </span>
                    <div>
                      <h4>{appt.doctor?.name || 'Doctor'}</h4>
                      <p className="activity-sub">{appt.doctor?.specialization} &bull; {appt.reason || 'Consultation'}</p>
                    </div>
                  </div>
                  <div className="activity-right">
                    <span className="date-tag">{appt.date}</span>
                    <span className="time-tag">{appt.timeSlot}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>

      </main>

      <Footer />

      {showEdit && (
        <EditProfileModal user={user} onClose={() => setShowEdit(false)} onSaved={handleSaved} />
      )}
    </>
  );
}

export default UserProfile;
