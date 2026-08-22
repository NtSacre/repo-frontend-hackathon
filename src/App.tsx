import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './Context/Authcontext';
import ProtectedRoute from './Context/RouteProtection';
import AdminUI from './UI/Ecrans/AdminUI';
import AuthUI from './UI/Ecrans/AuthUI';



export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/Authentification" element={<AuthUI />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminUI />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/Authentification" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}