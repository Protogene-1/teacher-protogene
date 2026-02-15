import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom'

import './App.css'
import Header from './Components/Header'
import Footer from './Components/Footer'
import MenuBar from './Components/MenuBar'
import LoginForm from './Components/LoginForm'
import RegisterForm from './Components/RegisterForm'
import Directory from './Components/Directory'
import Contact from './Components/Contact'
import About from './Components/About'
import Team from './Components/Team'

// Protected Route Component
function ProtectedRoute({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      setIsAuthenticated(true);
    } else {
      navigate('/');
    }
    setLoading(false);
  }, [navigate]);

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        background: '#0f172a',
        marginLeft: '250px'
      }}>
        <h2 style={{ color: '#ffffff' }}>Loading...</h2>
      </div>
    );
  }

  return isAuthenticated ? children : <Navigate to="/" />;
}

// Layout Component with Sidebar
function Layout({ children }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="app-layout">
      <MenuBar />
      <div className="layout-content">
        <Header>
          <div className="user-info">
            <span className="user-avatar">👤</span>
            <span className="user-name">{user.username || user.email}</span>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </Header>
        <main className="main-content">
          {children}
        </main>
        <Footer />
      </div>
      <style>{`
        .app-layout {
          display: flex;
          min-height: 100vh;
        }
        .layout-content {
          flex: 1;
          margin-left: 250px;
          display: flex;
          flex-direction: column;
          min-height: 100vh;
          transition: margin-left 0.3s ease;
        }
        .user-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .user-avatar {
          font-size: 1.5rem;
        }
        .user-name {
          color: #ffffff;
          font-weight: 500;
        }
        .logout-btn {
          padding: 8px 16px;
          background: rgba(255, 255, 255, 0.1);
          color: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 6px;
          font-size: 0.85rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .logout-btn:hover {
          background: rgba(255, 255, 255, 0.2);
        }
        .main-content {
          flex: 1;
        }
        @media (max-width: 768px) {
          .layout-content {
            margin-left: 70px;
          }
          .user-name {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}

// Home Page (with Directory)
function HomePage() {
  return (
    <Layout>
      <Directory />
    </Layout>
  );
}

// About Page
function AboutPage() {
  return (
    <Layout>
      <About />
    </Layout>
  );
}

// Team Page
function TeamPage() {
  return (
    <Layout>
      <Team />
    </Layout>
  );
}

// Contact Page
function ContactPage() {
  return (
    <Layout>
      <Contact />
    </Layout>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path="/register" element={<RegisterForm />} />
        <Route 
          path="/home" 
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/about" 
          element={
            <ProtectedRoute>
              <AboutPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/team" 
          element={
            <ProtectedRoute>
              <TeamPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/contact" 
          element={
            <ProtectedRoute>
              <ContactPage />
            </ProtectedRoute>
          } 
        />
        <Route path="*" element={<Navigate to="/home" />} />
      </Routes>
    </Router>
  )
}

export default App
