import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Navigation from '@/components/common/Navigation/Navigation';
import DoctorsProfileIdentity from './DoctorsProfileIdentity/DoctorsProfileIdentity';
import DoctorsProfileDetails from './DoctorsProfileDetails/DoctorsProfileDetails';
import DoctorProfileAppiontment from './DoctorProfileAppiontment/DoctorProfileAppiontment';
import DoctorsProfileFeedback from './DoctorsProfileFeedback/DoctorsProfileFeedback';
import Footer from '@/components/common/Footer/Footer'
import { getDoctorById } from '@/Service/doctorService';
import { getErrorMessage } from '@/Service/api';

import './DoctorsProfile.css'

function DoctorsProfile(){
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await getDoctorById(id);
        setDoctor(data);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  return(
    <>
      <Navigation/>
      <div className='doctor-profile-container'>
        {loading && <p className="profile-status">Loading doctor profile...</p>}
        {error && <p className="profile-status profile-error">{error}</p>}
        {!loading && !error && doctor && (
          <>
            <DoctorsProfileIdentity doctor={doctor}/>
            <DoctorsProfileDetails doctor={doctor}/>
            <DoctorProfileAppiontment doctor={doctor}/>
            <DoctorsProfileFeedback doctor={doctor} onReviewAdded={setDoctor}/>
          </>
        )}
      </div>
      <Footer/>
    </>
  );
}

export default DoctorsProfile;
