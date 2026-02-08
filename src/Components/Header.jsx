import MenuBar from './MenuBar';

const Header = () => {
  return (
    <header style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      width: '100%',
      backgroundColor: '#f1f5f9',
      borderBottom: '2px solid #e2e8f0',
    }}>
      {/* Top Navigation Bar with shared background */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        padding: '15px 30px',
        backgroundColor: '#1e293b', // Dark shared background
        color: '#ffffff',
        width: '100%',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <div style={{ flex: '0 0 auto' }}>
          <MenuBar />
        </div>
        <h1 style={{ 
          margin: 0, 
          color: '#ffffff', 
          fontSize: '1.5rem', 
          fontWeight: '700',
          textAlign: 'center',
          flex: 1,
          letterSpacing: '1px'
        }}>ADMIN PANEL</h1>
        <div style={{ flex: '0 0 auto', width: '44px' }}></div>
      </div>

      {/* Info Section */}
      <div style={{ 
        padding: '50px',
        display: 'flex', 
        justifyContent: 'center', 
        gap: '40px',
        flexWrap: 'wrap'
      }}>
        <div style={{ 
          padding: '40px 60px', 
          backgroundColor: '#dcfce7', 
          border: '3px solid #bbf7d0', 
          borderRadius: '15px',
          color: '#166534',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          fontWeight: '800',
          minWidth: '220px',
          fontSize: '1.8rem',
          boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)'
        }}>
          <div><span>USERS:</span> <span>150</span></div>
          <div style={{ fontSize: '1.2rem', opacity: 0.85 }}>TOTAL ACTIVE</div>
        </div>
        
        <div style={{ 
          padding: '40px 60px', 
          backgroundColor: '#dbeafe', 
          border: '3px solid #bfdbfe', 
          borderRadius: '15px',
          color: '#1e40af',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          fontWeight: '800',
          minWidth: '220px',
          fontSize: '1.8rem',
          boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)'
        }}>
          <div><span>TEAM:</span> <span>12</span></div>
          <div style={{ fontSize: '1.2rem', opacity: 0.85 }}>MEMBERS</div>
        </div>
        
        <div style={{ 
          padding: '40px 60px', 
          backgroundColor: '#fef3c7', 
          border: '3px solid #fde68a', 
          borderRadius: '15px',
          color: '#92400e',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          fontWeight: '800',
          minWidth: '220px',
          fontSize: '1.8rem',
          boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)'
        }}>
          <div><span>PHOTOS:</span> <span>25</span></div>
          <div style={{ fontSize: '1.2rem', opacity: 0.85 }}>UPLOADS</div>
        </div>
      </div>
    </header>
  );
};

export default Header;
