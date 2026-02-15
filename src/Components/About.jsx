function About() {
  const stats = [
    { number: '30+', label: 'Premier League Clubs' },
    { number: '100K+', label: 'Monthly Visitors' },
    { number: '50+', label: 'Countries Covered' },
    { number: '24/7', label: 'Content Updates' }
  ];

  const values = [
    {
      icon: '⚽',
      title: 'Passion',
      description: 'We share the same passion for football that drives the beautiful game forward every day.'
    },
    {
      icon: '🎯',
      title: 'Accuracy',
      description: 'We strive to provide the most accurate and up-to-date information about every club.'
    },
    {
      icon: '🤝',
      title: 'Community',
      description: 'Building a global community of football enthusiasts united by their love for the game.'
    },
    {
      icon: '📊',
      title: 'Innovation',
      description: 'Using cutting-edge technology to deliver the best experience for our users.'
    }
  ];

  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="hero-content">
          <span className="hero-badge">About Football Hub</span>
          <h1>Your Ultimate Destination for Premier League Clubs</h1>
          <p>Discover comprehensive information about the world's most prestigious football league and its legendary clubs.</p>
        </div>
      </div>

      <section className="mission-section">
        <div className="section-container">
          <div className="mission-content">
            <h2>Our Mission</h2>
            <p>At Football Hub, we believe that football is more than just a sport—it's a global phenomenon that connects millions of people worldwide. Our mission is to provide football enthusiasts with the most comprehensive, accurate, and engaging directory of Premier League clubs.</p>
            <p>Whether you're a die-hard fan, a casual observer, or someone discovering the magic of football for the first time, our platform serves as your ultimate resource for everything related to England's top-flight football league.</p>
            <div className="mission-stats">
              {stats.map((stat, index) => (
                <div key={index} className="stat-item">
                  <span className="stat-number">{stat.number}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="section-container">
          <h2 className="section-title">What We Stand For</h2>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <span className="value-icon">{value.icon}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="story-section">
        <div className="section-container">
          <div className="story-grid">
            <div className="story-content">
              <h2>Our Story</h2>
              <p>Football Hub was born from a simple idea: create a centralized platform where football fans could access all the information they need about Premier League clubs in one place.</p>
              <p>What started as a small passion project has grown into one of the most trusted resources for football enthusiasts around the world. Our team of dedicated writers, analysts, and football experts work tirelessly to bring you the latest news, statistics, and insights about every club in the league.</p>
              <p>We understand that football is more than just statistics—it's about the stories, the legends, and the moments that define the sport. That's why we go beyond the numbers to bring you the rich history and culture of each club.</p>
            </div>
            <div className="story-image">
              <div className="image-placeholder">
                <span>⚽</span>
                <p>Since 2020</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="section-container">
          <div className="cta-content">
            <h2>Ready to Explore?</h2>
            <p>Join thousands of football fans who use Football Hub as their primary resource for Premier League club information.</p>
            <a href="/" className="cta-button">Browse Directory</a>
          </div>
        </div>
      </section>

      <style>{`
        .about-page {
          min-height: 100vh;
          background: #0f172a;
        }
        .about-hero {
          background: linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%);
          padding: 100px 40px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        .about-hero::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="1" fill="rgba(255,255,255,0.05)"/></svg>');
          background-size: 50px 50px;
          animation: float 20s linear infinite;
        }
        @keyframes float {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50px); }
        }
        .hero-content {
          position: relative;
          z-index: 1;
          max-width: 800px;
          margin: 0 auto;
        }
        .hero-badge {
          display: inline-block;
          background: rgba(59, 130, 246, 0.2);
          border: 1px solid #3b82f6;
          padding: 8px 20px;
          border-radius: 50px;
          color: #93c5fd;
          font-size: 0.9rem;
          margin-bottom: 24px;
        }
        .about-hero h1 {
          color: #ffffff;
          font-size: 3rem;
          margin: 0 0 20px 0;
          line-height: 1.2;
        }
        .about-hero p {
          color: #93c5fd;
          font-size: 1.2rem;
          margin: 0;
          max-width: 600px;
          margin: 0 auto;
        }
        .section-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
        }
        .mission-section {
          padding: 100px 0;
        }
        .mission-content {
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
        }
        .mission-content h2 {
          color: #ffffff;
          font-size: 2.5rem;
          margin: 0 0 24px 0;
        }
        .mission-content p {
          color: #94a3b8;
          font-size: 1.1rem;
          line-height: 1.8;
          margin: 0 0 20px 0;
        }
        .mission-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 30px;
          margin-top: 50px;
        }
        .stat-item {
          background: #1e293b;
          padding: 30px 20px;
          border-radius: 16px;
          border: 2px solid #3b82f6;
          text-align: center;
        }
        .stat-number {
          display: block;
          font-size: 2.5rem;
          font-weight: 700;
          color: #3b82f6;
          margin-bottom: 8px;
        }
        .stat-label {
          color: #94a3b8;
          font-size: 0.9rem;
        }
        .values-section {
          padding: 100px 0;
          background: #0f172a;
        }
        .section-title {
          color: #ffffff;
          font-size: 2.5rem;
          text-align: center;
          margin: 0 0 60px 0;
        }
        .values-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 30px;
        }
        .value-card {
          background: #1e3a8a;
          padding: 40px 30px;
          border-radius: 16px;
          text-align: center;
          transition: all 0.3s ease;
        }
        .value-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(59, 130, 246, 0.2);
        }
        .value-icon {
          font-size: 3rem;
          display: block;
          margin-bottom: 20px;
        }
        .value-card h3 {
          color: #ffffff;
          font-size: 1.3rem;
          margin: 0 0 12px 0;
        }
        .value-card p {
          color: #93c5fd;
          font-size: 0.95rem;
          line-height: 1.6;
          margin: 0;
        }
        .story-section {
          padding: 100px 0;
          background: #0f172a;
        }
        .story-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }
        .story-content h2 {
          color: #ffffff;
          font-size: 2.5rem;
          margin: 0 0 24px 0;
        }
        .story-content p {
          color: #94a3b8;
          font-size: 1.05rem;
          line-height: 1.8;
          margin: 0 0 16px 0;
        }
        .story-image {
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .image-placeholder {
          width: 350px;
          height: 350px;
          background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
          border-radius: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border: 3px solid #3b82f6;
        }
        .image-placeholder span {
          font-size: 5rem;
          margin-bottom: 10px;
        }
        .image-placeholder p {
          color: #ffffff;
          font-size: 1.2rem;
          margin: 0;
        }
        .cta-section {
          padding: 100px 0;
          background: linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%);
        }
        .cta-content {
          text-align: center;
          max-width: 600px;
          margin: 0 auto;
        }
        .cta-content h2 {
          color: #ffffff;
          font-size: 2.5rem;
          margin: 0 0 16px 0;
        }
        .cta-content p {
          color: #93c5fd;
          font-size: 1.1rem;
          margin: 0 0 30px 0;
        }
        .cta-button {
          display: inline-block;
          padding: 16px 40px;
          background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
          color: #ffffff;
          text-decoration: none;
          border-radius: 10px;
          font-size: 1.1rem;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        .cta-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 30px rgba(59, 130, 246, 0.4);
        }
        @media (max-width: 1024px) {
          .values-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .story-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }
        @media (max-width: 768px) {
          .about-hero h1 {
            font-size: 2rem;
          }
          .mission-stats {
            grid-template-columns: repeat(2, 1fr);
          }
          .values-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

export default About;
