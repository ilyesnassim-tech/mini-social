// src/components/Header.js
import React from 'react';
import { Link, NavLink } from 'react-router-dom'; // <-- Changement ici : NavLink ajouté

const Header = () => {
  const activeStyle = { 
    color: 'var(--color-secondary)', 
    borderBottom: '2px solid var(--color-secondary)',
    textShadow: '0 0 10px var(--color-secondary)'
  };

  return (
    <header style={{
      padding: '20px 40px',
      backgroundColor: 'rgba(3, 3, 15, 0.9)', 
      borderBottom: '1px solid var(--color-primary)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
    }}>
      <Link to="/" style={{ 
        textDecoration: 'none', 
        color: 'var(--color-primary)', 
        fontSize: '1.5em', 
        fontWeight: 'bold',
        textShadow: '0 0 5px var(--color-primary)'
      }}>
        ExploreX 🚀
      </Link>
      <nav>
        {/* Utilisation de NavLink pour l'effet actif */}
        <NavLink 
          to="/domains" 
          style={({ isActive }) => ({ 
            textDecoration: 'none', 
            color: 'var(--color-text)', 
            marginLeft: '20px', 
            transition: 'color 0.2s',
            ...(isActive ? activeStyle : {}) // Applique le style si c'est la page active
          })}
        >
          Domaines
        </NavLink>
      </nav>
    </header>
  );
};

export default Header;