import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '@/components/common/Navigation/Navigation';
import Footer from '@/components/common/Footer/Footer';
import { useAuth } from '@/Hooks/useAuth';
import { getMyDoctorProfile, updateDoctorProfile } from '@/Service/doctorService';
import { getDoctorAppointments, updateAppointmentStatus, cancelAppointment } from '@/Service/appointmentService';
import { uploadImage } from '@/Service/uploadService';
import { getErrorMessage } from '@/Service/api';
import '@/Styles/Dashboard.css';

const DEPARTMENTS = ["Cardiology", "Neurology", "Endocrinology", "Gastroenterology", "Nephrology", "General"];

function EditDoctorProfileModal({ doctor, onClose, onSaved }) {
  const [form, setForm] = useState({
    name: doctor.name || '',
    specialization: doctor.specialization || '',
    subSpecialty: doctor.subSpecialty || '',
    department: doctor.department || 'General',
    experienceYears: doctor.experienceYears ?? '',
    consultationFee: doctor.consultationFee ?? '',
    bio: doctor.bio || '',
    phone: doctor.phone || '',
    address: doctor.address || '',
    workingHoursStart: doctor.workingHours?.start || '09:00',
    workingHoursEnd: doctor.workingHours?.end || '17:00',
    image: doctor.image || '',
    education: (doctor.education || []).join('\n'),
    specializations: (doctor.specializations || []).join(', '),
    publications: doctor.publications || '',
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleImageSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    setError('');
    try {
      const url = await uploadImage(file);
      setForm((prev) => ({ ...prev, image: url }));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = {
        name: form.name,
        specialization: form.specialization,
        subSpecialty: form.subSpecialty,
        department: form.department,
        experienceYears: Number(form.experienceYears) || 0,
        consultationFee: Number(form.consultationFee) || 0,
        bio: form.bio,
        phone: form.phone,
        address: form.address,
        workingHours: { start: form.workingHoursStart, end: form.workingHoursEnd },
        image: form.image,
        education: form.education.split('\n').map((s) => s.trim()).filter(Boolean),
        specializations: form.specializations.split(',').map((s) => s.trim()).filter(Boolean),
        publications: form.publications,
      };
      const updated = await updateDoctorProfile(doctor._id, payload);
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
        <h2>Edit Doctor Profile</h2>
        <form onSubmit={handleSubmit}>
          {error && <p className="dashboard-error">{error}</p>}

          <div className="avatar-upload-row">
            <div className="avatar-upload-preview">
              {form.image ? <img src={form.image} alt="Doctor preview" /> : (form.name?.charAt(0)?.toUpperCase() || 'D')}
            </div>
            <label className="avatar-upload-btn">
              {uploadingImage ? 'Uploading...' : 'Change Photo'}
              <input type="file" accept="image/*" onChange={handleImageSelect} disabled={uploadingImage} hidden />
            </label>
          </div>

          <div className="modal-form-grid">
            <div>
              <label htmlFor="name">Display Name</label>
              <input id="name" value={form.name} onChange={handleChange} required />
            </div>
            <div>
              <label htmlFor="specialization">Specialization</label>
              <input id="specialization" value={form.specialization} onChange={handleChange} required />
            </div>
            <div>
              <label htmlFor="subSpecialty">Sub-specialty</label>
              <input id="subSpecialty" value={form.subSpecialty} onChange={handleChange} />
            </div>
            <div>
              <label htmlFor="department">Department</label>
              <select id="department" value={form.department} onChange={handleChange}>
                {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="experienceYears">Years of Experience</label>
              <input id="experienceYears" type="number" min="0" value={form.experienceYears} onChange={handleChange} />
            </div>
            <div>
              <label htmlFor="consultationFee">Consultation Fee ($)</label>
              <input id="consultationFee" type="number" min="0" value={form.consultationFee} onChange={handleChange} />
            </div>
            <div>
              <label htmlFor="phone">Phone</label>
              <input id="phone" value={form.phone} onChange={handleChange} />
            </div>
            <div>
              <label htmlFor="address">Address</label>
              <input id="address" value={form.address} onChange={handleChange} />
            </div>
            <div>
              <label htmlFor="workingHoursStart">Working Hours Start</label>
              <input id="workingHoursStart" type="time" value={form.workingHoursStart} onChange={handleChange} />
            </div>
            <div>
              <label htmlFor="workingHoursEnd">Working Hours End</label>
              <input id="workingHoursEnd" type="time" value={form.workingHoursEnd} onChange={handleChange} />
            </div>
            <div className="full-width">
              <label htmlFor="specializations">Specializations (comma-separated)</label>
              <input id="specializations" value={form.specializations} onChange={handleChange} placeholder="e.g. Interventional Cardiology, Heart Valve Repair" />
            </div>
            <div className="full-width">
              <label htmlFor="education">Education (one per line)</label>
              <textarea id="education" value={form.education} onChange={handleChange} placeholder={"MD Cardiology, Harvard Medical School\nFellowship, Cleveland Clinic"} />
            </div>
            <div className="full-width">
              <label htmlFor="publications">Publications</label>
              <input id="publications" value={form.publications} onChange={handleChange} placeholder="e.g. Over 25 peer-reviewed articles on..." />
            </div>
            <div className="full-width">
              <label htmlFor="bio">Bio</label>
              <textarea id="bio" value={form.bio} onChange={handleChange} />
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

function DoctorPanel() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showEdit, setShowEdit] = useState(false);
  const [actionId, setActionId] = useState(null);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const doctorData = await getMyDoctorProfile();
      setDoctor(doctorData);
      const appts = await getDoctorAppointments(doctorData._id);
      setAppointments(appts);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const today = new Date().toISOString().split('T')[0];

  const todaysAppointments = useMemo(
    () => appointments.filter((a) => a.date === today && a.status !== 'cancelled'),
    [appointments, today]
  );

  const upcomingAppointments = useMemo(
    () => appointments.filter((a) => a.status !== 'cancelled' && a.status !== 'completed'),
    [appointments]
  );

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleStatusChange = async (id, status) => {
    setActionId(id);
    try {
      await updateAppointmentStatus(id, status);
      setAppointments((prev) => prev.map((a) => (a._id === id ? { ...a, status } : a)));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setActionId(null);
    }
  };

  const handleCancel = async (id) => {
    setActionId(id);
    try {
      await cancelAppointment(id);
      setAppointments((prev) => prev.map((a) => (a._id === id ? { ...a, status: 'cancelled' } : a)));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setActionId(null);
    }
  };

  if (loading) {
    return (
      <>
        <Navigation />
        <main className="dashboard-container"><p className="empty-state">Loading your dashboard...</p></main>
        <Footer />
      </>
    );
  }

  if (error && !doctor) {
    return (
      <>
        <Navigation />
        <main className="dashboard-container"><p className="dashboard-error">{error}</p></main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navigation />

      <main className="dashboard-container">

        <aside className="dashboard-sidebar">
          <div className="user-avatar-meta">
            <div className="avatar-box">
              {doctor?.image ? <img src={doctor.image} alt={doctor.name} /> : (doctor?.name?.charAt(0)?.toUpperCase() || 'D')}
            </div>
            <h2>{doctor?.name || user?.fullName}</h2>
            <span className="role-badge doctor-badge">{doctor?.specialization || 'Doctor Account'}</span>
          </div>

          <ul className="sidebar-menu">
            <li className="active"><span className="menu-icon"><i className="ri-dashboard-line"></i></span> Dashboard Overview</li>
            <li onClick={() => setShowEdit(true)}><span className="menu-icon"><i className="ri-user-settings-line"></i></span> Edit My Profile</li>
            <li onClick={() => navigate(`/doctorsProfile/${doctor?._id}`)}><span className="menu-icon"><i className="ri-eye-line"></i></span> View Public Profile</li>
            <li className="logout-item" onClick={handleLogout}><span className="menu-icon"><i className="ri-logout-box-line"></i></span> Log Out</li>
          </ul>
        </aside>

        <div className="dashboard-main-content">

          {error && <p className="dashboard-error">{error}</p>}

          <section className="metrics-grid">
            <div className="metric-card blue-metric">
              <span className="metric-icon"><i className="ri-calendar-todo-line"></i></span>
              <div>
                <small>Today's Appointments</small>
                <h3>{todaysAppointments.length}</h3>
              </div>
            </div>
            <div className="metric-card">
              <span className="metric-icon green-icon"><i className="ri-calendar-check-line"></i></span>
              <div>
                <small>Upcoming Appointments</small>
                <h3>{upcomingAppointments.length}</h3>
              </div>
            </div>
            <div className="metric-card">
              <span className="metric-icon"><i className="ri-star-line"></i></span>
              <div>
                <small>Patient Rating</small>
                <h3>{doctor?.rating?.toFixed(1) || '—'} ({doctor?.numReviews ?? doctor?.reviews?.length ?? 0} reviews)</h3>
              </div>
            </div>
          </section>

          <section className="details-panel">
            <div className="panel-header">
              <h2>My Profile</h2>
              <button className="btn-edit-profile" onClick={() => setShowEdit(true)}>
                Edit Details <span className="edit-icon"><i className="ri-pencil-line"></i></span>
              </button>
            </div>

            <div className="info-details-grid">
              <div className="detail-item">
                <label>Specialization</label>
                <p>{doctor?.specialization}{doctor?.subSpecialty ? ` — ${doctor.subSpecialty}` : ''}</p>
              </div>
              <div className="detail-item">
                <label>Department</label>
                <p>{doctor?.department}</p>
              </div>
              <div className="detail-item">
                <label>Experience</label>
                <p>{doctor?.experienceYears} years</p>
              </div>
              <div className="detail-item">
                <label>Consultation Fee</label>
                <p>${doctor?.consultationFee}</p>
              </div>
              <div className="detail-item">
                <label>Working Hours</label>
                <p>{doctor?.workingHours?.start} – {doctor?.workingHours?.end}</p>
              </div>
              <div className="detail-item">
                <label>Phone</label>
                <p>{doctor?.phone || '—'}</p>
              </div>
            </div>
          </section>

          <section className="details-panel">
            <div className="panel-header">
              <h2>Appointments</h2>
            </div>

            {appointments.length === 0 && <p className="empty-state">No appointments booked yet.</p>}

            <div className="activity-list">
              {appointments.map((appt) => (
                <div className="activity-item" key={appt._id}>
                  <div className="activity-left">
                    <span className={`status-indicator ${
                      appt.status === 'confirmed' ? 'active-status'
                      : appt.status === 'completed' ? 'completed-status'
                      : appt.status === 'cancelled' ? 'cancelled-status'
                      : 'pending-status'
                    }`}>
                      <i className="ri-user-3-line"></i>
                    </span>
                    <div>
                      <h4>{appt.patient?.fullName || 'Patient'}</h4>
                      <p className="activity-sub">{appt.patient?.email} &bull; {appt.status}</p>
                    </div>
                  </div>
                  <div className="activity-right">
                    <span className="date-tag">{appt.date}</span>
                    <span className="time-tag">{appt.timeSlot}</span>
                    {appt.status !== 'cancelled' && appt.status !== 'completed' && (
                      <div className="action-cell">
                        {appt.status !== 'confirmed' && (
                          <button className="btn-small btn-confirm-small" disabled={actionId === appt._id} onClick={() => handleStatusChange(appt._id, 'confirmed')}>Confirm</button>
                        )}
                        <button className="btn-small btn-complete-small" disabled={actionId === appt._id} onClick={() => handleStatusChange(appt._id, 'completed')}>Complete</button>
                        <button className="btn-small btn-cancel-small" disabled={actionId === appt._id} onClick={() => handleCancel(appt._id)}>Cancel</button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>

      </main>

      <Footer />

      {showEdit && doctor && (
        <EditDoctorProfileModal doctor={doctor} onClose={() => setShowEdit(false)} onSaved={(d) => { setDoctor(d); setShowEdit(false); }} />
      )}
    </>
  );
}

export default DoctorPanel;
