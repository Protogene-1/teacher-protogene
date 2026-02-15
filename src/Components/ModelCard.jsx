import './ModelCard.css';

function ModelCard({ model }) {
  return (
    <div className="model-card">
      <div className="model-header">
        <div className="model-icon">
          {model.name.charAt(0)}
        </div>
        <div className="model-title-section">
          <h3 className="model-name">{model.name}</h3>
          <span className="model-developer">{model.developer}</span>
        </div>
        <div className="model-rating">
          <span className="rating-star">★</span>
          <span className="rating-value">{model.rating}</span>
        </div>
      </div>
      
      <p className="model-description">{model.description}</p>
      
      <div className="model-details">
        <div className="detail-item">
          <span className="detail-icon">📍</span>
          <span className="detail-label">Location:</span>
          <span className="detail-value">{model.location || 'London, England'}</span>
        </div>
        <div className="detail-item">
          <span className="detail-icon">🏟️</span>
          <span className="detail-label">Stadium:</span>
          <span className="detail-value">{model.stadium || 'Stadium'}</span>
        </div>
        <div className="detail-item">
          <span className="detail-icon">📅</span>
          <span className="detail-label">Founded:</span>
          <span className="detail-value">{model.founded || '1862'}</span>
        </div>
        <div className="detail-item">
          <span className="detail-icon">🏆</span>
          <span className="detail-label">Trophies:</span>
          <span className="detail-value">{model.trophies || '0'}</span>
        </div>
      </div>
      
      <div className="model-category">
        <span className="category-badge">{model.category}</span>
      </div>
      
      <div className="model-features">
        <h4>Key Information:</h4>
        <ul className="features-list">
          {model.features.map((feature, index) => (
            <li key={index}>{feature}</li>
          ))}
        </ul>
      </div>
      
      <div className="model-footer">
        <span className={`pricing-badge ${model.pricing.toLowerCase().replace(/[^a-z]/g, '-')}`}>
          {model.pricing}
        </span>
        <a 
          href={model.website} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="visit-button"
        >
          Learn More →
        </a>
      </div>
    </div>
  );
}

export default ModelCard;
