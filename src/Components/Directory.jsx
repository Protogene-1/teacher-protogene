import { useState, useEffect, useMemo } from 'react';
import ModelCard from './ModelCard';
import './Directory.css';

function Directory() {
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('rating');

  useEffect(() => {
  
    fetch('http://localhost:5000/api/clubs')
      .then(res => res.json())
      .then(data => {
        setClubs(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching clubs:', err);
        setLoading(false);
      });
  }, []);

  const categories = useMemo(() => {
    return ['All', ...new Set(clubs.map(club => club.category))];
  }, [clubs]);

  const filteredClubs = useMemo(() => {
    let filtered = clubs.filter(club => {
      const matchesSearch = club.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        club.developer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        club.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === 'All' || club.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });

    // Sort clubs
    filtered.sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'developer') return a.developer.localeCompare(b.developer);
      return 0;
    });

    return filtered;
  }, [clubs, searchTerm, selectedCategory, sortBy]);

  if (loading) {
    return (
      <div className="directory-page">
        <div className="directory-hero">
          <h1 className="directory-title">World Football Clubs</h1>
          <p className="directory-subtitle">Loading clubs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="directory-page">
      <div className="directory-hero">
        <h1 className="directory-title">World Football Clubs</h1>
        <p className="directory-subtitle">
          Discover the best football clubs from around the world
        </p>
      </div>

      <div className="directory-controls">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search clubs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-controls">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="filter-select"
          >
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
          >
            <option value="rating">Highest Rated</option>
            <option value="name">Name (A-Z)</option>
            <option value="developer">Country</option>
          </select>
        </div>
      </div>

      <div className="results-info">
        <span>{filteredClubs.length} / {clubs.length} clubs</span>
      </div>

      <div className="models-grid">
        {filteredClubs.map(club => (
          <ModelCard key={club.id} model={club} />
        ))}
      </div>

      {filteredClubs.length === 0 && (
        <div className="no-results">
          <p>No clubs found</p>
          <button 
            onClick={() => {setSearchTerm(''); setSelectedCategory('All');}}
            className="reset-button"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}

export default Directory;
