const teamMembers = [
  {
    id: 1,
    name: 'James Wilson',
    role: 'Founder & CEO',
    bio: 'Former professional footballer turned tech entrepreneur. Passionate about bringing football closer to fans worldwide.',
    initials: 'JW'
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    role: 'Editor-in-Chief',
    bio: 'Award-winning sports journalist with 15+ years of experience covering Premier League football.',
    initials: 'SJ'
  },
  {
    id: 3,
    name: 'Michael Chen',
    role: 'Head of Technology',
    bio: 'Full-stack developer and football enthusiast. Leads our tech team in building innovative fan experiences.',
    initials: 'MC'
  },
  {
    id: 4,
    name: 'Emma Rodriguez',
    role: 'Senior Analyst',
    bio: 'Data scientist specializing in football analytics. Creates in-depth statistical reports for our platform.',
    initials: 'ER'
  },
  {
    id: 5,
    name: 'David Thompson',
    role: 'Content Director',
    bio: 'Former sports broadcaster with extensive experience in football media and content creation.',
    initials: 'DT'
  },
  {
    id: 6,
    name: 'Lisa Park',
    role: 'Community Manager',
    bio: 'Dedicated to building and engaging our global community of football fans across all platforms.',
    initials: 'LP'
  },
  {
    id: 7,
    name: 'Robert Martinez',
    role: 'UI/UX Designer',
    bio: 'Creative designer focused on delivering exceptional user experiences for sports platforms.',
    initials: 'RM'
  },
  {
    id: 8,
    name: 'Amanda Foster',
    role: 'Marketing Director',
    bio: 'Digital marketing expert with a passion for sports and building brands that resonate with fans.',
    initials: 'AF'
  }
];

function Team() {
  return (
    <div className="team-page">
      <div className="team-hero">
        <span className="hero-badge">Meet the Team</span>
        <h1>The People Behind Football Hub</h1>
        <p>A passionate team of football lovers, journalists, and tech experts dedicated to serving the football community.</p>
      </div>

      <section className="team-section">
        <div className="section-container">
          <div className="leadership-row">
            <div className="leadership-card">
              <div className="member-avatar large">
                <span>JW</span>
              </div>
              <div className="member-info">
                <h3>{teamMembers[0].name}</h3>
                <span className="member-role">{teamMembers[0].role}</span>
                <p>{teamMembers[0].bio}</p>
              </div>
            </div>
            <div className="leadership-card">
              <div className="member-avatar large">
                <span>SJ</span>
              </div>
              <div className="member-info">
                <h3>{teamMembers[1].name}</h3>
                <span className="member-role">{teamMembers[1].role}</span>
                <p>{teamMembers[1].bio}</p>
              </div>
            </div>
          </div>

          <h2 className="section-title">Our Experts</h2>
          <div className="team-grid">
            {teamMembers.slice(2).map((member) => (
              <div key={member.id} className="team-card">
                <div className="member-avatar">
                  <span>{member.initials}</span>
                </div>
                <div className="member-details">
                  <h3>{member.name}</h3>
                  <span className="member-role">{member.role}</span>
                  <p>{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="join-section">
        <div className="section-container">
          <div className="join-content">
            <h2>Want to Join Our Team?</h2>
            <p>We're always looking for passionate football enthusiasts to join our growing team. Check out our open positions below.</p>
            <div className="open-positions">
              <div className="position-card">
                <span className="position-type">Full-time</span>
                <h4>Sports Content Writer</h4>
                <p>Create engaging content about Premier League clubs and matches.</p>
                <button className="apply-btn">Apply Now</button>
              </div>
              <div className="position-card">
                <span className="position-type">Full-time</span>
                <h4>Data Analyst</h4>
                <p>Analyze football data to provide insights for our users.</p>
                <button className="apply-btn">Apply Now</button>
              </div>
              <div className="position-card">
                <span className="position-type">Contract</span>
                <h4>Social Media Manager</h4>
                <p>Manage our social media presence and engage with our community.</p>
                <button className="apply-btn">Apply Now</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="section-container">
          <h2 className="section-title">Our Culture</h2>
          <div className="culture-grid">
            <div className="culture-card">
              <span className="culture-icon">🎯</span>
              <h4>Driven by Passion</h4>
              <p>Every team member shares an unwavering love for the beautiful game.</p>
            </div>
            <div className="culture-card">
              <span className="culture-icon">🤝</span>
              <h4>Collaborative Spirit</h4>
              <p>We work together to achieve extraordinary results for our users.</p>
            </div>
            <div className="culture-card">
              <span className="culture-icon">💡</span>
              <h4>Constant Innovation</h4>
              <p>Always pushing boundaries to deliver the best fan experience.</p>
            </div>
            <div className="culture-card">
              <span className="culture-icon">🌍</span>
              <h4>Global Perspective</h4>
              <p>Embracing diversity and representing fans from around the world.</p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .team-page {
          min-height: 100vh;
          background: #0f172a;
        }
        .team-hero {
          background: linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%);
          padding: 100px 40px;
          text-align: center;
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
        .team-hero h1 {
          color: #ffffff;
          font-size: 3rem;
          margin: 0 0 20px 0;
        }
        .team-hero p {
          color: #93c5fd;
          font-size: 1.2rem;
          max-width: 600px;
          margin: 0 auto;
        }
        .section-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
        }
        .team-section {
          padding: 100px 0;
        }
        .leadership-row {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 40px;
          margin-bottom: 80px;
        }
        .leadership-card {
          background: #1e3a8a;
          border-radius: 20px;
          padding: 40px;
          display: flex;
          gap: 30px;
          align-items: flex-start;
          border: 2px solid #3b82f6;
          transition: all 0.3s ease;
        }
        .leadership-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(59, 130, 246, 0.2);
        }
        .member-avatar {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .member-avatar.large {
          width: 100px;
          height: 100px;
          border-radius: 20px;
        }
        .member-avatar span {
          color: #ffffff;
          font-size: 1.5rem;
          font-weight: 700;
        }
        .member-avatar.large span {
          font-size: 2rem;
        }
        .member-info h3,
        .member-details h3 {
          color: #ffffff;
          font-size: 1.4rem;
          margin: 0 0 5px 0;
        }
        .member-role {
          display: block;
          color: #60a5fa;
          font-size: 1rem;
          margin-bottom: 12px;
        }
        .member-info p,
        .member-details p {
          color: #93c5fd;
          font-size: 0.95rem;
          line-height: 1.6;
          margin: 0;
        }
        .section-title {
          color: #ffffff;
          font-size: 2rem;
          margin: 0 0 40px 0;
          text-align: center;
        }
        .team-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }
        .team-card {
          background: #1e293b;
          border-radius: 16px;
          padding: 30px;
          text-align: center;
          border: 2px solid transparent;
          transition: all 0.3s ease;
        }
        .team-card:hover {
          border-color: #3b82f6;
          transform: translateY(-5px);
        }
        .team-card .member-avatar {
          margin: 0 auto 20px;
        }
        .member-details .member-role {
          margin-bottom: 10px;
        }
        .join-section {
          padding: 100px 0;
          background: #0f172a;
        }
        .join-content {
          text-align: center;
        }
        .join-content h2 {
          color: #ffffff;
          font-size: 2.5rem;
          margin: 0 0 16px 0;
        }
        .join-content > p {
          color: #94a3b8;
          font-size: 1.1rem;
          margin: 0 0 50px 0;
        }
        .open-positions {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }
        .position-card {
          background: #1e3a8a;
          border-radius: 16px;
          padding: 30px;
          text-align: left;
          border: 2px solid #3b82f6;
          transition: all 0.3s ease;
        }
        .position-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(59, 130, 246, 0.2);
        }
        .position-type {
          display: inline-block;
          background: rgba(59, 130, 246, 0.2);
          color: #60a5fa;
          padding: 4px 12px;
          border-radius: 50px;
          font-size: 0.8rem;
          margin-bottom: 16px;
        }
        .position-card h4 {
          color: #ffffff;
          font-size: 1.2rem;
          margin: 0 0 10px 0;
        }
        .position-card p {
          color: #93c5fd;
          font-size: 0.9rem;
          margin: 0 0 20px 0;
          line-height: 1.5;
        }
        .apply-btn {
          width: 100%;
          padding: 12px;
          background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
          color: #ffffff;
          border: none;
          border-radius: 8px;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .apply-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(59, 130, 246, 0.3);
        }
        .values-section {
          padding: 100px 0;
          background: #0f172a;
        }
        .culture-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 30px;
        }
        .culture-card {
          background: #1e293b;
          border-radius: 16px;
          padding: 30px;
          text-align: center;
          border: 2px solid #334155;
          transition: all 0.3s ease;
        }
        .culture-card:hover {
          border-color: #3b82f6;
          transform: translateY(-5px);
        }
        .culture-icon {
          font-size: 2.5rem;
          display: block;
          margin-bottom: 16px;
        }
        .culture-card h4 {
          color: #ffffff;
          font-size: 1.1rem;
          margin: 0 0 10px 0;
        }
        .culture-card p {
          color: #94a3b8;
          font-size: 0.9rem;
          margin: 0;
          line-height: 1.5;
        }
        @media (max-width: 1024px) {
          .leadership-row {
            grid-template-columns: 1fr;
          }
          .team-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .open-positions {
            grid-template-columns: 1fr;
          }
          .culture-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 768px) {
          .team-hero h1 {
            font-size: 2rem;
          }
          .leadership-card {
            flex-direction: column;
            text-align: center;
          }
          .member-avatar {
            margin: 0 auto;
          }
          .team-grid {
            grid-template-columns: 1fr;
          }
          .culture-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

export default Team;
