import { Link } from 'react-router-dom';

import PrimaryButton from '@/components/UserInterface/Buttons/PrimaryButton/PrimaryButton';

import DoctorOne from "@/assets/images/doctorOnee.png"
import HeroHeart from "@/assets/images/HeroHeart.jpg"


import './HeroHome.css'

function HeroHome(){

  return (
        <section className="hero">
        <div className="hero-content">
            <div className="badge"><span className="icon-placeholder"><i className="ri-pulse-line"></i></span> Fast Treatment</div>
            <h1>QUICK & SMART MEDIC</h1>
            <p>Precure is your destination for world-className treatments, competent doctors, and precise diagnostics all under one roof.</p>
            <Link className='hero-content-link-button' to={"/about"}>
                <PrimaryButton>
                  Explore More
                </PrimaryButton>
            </Link>
        </div>
        <div className="hero-images">
            <div className="doctor-main">
                <div className="home-img-placeholder">
                    <img src={DoctorOne} alt="doctor pic" />
                </div>
            </div>
            <div className="image-box-lungs">
                <div className="home-img-lungs-art">
                    <img src={HeroHeart} alt="doctor pic" />
                </div>
            </div>
        </div>
    </section>
  );
}

export default HeroHome;