import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '@/components/common/Navigation/Navigation';
import Footer from '@/components/common/Footer/Footer';
import { useAuth } from '@/Hooks/useAuth';
import { usePagination } from '@/Hooks/usePagination';
import PaginationControls from '@/Layouts/PaginationControls';
import { getDoctors, createDoctorProfile, deleteDoctorProfile } from '@/Service/doctorService';
import { getUsers, updateUserRole, deleteUser } from '@/Service/userService';
import { getAllAppointments, updateAppointmentStatus } from '@/Service/appointmentService';
import { getContactMessages, updateContactMessageStatus } from '@/Service/contactService';
import { uploadImage } from '@/Service/uploadService';
import { getErrorMessage } from '@/Service/api';
import '@/Styles/Dashboard.css';

const DEPARTMENTS = ["Cardiology", "Neurology", "Endocrinology", "Gastroenterology", "Nephrology", "General"];
const TABS = [
  { key: 'overview', label: 'Overview', icon: 'ri-dashboard-line' },
  { key: 'doctors', label: 'Doctors', icon: 'ri-stethoscope-line' },
  { key: 'users', label: 'Patients & Users', icon: 'ri-group-line' },
  { key: 'appointments', label: 'All Appointments', icon: 'ri-calendar-2-line' },
  { key: 'messages', label: 'Contact Messages', icon: 'ri-mail-line' },
];

function AddDoctorModal({ onClose, onSaved }) {
  const [form, setForm] = useState({
    name: '', specialization: '', department: 'General', experienceYears: '', consultationFee: '', email: '', image: '',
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
        ...form,
        experienceYears: Number(form.experienceYears) || 1,
        consultationFee: Number(form.consultationFee) || 50,
      };
      const created = await createDoctorProfile(payload);
      onSaved(created);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <h2>Add a Doctor Listing</h2>
        <form onSubmit={handleSubmit}>
          {error && <p className="dashboard-error">{error}</p>}

          <div className="avatar-upload-row">
            <div className="avatar-upload-preview">
              {form.image ? <img src={form.image} alt="Doctor preview" /> : (form.name?.charAt(0)?.toUpperCase() || 'D')}
            </div>
            <label className="avatar-upload-btn">
              {uploadingImage ? 'Uploading...' : 'Upload Photo'}
              <input type="file" accept="image/*" onChange={handleImageSelect} disabled={uploadingImage} hidden />
            </label>
          </div>

          <div className="modal-form-grid">
            <div>
              <label htmlFor="name">Name</label>
              <input id="name" value={form.name} onChange={handleChange} required />
            </div>
            <div>
              <label htmlFor="specialization">Specialization</label>
              <input id="specialization" value={form.specialization} onChange={handleChange} required />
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
              <label htmlFor="email">Contact Email</label>
              <input id="email" type="email" value={form.email} onChange={handleChange} />
            </div>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-modal-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-modal-save" disabled={saving}>{saving ? 'Adding...' : 'Add Doctor'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function AdminPanel() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [tab, setTab] = useState('overview');
  const [doctors, setDoctors] = useState([]);
  const [users, setUsers] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionId, setActionId] = useState(null);
  const [showAddDoctor, setShowAddDoctor] = useState(false);

  const loadAll = async () => {
    setLoading(true);
    setError('');
    try {
      const [doctorList, userList, appointmentList, messageList] = await Promise.all([
        getDoctors(),
        getUsers(),
        getAllAppointments(),
        getContactMessages(),
      ]);
      setDoctors(doctorList);
      setUsers(userList);
      setAppointments(appointmentList);
      setMessages(messageList);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleDeleteDoctor = async (id) => {
    if (!window.confirm('Remove this doctor listing? This cannot be undone.')) return;
    setActionId(id);
    try {
      await deleteDoctorProfile(id);
      setDoctors((prev) => prev.filter((d) => d._id !== id));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setActionId(null);
    }
  };

  const handleRoleChange = async (userId, role) => {
    setActionId(userId);
    try {
      const updated = await updateUserRole(userId, role);
      setUsers((prev) => prev.map((u) => (u.id === userId ? updated : u)));
      if (role === 'doctor') {
        // a fresh doctor listing may have been created server-side; refresh the doctors tab
        const doctorList = await getDoctors();
        setDoctors(doctorList);
      }
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setActionId(null);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Delete this account? This cannot be undone.')) return;
    setActionId(userId);
    try {
      await deleteUser(userId);
      setUsers((prev) => prev.filter((u) => u.id !== userId));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setActionId(null);
    }
  };

  const handleAppointmentStatus = async (id, status) => {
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

  const handleMessageStatus = async (id, status) => {
    setActionId(id);
    try {
      await updateContactMessageStatus(id, status);
      setMessages((prev) => prev.map((m) => (m._id === id ? { ...m, status } : m)));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setActionId(null);
    }
  };

  const stats = useMemo(() => ({
    doctors: doctors.length,
    patients: users.filter((u) => u.role === 'patient').length,
    appointments: appointments.length,
  }), [doctors, users, appointments]);

  const doctorsPage = usePagination(doctors, 8);
  const usersPage = usePagination(users, 8);
  const appointmentsPage = usePagination(appointments, 8);
  const messagesPage = usePagination(messages, 8);

  return (
    <>
      <Navigation />

      <main className="dashboard-container">

        <aside className="dashboard-sidebar">
          <div className="user-avatar-meta">
            <div className="avatar-box">{user?.fullName?.charAt(0)?.toUpperCase() || 'A'}</div>
            <h2>{user?.fullName}</h2>
            <span className="role-badge admin-badge">Administrator</span>
          </div>

          <ul className="sidebar-menu">
            {TABS.map((t) => (
              <li key={t.key} className={tab === t.key ? 'active' : ''} onClick={() => setTab(t.key)}>
                <span className="menu-icon"><i className={t.icon}></i></span> {t.label}
                {t.key === 'messages' && messages.some((m) => m.status === 'new') && (
                  <span className="tab-badge">{messages.filter((m) => m.status === 'new').length}</span>
                )}
              </li>
            ))}
            <li className="logout-item" onClick={handleLogout}><span className="menu-icon"><i className="ri-logout-box-line"></i></span> Log Out</li>
          </ul>
        </aside>

        <div className="dashboard-main-content">

          {error && <p className="dashboard-error">{error}</p>}
          {loading && <p className="empty-state">Loading admin data...</p>}

          {!loading && tab === 'overview' && (
            <>
              <section className="metrics-grid">
                <div className="metric-card blue-metric">
                  <span className="metric-icon"><i className="ri-stethoscope-line"></i></span>
                  <div><small>Total Doctors</small><h3>{stats.doctors}</h3></div>
                </div>
                <div className="metric-card">
                  <span className="metric-icon green-icon"><i className="ri-group-line"></i></span>
                  <div><small>Total Patients</small><h3>{stats.patients}</h3></div>
                </div>
                <div className="metric-card">
                  <span className="metric-icon"><i className="ri-calendar-2-line"></i></span>
                  <div><small>Total Appointments</small><h3>{stats.appointments}</h3></div>
                </div>
              </section>

              <section className="details-panel">
                <div className="panel-header"><h2>Recent Appointments</h2></div>
                <div className="activity-list">
                  {appointments.slice(0, 6).map((appt) => (
                    <div className="activity-item" key={appt._id}>
                      <div className="activity-left">
                        <span className={`status-indicator ${
                          appt.status === 'confirmed' ? 'active-status'
                          : appt.status === 'completed' ? 'completed-status'
                          : appt.status === 'cancelled' ? 'cancelled-status'
                          : 'pending-status'
                        }`}><i className="ri-calendar-line"></i></span>
                        <div>
                          <h4>{appt.patient?.fullName} &rarr; {appt.doctor?.name}</h4>
                          <p className="activity-sub">{appt.doctor?.specialization} &bull; {appt.status}</p>
                        </div>
                      </div>
                      <div className="activity-right">
                        <span className="date-tag">{appt.date}</span>
                        <span className="time-tag">{appt.timeSlot}</span>
                      </div>
                    </div>
                  ))}
                  {appointments.length === 0 && <p className="empty-state">No appointments yet.</p>}
                </div>
              </section>
            </>
          )}

          {!loading && tab === 'doctors' && (
            <section className="details-panel">
              <div className="panel-header">
                <h2>Doctors</h2>
                <button className="btn-edit-profile" onClick={() => setShowAddDoctor(true)}>
                  Add Doctor <span className="edit-icon"><i className="ri-add-line"></i></span>
                </button>
              </div>
              <div className="data-table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Name</th><th>Specialization</th><th>Department</th><th>Fee</th><th>Rating</th><th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {doctorsPage.paginatedItems.map((d) => (
                      <tr key={d._id}>
                        <td>{d.name}</td>
                        <td>{d.specialization}</td>
                        <td>{d.department}</td>
                        <td>${d.consultationFee}</td>
                        <td>{d.rating?.toFixed(1)}</td>
                        <td>
                          <div className="action-cell">
                            <button className="btn-small" onClick={() => navigate(`/doctorsProfile/${d._id}`)}>View</button>
                            <button className="btn-small btn-delete-small" disabled={actionId === d._id} onClick={() => handleDeleteDoctor(d._id)}>Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {doctors.length === 0 && <p className="empty-state">No doctors yet.</p>}
                <PaginationControls page={doctorsPage.page} totalPages={doctorsPage.totalPages} onChange={doctorsPage.setPage} />
              </div>
            </section>
          )}

          {!loading && tab === 'users' && (
            <section className="details-panel">
              <div className="panel-header"><h2>Patients & Users</h2></div>
              <div className="data-table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th>Actions</th></tr>
                  </thead>
                  <tbody>
                    {usersPage.paginatedItems.map((u) => (
                      <tr key={u.id}>
                        <td>{u.fullName}</td>
                        <td>{u.email}</td>
                        <td>
                          <select
                            className="pill-select"
                            value={u.role}
                            disabled={actionId === u.id || u.id === user?.id}
                            onChange={(e) => handleRoleChange(u.id, e.target.value)}
                          >
                            <option value="patient">Patient</option>
                            <option value="doctor">Doctor</option>
                            <option value="admin">Admin</option>
                          </select>
                        </td>
                        <td>{u.createdAt ? new Date(u.createdAt).toLocaleDateString() : '—'}</td>
                        <td>
                          <button
                            className="btn-small btn-delete-small"
                            disabled={actionId === u.id || u.id === user?.id}
                            onClick={() => handleDeleteUser(u.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {users.length === 0 && <p className="empty-state">No users yet.</p>}
                <PaginationControls page={usersPage.page} totalPages={usersPage.totalPages} onChange={usersPage.setPage} />
              </div>
            </section>
          )}

          {!loading && tab === 'appointments' && (
            <section className="details-panel">
              <div className="panel-header"><h2>All Appointments</h2></div>
              <div className="data-table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr><th>Patient</th><th>Doctor</th><th>Date</th><th>Time</th><th>Status</th><th>Actions</th></tr>
                  </thead>
                  <tbody>
                    {appointmentsPage.paginatedItems.map((a) => (
                      <tr key={a._id}>
                        <td>{a.patient?.fullName}</td>
                        <td>{a.doctor?.name}</td>
                        <td>{a.date}</td>
                        <td>{a.timeSlot}</td>
                        <td>{a.status}</td>
                        <td>
                          <div className="action-cell">
                            {a.status !== 'cancelled' && (
                              <button className="btn-small btn-cancel-small" disabled={actionId === a._id} onClick={() => handleAppointmentStatus(a._id, 'cancelled')}>Cancel</button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {appointments.length === 0 && <p className="empty-state">No appointments yet.</p>}
                <PaginationControls page={appointmentsPage.page} totalPages={appointmentsPage.totalPages} onChange={appointmentsPage.setPage} />
              </div>
            </section>
          )}

          {!loading && tab === 'messages' && (
            <section className="details-panel">
              <div className="panel-header"><h2>Contact Messages</h2></div>
              <div className="activity-list">
                {messagesPage.paginatedItems.map((m) => (
                  <div className="activity-item message-item" key={m._id}>
                    <div className="activity-left">
                      <span className={`status-indicator ${
                        m.status === 'resolved' ? 'completed-status'
                        : m.status === 'read' ? 'active-status'
                        : 'pending-status'
                      }`}><i className="ri-mail-line"></i></span>
                      <div>
                        <h4>{m.subject}</h4>
                        <p className="activity-sub">{m.name} &lt;{m.email}&gt;{m.phone ? ` • ${m.phone}` : ''}</p>
                        <p className="message-body">{m.message}</p>
                      </div>
                    </div>
                    <div className="activity-right">
                      <span className="date-tag">{new Date(m.createdAt).toLocaleDateString()}</span>
                      <select
                        className="pill-select"
                        value={m.status}
                        disabled={actionId === m._id}
                        onChange={(e) => handleMessageStatus(m._id, e.target.value)}
                      >
                        <option value="new">New</option>
                        <option value="read">Read</option>
                        <option value="resolved">Resolved</option>
                      </select>
                    </div>
                  </div>
                ))}
                {messages.length === 0 && <p className="empty-state">No messages yet.</p>}
                <PaginationControls page={messagesPage.page} totalPages={messagesPage.totalPages} onChange={messagesPage.setPage} />
              </div>
            </section>
          )}

        </div>

      </main>

      <Footer />

      {showAddDoctor && (
        <AddDoctorModal
          onClose={() => setShowAddDoctor(false)}
          onSaved={(d) => { setDoctors((prev) => [d, ...prev]); setShowAddDoctor(false); }}
        />
      )}
    </>
  );
}

export default AdminPanel;
