import { useEffect, useState } from 'react';
import API from '../api';

function AppointmentList() {
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    API.get('appointments/')
      .then(res => setAppointments(res.data))
      .catch(err => {
        console.error(err);
        setError('You are not authorized. Please login again.');
      });
  }, []);

  return (
    <div className="container">
      <h2>My Appointments</h2>
      {error && <p className="error">{error}</p>}
      <ul>
        {appointments.map(appt => (
          <li key={appt.id}>
            {appt.patient_name} - {appt.age} - {appt.appointment_date} (Doctor ID: {appt.doctor})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AppointmentList;

