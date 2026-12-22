import { Link } from 'react-router-dom';
import SectionTag from '@/components/UserInterface/OthersUI/SectionsTag';
import './HomeDepartment.css'

// Kept in sync with the `department` enum on the backend Doctor model
const DEPARTMENTS = [
  { name: 'Cardiology', icon: 'ri-heart-pulse-line', description: 'Comprehensive heart care including angioplasty, ECG, and bypass surgery.' },
  { name: 'Neurology', icon: 'ri-brain-line', description: 'Diagnosis and treatment of brain, nerve, and spinal conditions.' },
  { name: 'Endocrinology', icon: 'ri-capsule-line', description: 'Diabetes, thyroid, and hormone-related condition management.' },
  { name: 'Gastroenterology', icon: 'ri-stomach-line', description: 'Expert care for digestive system, liver, and pancreas disorders.' },
  { name: 'Nephrology', icon: 'ri-drop-line', description: 'Kidney care, dialysis management, and chronic kidney disease treatment.' },
  { name: 'General', icon: 'ri-stethoscope-line', description: 'General practice and primary care for everyday health needs.' },
];

function HomeDepartment(){

  return(

    <section className="departments-section">
      <div className="dept-header">
          <div className="dept-title-area">
              <SectionTag>
                DEPARTMENT
              </SectionTag>

              <h2>EXPLORE OUR MEDICAL DEPARTMENTS</h2>
          </div>
          <p className="dept-subtitle">Precure Offers A Full Range Of Specialized Medical Services And Departments, Led By Experienced Consultants And Surgeons.</p>
      </div>

      <div className="dept-grid">
          {DEPARTMENTS.map((dept, index) => (
            <Link to={`/doctors?department=${encodeURIComponent(dept.name)}`} className="dept-card" key={dept.name}>
                <div className="dept-card-top">
                    <span className="dept-num">{String(index + 1).padStart(2, '0')}</span>
                    <span className="dept-icon-placeholder"><i className={dept.icon}></i></span>
                </div>
                <h3>{dept.name}</h3>
                <p>{dept.description}</p>
            </Link>
          ))}
      </div>
    </section>
  );
}

export default HomeDepartment;
