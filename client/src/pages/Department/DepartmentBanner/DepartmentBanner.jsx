import SecondaryButton from '@/components/UserInterface/Buttons/SecondaryButton/SecondaryButton';
import './DepartmentBanner.css'

function DepartmentBanner(){

  return (
    <section className="booking-cta">
        <div className="cta-box blue-bg">
            <div className="cta-content">
                <h2>Need Immediate Help From a Specialist?</h2>
                <p>Schedule an in-person or virtual consultation with our department heads instantly.</p>
            </div>
            <SecondaryButton>
              Book Appointment
            </SecondaryButton>
        </div>
    </section>
  );
}

export default DepartmentBanner;