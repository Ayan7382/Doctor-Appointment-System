import SectionTag from '../../../components/UserInterface/OthersUI/SectionsTag';

import './DepartmentHero.css'

function DepartmentHero(){
  return(
      <section className="dept-hero">
        <div className="dept-hero-content">
            <SectionTag>
              DEPARTMENT
            </SectionTag>
            <h1>Specialized Clinical Departments</h1>
            <p>We provide a comprehensive range of medical fields powered by high-tech diagnostic systems and dedicated medical experts.</p>
        </div>
    </section>
  );
}

export default DepartmentHero;