import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './Context/Authcontext';
import ProtectedRoute from './Context/RouteProtection';
import AdminUI from './UI/Ecrans/AdminUI';
import AuthUI from './UI/Ecrans/AuthUI';
import { MairieUI } from './UI/pages/mairie/MairieUI';
import CitoyentUI from './UI/Ecrans/CitoyentUI';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<CitoyentUI />} />
          <Route path="/citoyen" element={<CitoyentUI />} />
          <Route path="/ndey-ndox" element={<CitoyentUI />} />
          <Route path="/Authentification" element={<AuthUI />} />
          <Route path="/mairie" element={<MairieUI />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminUI />
              </ProtectedRoute>
            }
          />

          <Route
            path="*"
            element={<Navigate to="/citoyen" replace />}
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}