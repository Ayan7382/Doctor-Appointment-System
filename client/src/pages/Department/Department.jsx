import Navigation from '../../components/common/Navigation/Navigation';
import DepartmentHero from './DepartmentHero/DepartmentHero';
import DepartmentMain from './DepartmentMain/DepartmentMain';
import DepartmentCare from './DepartmentCare/DepartmentCare';
import Footer from '@/components/common/Footer/Footer'

import './Department.css'
import DepartmentBanner from './DepartmentBanner/DepartmentBanner';

function Departments(){
  return (
    <>
      <Navigation isDept={true}/>
      <DepartmentHero/>
      <DepartmentMain/>
      <DepartmentCare/>
      <DepartmentBanner/>
      <Footer/>
    </>
  );
}

export default Departments;