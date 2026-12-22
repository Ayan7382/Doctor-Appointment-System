
import Navigation from '@/components/common/Navigation/Navigation';
import AboutMain from './AboutMain/AboutMain';
import AboutMission from './AboutMission/AboutMission';
import AboutServices from './AboutServices/AboutServices';
import Footer from '@/components/common/Footer/Footer'
import './About.css';

function About(){

  return(
    <>
      <Navigation isAbout={true}/>
      <AboutMain/>
      <AboutMission/>
      <AboutServices/>
      <Footer/>
    </>
  );
}

export default About;