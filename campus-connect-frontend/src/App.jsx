import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Domains from './pages/Domains';
import DomainDetail from './pages/DomainDetail';
import Tools from './pages/Tools';
import CommunicationTraining from './pages/CommunicationTraining';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import ResumeBuilder from './pages/ResumeBuilder';
import PlacementDashboard from './pages/PlacementDashboard';
import AlumniProfile from './pages/AlumniProfile';
import AlumniList from './pages/AlumniList';
import Booking from './pages/Booking';
import Assessment from './pages/Assessment';
import ReferralRequest from './pages/ReferralRequest';
import Success from './pages/Success';
import Resources from './pages/Resources';
import Chatbot from './components/Chatbot';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navigate, BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Register from './pages/Register';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="bg-dark text-white min-h-screen">
          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes */}
            <Route path="/domains" element={<ProtectedRoute><Domains /></ProtectedRoute>} />
            <Route path="/domains/:id" element={<ProtectedRoute><DomainDetail /></ProtectedRoute>} />
            <Route path="/tools" element={<ProtectedRoute><Tools /></ProtectedRoute>} />
            <Route path="/tools/communication" element={<ProtectedRoute><CommunicationTraining /></ProtectedRoute>} />
            <Route path="/tools/resume-analyzer" element={<ProtectedRoute><ResumeAnalyzer /></ProtectedRoute>} />
            <Route path="/tools/resume-builder" element={<ProtectedRoute><ResumeBuilder /></ProtectedRoute>} />
            <Route path="/tools/dashboard" element={<ProtectedRoute><PlacementDashboard /></ProtectedRoute>} />
            <Route path="/alumni/:id" element={<ProtectedRoute><AlumniProfile /></ProtectedRoute>} />
            <Route path="/alumni" element={<ProtectedRoute><AlumniList /></ProtectedRoute>} />
            <Route path="/booking" element={<ProtectedRoute><Booking /></ProtectedRoute>} />
            <Route path="/assessment" element={<ProtectedRoute><Assessment /></ProtectedRoute>} />
            <Route path="/referral-request" element={<ProtectedRoute><ReferralRequest /></ProtectedRoute>} />
            <Route path="/success" element={<ProtectedRoute><Success /></ProtectedRoute>} />
            <Route path="/resources" element={<ProtectedRoute><Resources /></ProtectedRoute>} />
          </Routes>

          <ChatbotWrapper />

          {/* Global Cinematic Elements */}
          <div className="fixed inset-0 pointer-events-none opacity-[0.03] noise-bg" />
        </div>
      </Router>
    </AuthProvider>
  );
}

const ChatbotWrapper = () => {
  const { user } = useAuth();
  if (!user) return null;
  return <Chatbot />;
};

export default App;
