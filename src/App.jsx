import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import StudentDashboard from './pages/StudentDashboard';

const Layout = ({ children }) => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen bg-[#f9f9f9] font-body text-on-surface">
      <Navbar />
      <div className="flex">
        {!isHome && <Sidebar />}
        <div className={`flex-1 ${!isHome ? 'lg:pl-64' : ''}`}>
          {children}
        </div>
      </div>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/students" element={<StudentDashboard />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
