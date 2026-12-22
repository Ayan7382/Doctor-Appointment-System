import BlankPic from "@/assets/images/blankPic.png";

import './DoctorsProfileIdentity.css'

function DoctorsProfileIdentity({ doctor }){

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
        <div>
          <span className="profile-breadcrumb">{doctor.name.toUpperCase()}, {doctor.specialization.toUpperCase()}</span>
          <h1 className="profile-main-title">PROFILE</h1>

          <section className="doc-identity-card">
              <div className="identity-info">
                  <span className="sub-dept">{doctor.department?.toUpperCase()} &bull; {doctor.subSpecialty || doctor.specialization}</span>
                  <h2>{doctor.name}</h2>
                  <div className="rating-stars">
                      <span>{"★".repeat(Math.round(doctor.rating || 0))}{"☆".repeat(5 - Math.round(doctor.rating || 0))}</span> <small>({doctor.numReviews ?? doctor.reviews?.length ?? 0} reviews)</small>
                  </div>
              </div>

              <div className="identity-image-space">
                  <div className="profile-portrait">
                    {doctor.image ? <img src={doctor.image} alt={doctor.name} /> : <img src={BlankPic} alt="pic not found" />}
                  </div>
              </div>

              <div className="identity-actions">
                  <button className="btn btn-primary-green" onClick={scrollToBooking}>BOOK APPOINTMENT</button>
                  <a className="btn btn-outline-white" href="#reviews">View More Reviews</a>
              </div>
          </section>
        </div>
  );
}

export default DoctorsProfileIdentity;
