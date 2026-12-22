import TeamTech from "@/assets/images/teamandTech.jpg"

import './DepartmentCare.css'

function DepartmentCare(){

  return (
      <section className="care-features">
        <div className="features-wrapper">
            <div className="features-text">
                <h2>Why Choose Our Specialized Care Units?</h2>
                <p>Every single clinical department operates within an integrated network, sharing instant electronic lab reporting to make swift diagnostic choices easy.</p>
                <div className="check-list">
                    <div className="check-item">
                        <span className="check-icon">
                            <i class="ri-time-zone-line"></i>
                        </span> Real-time cross-department consultations
                    </div>
                    <div className="check-item">
                        <span className="check-icon">
                            <i class="ri-24-hours-line"></i>
                        </span> 24/7 on-call senior specialized surgeons
                    </div>
                    <div className="check-item">
                        <span className="check-icon">
                            <i class="ri-vip-line"></i>
                        </span> Premium modern recovery lounges
                    </div>
                </div>
            </div>
            <div className="features-image-container">
                <div className="department-features-img">
                    <img src={TeamTech} alt="our team" />
                </div>
            </div>
        </div>
    </section>
  );
}

export default DepartmentCare;