import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navigation from '@/components/common/Navigation/Navigation';
import DoctorsHeader from './DoctorsHeader/DoctorsHeader';
import DoctorsSearch from './DoctorsSearch/DoctorsSearch'
import DoctorsMain from './DoctorsMain/DoctorsMain';
import Footer from '@/components/common/Footer/Footer'
import { getDoctors } from '@/Service/doctorService';
import { getErrorMessage } from '@/Service/api';

import './Doctors.css'

function Doctors(){
  const [searchParams, setSearchParams] = useSearchParams();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState(searchParams.get("department") || "");

  // Keep the URL in sync so links like /doctors?department=Cardiology stay shareable
  useEffect(() => {
    setSearchParams(department ? { department } : {}, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [department]);

  useEffect(() => {
    const timeout = setTimeout(async () => {
      setLoading(true);
      setError("");
      try {
        const data = await getDoctors({ search, department });
        setDoctors(data);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }, 300); // debounce so we don't fire a request on every keystroke

    return () => clearTimeout(timeout);
  }, [search, department]);

  return(
    <>
      <Navigation isDoct={true}/>
      <div className='doctors-platform'>
        <DoctorsHeader/>
        <DoctorsSearch
          search={search}
          onSearchChange={setSearch}
          department={department}
          onDepartmentChange={setDepartment}
        />
        {loading && <p className="doctors-status">Loading doctors...</p>}
        {error && <p className="doctors-status doctors-error">{error}</p>}
        {!loading && !error && doctors.length === 0 && (
          <p className="doctors-status">No doctors match your search.</p>
        )}
        {!loading && !error && doctors.length > 0 && <DoctorsMain doctors={doctors}/>}
      </div>
      <Footer/>
    </>
  );
}

export default Doctors;
