import Navigation from "../../components/common/Navigation/Navigation";
import HeroHome from "./HeroHome/HeroHome";
import HomeAbout from "./HomeAbout/HomeAbout";
import HomeStatusBar from "./HomeStatusBar/HomeStatusBar";
import HomeDoctors from "./HomeDoctors/HomeDoctors";
import HomeDepartment from "./HomeDepartment/HomeDepartment";
import Footer from "../../components/common/Footer/Footer";

import "./Home.css"

function Home(){

  return (
    <div className="Home_page">
      {/* <Navbar/> */}

      <Navigation isHome={true}/>
      <HeroHome/>
      <HomeAbout/>
      <HomeStatusBar/>
      <HomeDoctors/>
      <HomeDepartment/>
      <Footer/>

    </div>
  );
}

export default Home;