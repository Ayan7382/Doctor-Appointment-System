import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/Hooks/useAuth';
import { getAvailableSlots } from '@/Service/doctorService';
import { createAppointment } from '@/Service/appointmentService';
import { getErrorMessage } from '@/Service/api';
import './DoctorProfileAppiontment.css'

const toISODate = (date) => date.toISOString().split('T')[0];

// Builds the next `count` days starting today, grouped by month, for the picker
function buildUpcomingDays(count = 14) {
  const days = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = 0; i < count; i += 1) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d);
  }
  return days;
}

function DoctorProfileAppiontment({ doctor }){
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const days = useMemo(() => buildUpcomingDays(14), []);
  const [selectedDate, setSelectedDate] = useState(toISODate(days[0]));
  const [selectedTime, setSelectedTime] = useState(null);
  const [slots, setSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(true);
  const [error, setError] = useState('');
  const [booking, setBooking] = useState(false);
  const [confirmed, setConfirmed] = useState(null);
  const [reason, setReason] = useState('');

  useEffect(() => {
    const loadSlots = async () => {
      setLoadingSlots(true);
      setError('');
      setSelectedTime(null);
      try {
        const data = await getAvailableSlots(doctor._id, selectedDate);
        setSlots(data);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoadingSlots(false);
      }
    };
    loadSlots();
  }, [doctor._id, selectedDate]);

  const handleConfirm = async () => {
    if (!selectedTime) return;

    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: window.location.pathname } } });
      return;
    }

    setBooking(true);
    setError('');
    try {
      const appointment = await createAppointment({
        doctorId: doctor._id,
        date: selectedDate,
        timeSlot: selectedTime,
        reason: reason.trim(),
      });
      setConfirmed(appointment);
      // refresh the slot list so the just-booked time shows as unavailable
      const data = await getAvailableSlots(doctor._id, selectedDate);
      setSlots(data);
      setSelectedTime(null);
      setReason('');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBooking(false);
    }
  };

  return (

        <section className="time-slot-widget" id="booking">
            <div className="widget-header">
                <h3>SELECT A TIME SLOT</h3>
            </div>

            <div className="date-scroller">
              {days.map((day) => {
                const iso = toISODate(day);
                const isSelected = iso === selectedDate;
                return (
                  <button
                    key={iso}
                    className={`date-chip ${isSelected ? 'active' : ''}`}
                    onClick={() => setSelectedDate(iso)}
                  >
                    <span className="date-chip-day">{day.toLocaleDateString(undefined, { weekday: 'short' })}</span>
                    <span className="date-chip-num">{day.getDate()}</span>
                    <span className="date-chip-month">{day.toLocaleDateString(undefined, { month: 'short' })}</span>
                  </button>
                );
              })}
            </div>

            {error && <p className="slot-error">{error}</p>}

            {loadingSlots && <p>Loading available times...</p>}

            {!loadingSlots && slots.length === 0 && !error && (
              <p>The doctor doesn't take appointments on this day. Try another date.</p>
            )}

            {!loadingSlots && slots.length > 0 && (
              <div className="slots-grid">
                {slots.map(({ time, available }) => (
                  <button
                    key={time}
                    className={`slot ${!available ? 'disabled' : ''} ${selectedTime === time ? 'available selected' : ''}`}
                    disabled={!available}
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </button>
                ))}
              </div>
            )}

            {selectedTime && (
              <div className="reason-field">
                <label htmlFor="visit-reason">Reason for visit (optional)</label>
                <textarea
                  id="visit-reason"
                  placeholder="e.g. Routine checkup, follow-up, chest pain..."
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
              </div>
            )}

            <div className="widget-footer">
                {confirmed && (
                  <p className="slot-confirmed">
                    Booked for {confirmed.date} at {confirmed.timeSlot}. See it under "My Appointments".
                  </p>
                )}
                <button
                  className="btn btn-confirm"
                  disabled={!selectedTime || booking}
                  onClick={handleConfirm}
                >
                  {booking ? 'Booking...' : isAuthenticated ? 'Confirm Selection' : 'Log In to Book'}
                </button>
            </div>
        </section>
  );
}

export default DoctorProfileAppiontment;
