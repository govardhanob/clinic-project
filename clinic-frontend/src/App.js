import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import DoctorList from './components/DoctorList';
import AppointmentForm from './components/AppointmentForm';
import AppointmentList from './components/AppointmentList';
import Register from './components/Register';

function App() {
  const isLoggedIn = !!localStorage.getItem('token');

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={isLoggedIn ? <Navigate to="/doctors" /> : <Login />} />
        <Route path="/doctors" element={isLoggedIn ? <DoctorList /> : <Navigate to="/" />} />
        <Route path="/book/:id" element={isLoggedIn ? <AppointmentForm /> : <Navigate to="/" />} />
        <Route path="/appointments" element={isLoggedIn ? <AppointmentList /> : <Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
