
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/login/Login';
import Profile from '../pages/profile/Profile';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />

      {/* Página de Login */}
      <Route path="/login" element={<Login />} />

      <Route path='/profile' element={<Profile/>}/>

    
    </Routes>
  );
}
