
import TeamTech from "@/assets/images/teamTech.jpg"

import './AboutMission.css'

function AboutMission(){

  return (
        <section className="vision-section">
        <div className="vision-grid">
            <div className="vision-img-side">
                <div className="about-main-img">
                    <img src={TeamTech} alt="Tech Team" />
                </div>
                <div className="badge-bottom-right">
                    <span className="icon-placeholder">
                        <i class="ri-shield-cross-fill"></i>
                    </span>
                    <div><strong>100%</strong><br/><small>Safe & Sterile</small></div>
                </div>
            </div>
            
            <div className="vision-text-side">
                <h2>Our Mission & Core Values</h2>
                <p>We believe healthcare should be accessible, precise, and deeply personal. Our infrastructure is engineered to deliver swift diagnostics and comprehensive treatments under one integrated ecosystem.</p>
                
                <div className="value-list">
                    <div className="value-item">
                        <span className="value-icon">
                            <i class="fa-solid fa-hand-holding-medical"></i>
                        </span>
                        <div>
                            <h4>Patient-Centric Care</h4>
                            <p>Every procedure and consultation centers fully around patient safety and comfort.</p>
                        </div>
                    </div>
                    <div className="value-item">
                        <span className="value-icon">
                            <i class="fa-solid fa-square-plus"></i>
                        </span>
                        <div>
                            <h4>Advanced Diagnostics</h4>
                            <p>Leveraging state-of-the-art laboratory automation for 99.9% accurate reporting.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}

export default AboutMission;