// src/pages/ArtificialIntelligence.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AITutor from '../components/AITutor'; // <-- Import Tutor

// ... (le code quizDataAI reste le même) ...
const quizDataAI = { /* ... */ };

const ArtificialIntelligence = () => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  
  const handleAnswer = (option) => {
    setSelectedOption(option);
    setIsAnswered(true);
  };

  const isCorrect = selectedOption ? selectedOption.isCorrect : false;

  return (
    <div className="container astronomy-page fade-in">
      {/* ... (Sections de contenu restent les mêmes) ... */}
      
      {/* Quiz Simple AI */}
      <div className="quiz-container">
        {/* ... (Contenu du quiz reste le même) ... */}
      </div>

      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <Link to="/domains" className="animated-button secondary-button">
          Retour aux domaines
        </Link>
      </div>

      <AITutor domain="IA" /> {/* <-- Tuteur IA pour l'IA */}
    </div>
  );
};

export default ArtificialIntelligence;