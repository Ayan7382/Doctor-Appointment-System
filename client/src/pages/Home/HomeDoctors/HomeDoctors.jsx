import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SectionTag from "@/components/UserInterface/OthersUI/SectionsTag";
import BlankPic from "@/assets/images/doctor-png-p.png";

import { getDoctors } from "@/Service/doctorService";
import { getErrorMessage } from "@/Service/api";
import "./HomeDoctors.css";

function HomeDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getDoctors();
        // Feature the 3 highest-rated doctors on the homepage
        const top = [...data]
          .sort((a, b) => (b.rating || 0) - (a.rating || 0))
          .slice(0, 5);
        setDoctors(top);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <section className="doctors-section">
      <div className="section-header">
        <div>
          <SectionTag>DOCTORS</SectionTag>
          <h2>MEET OUR SPECIALIZED MEDICAL TEAM</h2>
        </div>
        <p>
          From General Practitioners to Top Specialists, our doctors are
          dedicated to your health.
        </p>
      </div>

      {loading && <p className="doctors-home-status">Loading our doctors...</p>}
      {error && (
        <p className="doctors-home-status doctors-home-error">{error}</p>
      )}
      {!loading && !error && doctors.length === 0 && (
        <p className="doctors-home-status">No doctors listed yet.</p>
      )}

      {!loading && !error && doctors.length > 0 && (
        <div className="doctors-grid">
          {doctors.map((doctor, index) => (
            <div className={`doctor-card`} key={doctor._id}>
              <div className="doc-avatar">
                {doctor.image ? (
                  <img src={doctor.image} alt={doctor.name} />
                ) : (
                  <img src={BlankPic} alt="no pic found" />
                )}
              </div>
              <h3>{doctor.name}</h3>
              <p>{doctor.specialization}</p>
              <Link
                to={`/doctorsProfile/${doctor._id}`}
                className="btn-view-doctor"
              >
                View Profile
              </Link>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default HomeDoctors;
