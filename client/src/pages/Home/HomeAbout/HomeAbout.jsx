import { Link } from 'react-router-dom';

import PrimaryButton from "@/components/UserInterface/Buttons/PrimaryButton/PrimaryButton"
import Logo from '@/components/UserInterface/Logo/Logo'
import HospitalPic from "@/assets/images/hospitalBG.jpg"

import "./HomeAbout.css"

function HomeAbout(){

  return (
        <section className="about">
        <div className="about-image">
            <div className="main-hospital-img">
                <img src={HospitalPic} alt="hospital pictures" />
                <div className="floating-info">
                    <Logo />
                    <h4>FROM<br />28/10/2026</h4>
                    <p>Committed to your health and well-being.</p>
                </div>
            </div>
        </div>
        <div className="about-content">
            <span className="section-tag">ABOUT US</span>
            <h2>YOUR PRECURE MEDICAL HOSPITAL</h2>
            <p>We combine clinical expertise, innovative technology, and a patient-first approach to ensure accurate diagnostics and effective treatment.</p>
            <div className="about-cta">
                <Link className='about-cta-link' to={"/about"}>
                    <PrimaryButton>
                      LearnMore <i className="ri-arrow-right-up-line"></i>
                    </PrimaryButton>
                </Link>
              <div className="phone-contact">
                  <small>For Any Questions</small>
                  <strong>+8801670876080</strong>
              </div>
          </div>
        </div>
    </section>
  );
}

export default HomeAbout;