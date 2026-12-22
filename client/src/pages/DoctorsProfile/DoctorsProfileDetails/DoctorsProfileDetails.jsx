import './DoctorsProfileDetails.css'

function DoctorsProfileDetails({ doctor }){

  const startYear = doctor.experienceYears
    ? new Date().getFullYear() - doctor.experienceYears
    : null;

  return (
        <section className="profile-details-timeline">
            <div className="timeline-row">
                <div className="timeline-label">
                    <span className="dot"></span> EXPERIENCE
                </div>
                <div className="timeline-content">
                    {doctor.experienceYears} Years Exp.
                    {startYear ? ` (${startYear} - Present)` : ''}
                    {doctor.subSpecialty ? ` - ${doctor.subSpecialty}` : ''}
                </div>
            </div>

            {doctor.education?.length > 0 && (
              <div className="timeline-row">
                  <div className="timeline-label">
                      <span className="dot"></span> EDUCATION
                  </div>
                  <div className="timeline-content">
                      {doctor.education.join('; ')}
                  </div>
              </div>
            )}

            {doctor.specializations?.length > 0 && (
              <div className="timeline-row">
                  <div className="timeline-label">
                      <span className="dot"></span> SPECIALIZATIONS
                  </div>
                  <div className="timeline-content">
                      {doctor.specializations.join(', ')}
                  </div>
              </div>
            )}

            {doctor.publications && (
              <div className="timeline-row">
                  <div className="timeline-label">
                      <span className="dot"></span> PUBLICATIONS
                  </div>
                  <div className="timeline-content">
                      {doctor.publications}
                  </div>
              </div>
            )}

            {doctor.bio && (
              <div className="timeline-row">
                  <div className="timeline-label">
                      <span className="dot"></span> ABOUT
                  </div>
                  <div className="timeline-content">
                      {doctor.bio}
                  </div>
              </div>
            )}
        </section>
  );
}

export default DoctorsProfileDetails;
