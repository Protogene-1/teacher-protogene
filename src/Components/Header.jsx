import { useState, useEffect } from 'react';

const Header = ({ children }) => {
  const [stats, setStats] = useState({
    matches: 150,
    teams: 30,
    goals: 523
  });

  useEffect(() => {
    // Fetch stats from backend
    fetch('http://localhost:5000/api/dashboard/stats')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.log('Using default stats'));
  }, []);

  return (
    <header className="header">
      {/* Top Navigation Bar with blue background */}
      <div className="header-top">
        <div className="header-left">
          <h1 className="logo">⚽ FOOTBALL HUB</h1>
        </div>
        <div className="header-center">
          <h1 className="main-title">FOOTBALL HUB</h1>
        </div>
        <div className="header-right">
          {children}
        </div>
      </div>

      {/* Info Section - Football Stats with blue background */}
      <div className="header-stats">
        <div className="stat-card">
          <div className="stat-value">
            <span className="stat-label">MATCHES:</span> <span>{stats.matches}</span>
          </div>
          <div className="stat-subtitle">THIS SEASON</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">
            <span className="stat-label">TEAMS:</span> <span>{stats.teams}</span>
          </div>
          <div className="stat-subtitle">REGISTERED</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">
            <span className="stat-label">GOALS:</span> <span>{stats.goals}</span>
          </div>
          <div className="stat-subtitle">SCORED</div>
        </div>
      </div>

      <style>{`
        .header {
          display: flex;
          flex-direction: column;
          width: 100%;
          backgroundColor: #1e3a8a;
          border-bottom: 2px solid #60a5fa;
        }
        .header-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 15px 30px;
          backgroundColor: #0f172a;
          color: #ffffff;
          width: 100%;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
        .header-left {
          flex: 0 0 auto;
        }
        .logo {
          display: none;
        }
        .header-center {
          flex: 1;
          display: flex;
          justify-content: center;
        }
        .main-title {
          margin: 0;
          color: #ffffff;
          font-size: 1.5rem;
          font-weight: 700;
          letter-spacing: 3px;
        }
        .header-right {
          flex: 0 0 auto;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .header-stats {
          padding: 50px;
          display: flex;
          justify-content: center;
          gap: 40px;
          flex-wrap: wrap;
          backgroundColor: #1e3a8a;
        }
        .stat-card {
          padding: 40px 60px;
          backgroundColor: #0f172a;
          border: 3px solid #60a5fa;
          borderRadius: 15px;
          color: #ffffff;
          display: flex;
          flex-direction: column;
          gap: 12px;
          font-weight: 800;
          minWidth: 220px;
          fontSize: 1.8rem;
          box-shadow: 0 8px 24px rgba(0,0,0,0.3);
        }
        .stat-value {
          display: flex;
          gap: 8px;
        }
        .stat-label {
          color: #60a5fa;
        }
        .stat-subtitle {
          font-size: 1.2rem;
          opacity: 0.8;
        }
        @media (max-width: 768px) {
          .header-stats {
            padding: 30px 20px;
            gap: 20px;
          }
          .stat-card {
            padding: 25px 35px;
            minWidth: 180px;
            font-size: 1.4rem;
          }
          .stat-subtitle {
            font-size: 1rem;
          }
          .main-title {
            font-size: 1.2rem;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
