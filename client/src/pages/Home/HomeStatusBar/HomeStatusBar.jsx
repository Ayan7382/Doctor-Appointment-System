import './HomeStatusBar.css'

function HomeStatusBar(){
  return(
      <section className="stats-bar">
        <div className="stat-item">
            <h2>$250M</h2>
            <p>In Healthcare Funding</p>
        </div>
        <div className="stat-item">
            <h2>20M+</h2>
            <p>Patients Served Globally</p>
        </div>
        <div className="stat-item">
            <h2>95%</h2>
            <p>Patient Satisfaction Rate</p>
        </div>
        <div className="stat-item">
            <h2>200+</h2>
            <p>Medical Professionals</p>
        </div>
      </section>
  );
}

export default HomeStatusBar;