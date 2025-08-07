import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import API from '../api';

function AppointmentForm() {
  const { id } = useParams(); // doctor ID
  const [form, setForm] = useState({ patient_name: '', age: '', appointment_date: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await API.post('appointments/create/', {
        ...form,
        doctor: id,
      });
      navigate('/appointments');
    } catch (err) {
      setError('Error creating appointment. Ensure date is in the future.');
    }
  };

  return (
    <div className="container">
      <h2>Book Appointment</h2>
      <form onSubmit={handleSubmit}>
        <input name="patient_name" placeholder="Patient Name" onChange={handleChange} required />
        <input name="age" type="number" placeholder="Age" onChange={handleChange} required />
        <input name="appointment_date" type="date" onChange={handleChange} required />
        <button type="submit">Submit</button>
      </form>
      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default AppointmentForm;
