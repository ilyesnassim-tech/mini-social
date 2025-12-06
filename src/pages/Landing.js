// src/pages/Landing.js
import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="landing-page fade-in">
      <h1 className="landing-title">ExploreX 🚀</h1>
      <p className="landing-subtitle">
        Explore le savoir et l’univers. Construis ton avenir.
      </p>
      <div className="button-group">
        <Link to="/domains" className="animated-button primary-button">
          Entrer sur la plateforme
        </Link>
        <a 
          href="https://www.instagram.com/nassim.iys/?__pwa=1" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="animated-button secondary-button"
        >
          Instagram du créateur 📸
        </a>
      </div>

      {/* Prévision future : zones d'intégration */}
      <div style={{ position: 'absolute', bottom: '20px', fontSize: '0.8em', opacity: 0.5 }}>
          <p>
            [Espace Utilisateurs | Badges/Points | Contenu Payant]
          </p>
      </div>
    </div>
  );
};

export default Landing;