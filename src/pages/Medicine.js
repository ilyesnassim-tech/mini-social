// src/pages/Medicine.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AITutor from '../components/AITutor'; // <-- Import Tutor

// ... (le code quizDataMed reste le même) ...
const quizDataMed = { /* ... */ };

const Medicine = () => {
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
      
      {/* Quiz Simple Médecine */}
      <div className="quiz-container">
        {/* ... (Contenu du quiz reste le même) ... */}
      </div>

      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <Link to="/domains" className="animated-button secondary-button">
          Retour aux domaines
        </Link>
      </div>

      <AITutor domain="Médecine" /> {/* <-- Tuteur IA pour la Médecine */}
    </div>
  );
};

export default Medicine;