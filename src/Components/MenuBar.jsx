import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const MenuBar = () => {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { path: '/home', label: 'Home', icon: '🏠' },
    { path: '/about', label: 'About', icon: 'ℹ️' },
    { path: '/team', label: 'Team', icon: '👥' },
    { path: '/contact', label: 'Contact', icon: '📧' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <button 
          className="collapse-btn"
          onClick={() => setCollapsed(!collapsed)}
          title={collapsed ? 'Expand' : 'Collapse'}
        >
          {collapsed ? '→' : '←'}
        </button>
        {!collapsed && <span className="logo">⚽ Football Hub</span>}
      </div>

      <nav className="sidebar-nav">
        <ul className="nav-list">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link 
                to={item.path} 
                className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
                title={collapsed ? item.label : undefined}
              >
                <span className="nav-icon">{item.icon}</span>
                {!collapsed && <span className="nav-label">{item.label}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <button 
          className="logout-btn"
          onClick={() => {
            localStorage.removeItem('user');
            window.location.href = '/';
          }}
          title={collapsed ? 'Logout' : undefined}
        >
          <span className="nav-icon">🚪</span>
          {!collapsed && <span className="nav-label">Logout</span>}
        </button>
      </div>

      <style>{`
        .sidebar {
          position: fixed;
          left: 0;
          top: 0;
          bottom: 0;
          width: 250px;
          background: linear-gradient(180deg, #1e3a8a 0%, #0f172a 100%);
          border-right: 1px solid #334155;
          display: flex;
          flex-direction: column;
          transition: width 0.3s ease;
          z-index: 1000;
        }
        .sidebar.collapsed {
          width: 70px;
        }
        .sidebar-header {
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 12px;
          border-bottom: 1px solid #334155;
          min-height: 70px;
        }
        .collapse-btn {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 6px;
          padding: 8px;
          color: #ffffff;
          cursor: pointer;
          transition: all 0.2s ease;
          font-size: 14px;
        }
        .collapse-btn:hover {
          background: rgba(255, 255, 255, 0.2);
        }
        .logo {
          font-size: 1.1rem;
          font-weight: 700;
          color: #ffffff;
          white-space: nowrap;
        }
        .sidebar-nav {
          flex: 1;
          padding: 20px 12px;
          overflow-y: auto;
        }
        .nav-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .nav-link,
        .logout-btn {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 16px;
          color: #94a3b8;
          text-decoration: none;
          font-weight: 500;
          font-size: 0.95rem;
          border-radius: 10px;
          transition: all 0.2s ease;
          background: transparent;
          border: none;
          cursor: pointer;
          width: 100%;
          text-align: left;
        }
        .nav-link:hover,
        .logout-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #ffffff;
        }
        .nav-link.active {
          background: rgba(59, 130, 246, 0.2);
          color: #60a5fa;
          border: 1px solid rgba(59, 130, 246, 0.3);
        }
        .nav-link.active:hover {
          background: rgba(59, 130, 246, 0.3);
          color: #93c5fd;
        }
        .nav-icon {
          font-size: 1.3rem;
          flex-shrink: 0;
        }
        .nav-label {
          white-space: nowrap;
        }
        .sidebar-footer {
          padding: 20px 12px;
          border-top: 1px solid #334155;
        }
        .sidebar.collapsed .sidebar-header {
          justify-content: center;
          padding: 20px 10px;
        }
        .sidebar.collapsed .nav-link,
        .sidebar.collapsed .logout-btn {
          justify-content: center;
          padding: 14px;
        }
        .sidebar.collapsed .sidebar-footer {
          padding: 20px 10px;
        }
        .sidebar.collapsed .logout-btn {
          justify-content: center;
        }
        @media (max-width: 768px) {
          .sidebar {
            width: 70px;
          }
          .sidebar .logo,
          .sidebar .nav-label {
            display: none;
          }
          .sidebar .nav-link,
          .sidebar .logout-btn {
            justify-content: center;
            padding: 14px;
          }
        }
      `}</style>
    </aside>
  );
};

export default MenuBar;
