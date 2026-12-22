import { Link } from 'react-router-dom';
import BlankPic from "@/assets/images/doctor-png-p.png";

import './DoctorsMain.css'

function DoctorsMain({ doctors }){

  return (
        <div className="platform-grid">
            {doctors.map((doctor) => (
              <div className="doc-box vertical-card" key={doctor._id}>
                  <div className="badge-corner">
                    <Link to={`/doctorsProfile/${doctor._id}`} className="btn-profile">
                      <i className="fa-solid fa-arrow-up-right-from-square"></i>
                    </Link>
                  </div>
                  <div className="doc-img">
                    {doctor.image ? <img src={doctor.image} alt={doctor.name} /> : <img src={BlankPic} alt="pic not found" />}
                  </div>
                  <h3>{doctor.name}</h3>
                  <p className="spec-title">{doctor.specialization}</p>
                  <div className="meta-row">
                      <span>{doctor.experienceYears} Years of experience</span>
                      <span className="rating"><i class="fa-solid fa-star"></i> {doctor.rating?.toFixed(1) ?? "4.8"}</span>
                  </div>
                  
                  <Link to={`/doctorsProfile/${doctor._id}#booking`} className="btn-book">
                    Book Appointment <span className="arrow"><i className="fa-solid fa-arrow-left"></i></span>
                  </Link>
              </div>
            ))}
        </div>
  );
}

export default DoctorsMain;
