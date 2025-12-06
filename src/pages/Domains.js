// src/pages/Domains.js
import React from 'react';
import { Link } from 'react-router-dom';

const domains = [
  { 
    name: 'Astronomie', 
    icon: '🌌', 
    path: '/astronomy',
    description: 'L\'étude des objets célestes, de l\'Univers et des phénomènes cosmiques. Des étoiles aux trous noirs.'
  },
  { 
    name: 'Intelligence Artificielle', 
    icon: '🤖', 
    path: '/ai',
    description: 'La création de machines capables d\'imiter l\'intelligence humaine. Apprentissage automatique et réseaux neuronaux.'
  },
  { 
    name: 'Médecine', 
    icon: '🏥', 
    path: '/medicine',
    description: 'La science de la santé, de la prévention et du traitement des maladies. Anatomie, physiologie et génétique.'
  },
  { 
    name: 'Informatique', 
    icon: '💻', 
    path: '/it',
    description: 'L\'étude du calcul et de l\'information. Programmation, développement logiciel et cybersécurité.'
  },
  { 
    name: 'Psychologie', 
    icon: '🧠', 
    path: '/psychology',
    description: 'L\'étude du comportement et des processus mentaux. Comprendre l\'humain et son cerveau.'
  },
  { 
    name: 'Business', 
    icon: '📈', 
    path: '/business',
    description: 'Les principes de l\'économie, de la gestion et du leadership. Devenir entrepreneur et leader.'
  },
];

const Domains = () => {
  return (
    <div className="container fade-in">
      <h2>🌍 Explore les Domaines du Savoir</h2>
      <p style={{ textAlign: 'center', marginBottom: '40px', color: '#a0a0ff' }}>
        Choisis le domaine qui t'inspire pour commencer ton exploration et teste tes connaissances.
      </p>
      <div className="domains-grid">
        {domains.map((domain) => (
          <Link to={domain.path} key={domain.name} className="domain-card">
            <span className="icon">{domain.icon}</span>
            <h3>{domain.name}</h3>
            <p style={{ fontSize: '0.9em', color: '#ccc' }}>{domain.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Domains;