// src/pages/Astronomy.js (Version Extrêmement Détaillée et FINALEMENT CORRIGÉE)
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AITutor from '../components/AITutor';

const quizData = {
  question: "Quel est le type de galaxie de la Voie Lactée ?",
  options: [
    { text: "Elliptique", isCorrect: false },
    { text: "Spirale barrée", isCorrect: true },
    { text: "Irrégulière", isCorrect: false },
    { text: "Lenticulaire", isCorrect: false },
  ]
};

const Astronomy = () => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleAnswer = (option) => {
    setSelectedOption(option);
    setIsAnswered(true);
  };

  const isCorrect = selectedOption ? selectedOption.isCorrect : false;

  return (
    <div className="container astronomy-page fade-in">
      <h2>🌌 Astronomie : Voyage Cosmique et Astrophysique Avancée</h2>
      <p>
        L'**Astrophysique** est l'application des lois de la physique à l'étude des phénomènes astronomiques, en se concentrant sur les propriétés, la composition et l'évolution de la matière dans l'Univers. Ce domaine transcende l'observation pure pour chercher à comprendre les mécanismes fondamentaux qui régissent les étoiles, les galaxies et l'espace-temps lui-même.
      </p>

      {/* --- Section 1: Cosmologie --- */}
      <div className="astronomy-section">
        <h3>1. Cosmologie Physique, Équations de Friedmann et Inflation</h3>
        <p>
          Le modèle standard de l'Univers est le modèle **Lambda-CDM** (<code>&Lambda;</code> pour l'Énergie Noire et CDM pour la Matière Noire Froide). La dynamique de l'expansion de l'Univers est décrite par les **équations de Friedmann**, dérivées de la Relativité Générale d'Einstein :
        </p>
        <pre><code>
          {`\\left(\\frac{\\dot{a}}{a}\\right)^2 = H^2 = \\frac{8\\pi G}{3}\\rho - \\frac{kc^2}{a^2} + \\frac{\\Lambda c^2}{3}`}
        </code></pre>
        <p>
          où <code>H</code> est le **Taux d'Expansion de Hubble**, et le terme <code>&rho;</code> inclut les contributions de la matière (baryonique et noire) et du rayonnement.
        </p>
        <h4>Le Modèle de l'Inflation :</h4>
        <p>
          La théorie de l'**Inflation** postule une phase d'expansion exponentielle ultra-rapide au début de l'Univers. Elle est souvent modélisée par un champ scalaire, le **Champ Inflaton** (<code>&phi;</code>). Elle résout le problème de la platitude spatiale de l'Univers, où la courbure <code>k</code> est proche de zéro.
        </p>
      </div>

      {/* --- Section 2: Ondes Gravitationnelles et Relativité --- */}
      <div className="astronomy-section">
        <h3>2. Ondes Gravitationnelles, Astronomie Multimessager et Relativité</h3>
        <p>
          Les **Ondes Gravitationnelles (OG)**, ondulations de l'espace-temps, sont détectées par des observatoires comme **LIGO** et **Virgo**. La perturbation relative de l'espace-temps, ou déformation <code>h</code>, est incroyablement faible :
        </p>
        <pre><code>
          {`h = \\frac{\\Delta L}{L} \\approx 10^{-21}`}
        </code></pre>
        <h4>La Métrique de Schwarzschild et les Trous Noirs :</h4>
        <p>
          Pour un trou noir statique, l'**Horizon des Événements** (<code>R<sub>s</sub></code>), le rayon de non-retour, est donné par la formule de **Schwarzschild** :
        </p>
        <pre><code>
          {`R_s = \\frac{2GM}{c^2}`}
        </code></pre>
        <p>
          où <code>G</code> est la constante gravitationnelle, <code>M</code> la masse de l'objet, et <code>c</code> la vitesse de la lumière. Les **Trous Noirs de Kerr** sont des trous noirs en rotation, plus complexes, possédant une **ergosphère**.
        </p>
      </div>

      {/* --- Section 3: Physique Stellaire --- */}
      <div className="astronomy-section">
        <h3>3. Héliosismologie et Structure Solaire (Physique Stellaire)</h3>
        <p>
          L'**Héliosismologie** étudie la structure interne du Soleil en mesurant les oscillations de sa surface. Le **Noyau** est le siège de la fusion thermonucléaire (chaîne proton-proton).
        </p>
        <h4>L'Équation de Luminosité :</h4>
        <p>
          L'énergie générée dans le cœur solaire (notée <code>L<sub>sun</sub></code> ou <code>L<sub>S</sub></code>) est donnée par l'équation de luminosité, où <code>F(r)</code> est le flux d'énergie :
        </p>
        <pre><code>
          {`L = 4\\pi r^2 \\rho F(r)`}
        </code></pre>
        <p>
          La stabilité d'une étoile est assurée par l'équilibre entre la pression thermique et la gravité. Les étoiles de faible masse finissent en **naine blanche**, supportées par la **Pression de Dégénérescence des Électrons** (limite de **Chandrasekhar** : 1.4 masse solaire).
        </p>
      </div>

      {/* --- Section 4: Cinématique Galactique et Densité --- */}
      <div className="astronomy-section">
        <h3>4. Systèmes de Coordonnées Célestes et Cinématique Galactique</h3>
        <p>
          Le **Système Équatorial** utilise l'Ascension Droite (<code>&alpha;</code>) et la Déclinaison (<code>&delta;</code>) pour localiser les objets. 

[Image of X]

        </p>
        <h4>Cinématique Galactique :</h4>
        <p>
          La vitesse tangentielle <code>v<sub>t</sub></code> d'une étoile est calculée à partir du mouvement propre (<code>&mu;</code>) et de la distance (<code>d</code>) :
        </p>
        <pre><code>
          {`v_t = 4.74 \\mu d`}
        </code></pre>
        <p>
          L'**Énergie Noire (&Lambda;)** domine l'Univers (<code>w &approx; -1</code>). La densité critique (<code>&rho;<sub>c</sub></code>), nécessaire pour un Univers plat (<code>k=0</code>), est :
        </p>
        <pre><code>
          {`\\rho_c = \\frac{3H^2}{8\\pi G}`}
        </code></pre>
        <p>
          Le paramètre de densité (<code>&Omega;</code>) pour chaque constituant est <code>&Omega;<sub>i</sub> = &rho;<sub>i</sub> / &rho;<sub>c</sub></code>.
        </p>
      </div>
      
      {/* Quiz Simple */}
      <div className="quiz-container">
        <h3>🚀 Teste tes Connaissances !</h3>
        <p style={{ marginBottom: '20px', fontSize: '1.1em' }}>
            **{quizData.question}**
        </p>
        {quizData.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswer(option)}
            disabled={isAnswered}
            style={{ 
                backgroundColor: isAnswered && option.isCorrect ? 'limegreen' : (isAnswered && selectedOption === option ? 'red' : undefined),
                color: isAnswered && (option.isCorrect || selectedOption === option) ? 'white' : undefined
            }}
          >
            {option.text}
          </button>
        ))}

        {isAnswered && (
          <div className={`quiz-result ${isCorrect ? 'result-correct' : 'result-incorrect'}`}>
            {isCorrect ? "✅ Bonne réponse ! C'est une Spirale Barrée." : "❌ Mauvaise réponse. Réessaie une autre fois !"}
          </div>
        )}
      </div>

      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <Link to="/domains" className="animated-button secondary-button">
          Retour aux domaines
        </Link>
      </div>
      
      <AITutor domain="Astronomie" /> 
    </div>
  );
};

export default Astronomy;