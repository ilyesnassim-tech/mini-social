// src/App.js
import React from 'react';
// ASSUREZ-VOUS QUE LE 'Link' EST BIEN PRÉSENT DANS CETTE LIGNE :
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'; 

import Header from './components/Header';
import Landing from './pages/Landing';
import Domains from './pages/Domains';
import Astronomy from './pages/Astronomy';
import ArtificialIntelligence from './pages/ArtificialIntelligence';
import Medicine from './pages/Medicine';
import './App.css';

const Layout = ({ children }) => (
  <>
    <Header />
    <main>{children}</main>
  </>
);

const App = () => {
  return (
    <Router>
      <Routes>
        {/* La page d'accueil n'a pas besoin du header pour garder l'effet immersif */}
        <Route path="/" element={<Landing />} /> 
        
        {/* Les autres pages utilisent le layout avec le Header */}
        <Route path="/domains" element={<Layout><Domains /></Layout>} />
        <Route path="/astronomy" element={<Layout><Astronomy /></Layout>} />
        <Route path="/ai" element={<Layout><ArtificialIntelligence /></Layout>} />
        <Route path="/medicine" element={<Layout><Medicine /></Layout>} />
        
        {/* Route pour les pages non implémentées (Informatique, Psychologie, Business) */}
        <Route path="/it" element={<Layout><DummyPage title="Informatique" icon="💻" /></Layout>} />
        <Route path="/psychology" element={<Layout><DummyPage title="Psychologie" icon="🧠" /></Layout>} />
        <Route path="/business" element={<Layout><DummyPage title="Business" icon="📈" /></Layout>} />

        {/* 404 Page */}
        <Route path="*" element={
          <div className="container" style={{ textAlign: 'center', paddingTop: '100px' }}>
            <h1>404 | Page non trouvée 😢</h1>
            <p>Le chemin que vous cherchez est dans une autre galaxie.</p>
            {/* Ligne 59: Link est utilisé ici */}
            <Link to="/" className="animated-button primary-button">
                Retour à l'accueil
            </Link>
          </div>
        } />
      </Routes>
    </Router>
  );
};

// Composant de remplacement pour les pages non encore codées
const DummyPage = ({ title, icon }) => (
    <div className="container fade-in" style={{ textAlign: 'center', paddingTop: '50px' }}>
        <h2>{icon} {title} : En cours de construction</h2>
        <p style={{ color: '#a0a0ff' }}>
            Ce domaine est passionnant ! Revenez bientôt, car nous travaillons à ajouter son contenu, ses sections et son quiz.
        </p>
        {/* Ligne 42: Link est utilisé ici */}
        <Link to="/domains" className="animated-button secondary-button" style={{ marginTop: '20px' }}>
            Retour aux domaines
        </Link>
    </div>
);


export default App;