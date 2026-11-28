import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Internships from './pages/Internships';
import InternshipDetail from './pages/InternshipDetail';
import Hackathons from './pages/Hackathons';
import HackathonDetail from './pages/HackathonDetail';
import Dashboard from './pages/Dashboard';
import CompanyProfile from './pages/CompanyProfile';
import CompaniesCollegesDirectory from './pages/CompaniesCollegesDirectory';
import About from './pages/About';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
};

const AppRoutes: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Publicly browseable opportunities matching Image 2 */}
          <Route path="/internships" element={<Internships />} />
          <Route path="/internships/:id" element={<InternshipDetail />} />
          <Route path="/hackathons" element={<Hackathons />} />
          <Route path="/hackathons/:id" element={<HackathonDetail />} />
          <Route path="/hackathons/:id/register" element={<HackathonDetail />} />
          
          {/* Directory and Partner profiles matching Image 3 Panel 3 */}
          <Route path="/companies" element={<CompaniesCollegesDirectory />} />
          <Route path="/companies/:id" element={<CompanyProfile />} />
          <Route path="/colleges" element={<CompaniesCollegesDirectory />} />
          <Route path="/colleges/:id" element={<CompanyProfile />} />
          
          {/* About */}
          <Route path="/about" element={<About />} />

          {/* Student Dashboard & Views matching Image 3 Panels 5, 6, 7, 8 */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <DataProvider>
          <AppRoutes />
        </DataProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
