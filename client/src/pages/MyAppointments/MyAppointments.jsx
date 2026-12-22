import { useEffect, useState } from "react";
import Navigation from "@/components/common/Navigation/Navigation";
import SectionTag from '@/components/UserInterface/OthersUI/SectionsTag';
import Footer from "@/components/common/Footer/Footer";
import { getMyAppointments, cancelAppointment } from "@/Service/appointmentService";
import { getErrorMessage } from "@/Service/api";
import "./MyAppointments.css";

function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionId, setActionId] = useState(null);

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getMyAppointments();
      setAppointments(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCancel = async (id) => {
    setActionId(id);
    try {
      await cancelAppointment(id);
      setAppointments((prev) =>
        prev.map((appt) => (appt._id === id ? { ...appt, status: "cancelled" } : appt))
      );
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setActionId(null);
    }
  };

  return (
    <>
      <Navigation isAppiont={true}/>
      <div className="my-appointments-page">
        <h1>My Appointments</h1>

        {loading && <p>Loading your appointments...</p>}
        {error && <p className="appt-error">{error}</p>}

        {!loading && !error && appointments.length === 0 && (
          <p>You don't have any appointments booked yet.</p>
        )}

        <div className="appointments-list">
          {appointments.map((appt) => (
            <div className="appointment-card" key={appt._id}>
              <div className="appointment-info">
                <h3>{appt.doctor?.name || "Doctor"}</h3>
                <p className="appt-spec">{appt.doctor?.specialization}</p>
                <p>
                  {appt.date} at {appt.timeSlot}
                </p>

                <SectionTag isDanger={(appt.status == "cancelled")} className={`appt-status status-${appt.status}`}>
                  {appt.status}
                </SectionTag>
                {/* <span className={`appt-status status-${appt.status}`}>{appt.status}</span> */}
                
              {appt.status !== "cancelled" && (
                <button
                  className="btn-cancel"
                  disabled={actionId === appt._id}
                  onClick={() => handleCancel(appt._id)}
                >
                  {actionId === appt._id ? "Cancelling..." : "Cancel"}
                </button>
              )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}

export default MyAppointments;
