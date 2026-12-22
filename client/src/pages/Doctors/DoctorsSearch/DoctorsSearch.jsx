import './DoctorsSearch.css'

const DEPARTMENTS = ["Cardiology", "Neurology", "Endocrinology", "Gastroenterology", "Nephrology", "General"];

function DoctorsSearch({ search, onSearchChange, department, onDepartmentChange }){

  return (
      <div className="search-dashboard">
          <div className="search-input-wrapper">
              <span className="search-icon"><i className="ri-search-line"></i></span>
              <input
                type="text"
                placeholder="Search Doctors by Name or Specialization"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
              />
          </div>
          <div className="select-wrapper">
              <select value={department} onChange={(e) => onDepartmentChange(e.target.value)}>
                  <option value="">All Specializations</option>
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
              </select>
              <span className="select-arrow">▾</span>
          </div>
      </div>
  );
}

export default DoctorsSearch;
