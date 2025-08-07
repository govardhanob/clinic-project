import { useEffect, useState } from 'react';
import API from '../api';
import { Link } from 'react-router-dom';

function DoctorList() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    API.get('doctors/')
      .then(res => setDoctors(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container">
      <h2>Doctors</h2>
      <ul>
        {doctors.map(doc => (
          <li key={doc.id}>
            <strong>{doc.name}</strong> - {doc.speciality} ({doc.department})
            <Link to={`/book/${doc.id}`}><button>Book</button></Link>
          </li>
        ))}
      </ul>
      <Link to="/appointments"><button>View My Appointments</button></Link>
    </div>
  );
}

export default DoctorList;
