// src/components/AITutor.js (Version Ultra-Performante + Markdown)
import React, { useState, useEffect, useRef } from 'react';
import { marked } from 'marked'; // Importation de la librairie 'marked'
import './AITutor.css';

// Base de connaissances simulée avec des réponses au format Markdown
const KnowledgeBase = {
  astronomy: [
    { 
        regex: /(supernova|explosion|étoile.*fin)/i, 
        response: `### Supernovae et Éléments Lourds
Une **supernova** est l'explosion violente d'une étoile massive. 
C'est l'événement le plus lumineux de l'Univers, essentiel pour nous !

* Elles dispersent des éléments lourds (comme le fer)
* Elles sont cruciales pour la formation de nouvelles étoiles et planètes.
* Elles laissent derrière elles soit une étoile à neutrons, soit un trou noir.` 
    },
    { 
        regex: /(trou noir|gravitation|horizon|singularité)/i, 
        response: `### Le Mystère des Trous Noirs
Un **trou noir** est une région de l'espace-temps où la gravitation est si intense que rien ne peut s'en échapper.

1.  **Singularité :** Le point central, infiniment dense.
2.  **Horizon des Événements :** La frontière de non-retour.
3.  **Trous Noirs Supermassifs :** On en trouve au centre de la plupart des galaxies, y compris la nôtre.


[Image of X]
 (Imaginez ici une illustration du champ gravitationnel !)` 
    },
    { 
        regex: /(galaxie|voie lactée|regroupement)/i, 
        response: `### Qu'est-ce qu'une Galaxie ?
Une **galaxie** est un système massif d'étoiles, de gaz, de poussières et de matière noire.
La Voie Lactée, notre foyer, est une galaxie spirale barrée.

* **Spirales (comme la nôtre)** : Disque plat avec des bras.
* **Elliptiques** : Forme ovoïde, peu de gaz.
* **Irrégulières** : Pas de forme définie.` 
    },
    { 
        regex: /(planète|exoplanète|système solaire)/i, 
        response: `### L'Exploration des Exoplanètes
Les **exoplanètes** sont des planètes orbitant autour d'étoiles autres que le Soleil. 

\`\`\`javascript
// Critères d'habitabilité simplifiés
if (distance_a_etoile === zone_habitable && presence_eau) {
    console.log("Candidat potentiel à la vie !");
}
\`\`\``
    },
  ],
  ia: [
    { 
        regex: /(machine learning|ml|apprentissage automatique)/i, 
        response: `### Le Machine Learning (ML)
Le **Machine Learning** permet aux systèmes d'apprendre des données sans être explicitement programmés pour chaque tâche.

**Trois catégories principales :**
* **Supervisé :** Apprentissage avec des données étiquetées (ex: classification).
* **Non Supervisé :** Découverte de motifs dans des données non étiquetées (ex: clustering).
* **Par Renforcement :** Apprentissage par essais et erreurs (ex: jeux vidéo).`
    },
    { 
        regex: /(deep learning|profond|neuronal|couche)/i, 
        response: `### Le Deep Learning
Le **Deep Learning** utilise des réseaux neuronaux profonds (avec de multiples **couches cachées**) pour modéliser des abstractions complexes.

C'est la technique derrière :
* La reconnaissance d'image et vocale.
* Les grands modèles de langage (LLM) comme ChatGPT.


[Image of multi-layered neural network]
` 
    },
    { 
        regex: /(éthique|bias|sécurité)/i, 
        response: `### Les Défis de l'Éthique de l'IA
L'**éthique de l'IA** est essentielle pour garantir l'équité des systèmes.

**Problématiques principales :**
1.  **Biais (Bias) :** Les modèles peuvent reproduire les discriminations présentes dans les données d'entraînement.
2.  **Transparence :** Comment les modèles (surtout profonds) arrivent-ils à leurs décisions ?
3.  **Impact Socio-économique :** Remplacement de l'emploi humain et concentration du pouvoir.` 
    },
  ],
  médecine: [
    { regex: /(anatomie|structure|organes)/i, response: "L'**Anatomie** est l'étude de la structure des organismes vivants. Saviez-vous que le corps humain adulte compte environ 206 os ?\n\n**Quelques systèmes clés :**\n* Squelettique\n* Musculaire\n* Nerveux" },
    { regex: /(physiologie|fonctionnement|système circulatoire)/i, response: "### Le Système Circulatoire\nLa **Physiologie** étudie comment les systèmes du corps fonctionnent. Le système circulatoire, par exemple, utilise le cœur comme pompe centrale.\n\nSon rôle :\n1.  Transport de l'oxygène des poumons aux tissus.\n2.  Élimination du dioxyde de carbone (CO2).\n3.  Distribution des nutriments et des hormones." },
    { regex: /(génétique|adn|thérapie|personnalisée)/i, response: `### La Révolution Génétique
La **génétique** médicale est vitale pour comprendre et traiter les maladies héréditaires.

**Médecine Personnalisée (Future) :**
* Analyse de l'ADN du patient.
* Développement de traitements spécifiquement adaptés à son profil génétique.
* Minimisation des effets secondaires généralisés.`
    },
  ],
};

const AITutor = ({ domain }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'AI', text: marked.parse(`Salut ! Je suis ton Tuteur IA simulé pour le domaine **${domain}**. Pose-moi une question !
**(Remarque :** J'utilise du Markdown pour un rendu sophistiqué, comme un vrai LLM.)`) }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false); 
  const [lastTopic, setLastTopic] = useState(''); 
  const messagesEndRef = useRef(null);

  const toggleChat = () => setIsOpen(!isOpen);
  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  useEffect(scrollToBottom, [messages, isTyping]);

  const getAIResponse = (query) => {
    const normalizedQuery = query.toLowerCase().trim();
    const domainKnowledge = KnowledgeBase[domain.toLowerCase()] || KnowledgeBase['ia'];

    // 1. Gestion des salutations et adieux
    if (/(salut|bonjour|hello)/i.test(normalizedQuery)) {
        return marked.parse("Bonjour ! Comment puis-je vous éclairer sur le domaine des **" + domain + "** aujourd'hui ?");
    }
    if (/(merci|au revoir|bye|stop|fini)/i.test(normalizedQuery)) {
        return marked.parse("De rien ! N'hésitez pas si vous avez d'autres questions. Bonne exploration !");
    }

    // 2. Recherche par expression régulière
    for (const item of domainKnowledge) {
      if (item.regex.test(normalizedQuery)) {
        const match = normalizedQuery.match(item.regex);
        if (match && match[0].length > 4) { 
            setLastTopic(match[0]);
        }
        // Utilise marked.parse() pour convertir le Markdown en HTML
        return marked.parse(item.response); 
      }
    }
    
    // 3. Réponse contextuelle avec mémoire (si l'utilisateur continue sur le dernier sujet)
    if (lastTopic && (/(autre|plus|encore|exemple)/i.test(normalizedQuery))) {
        const topic = lastTopic; // Capture le sujet avant de le réinitialiser
        setLastTopic(''); 
        return marked.parse(`Vous demandez plus sur **${topic}** ? C'est un sujet complexe. 

        Voici un exemple de code ou de concept lié :

        \`\`\`javascript
        // Exemple simple de concept
        function obtenir_plus_info(sujet) {
            return sujet.toUpperCase();
        }
        console.log(obtenir_plus_info("${topic}"));
        \`\`\`
        `);
    }
    
    // 4. Réponse par défaut
    setLastTopic('');
    return marked.parse(`Je suis désolé, je ne trouve pas d'informations sur **"${normalizedQuery}"** dans mes données ${domain}. 
    
    **Essayez de reformuler** ou d'utiliser un mot-clé précis du cours (ex: "supernova" au lieu de "explosion d'étoile").`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === '') return;

    const userMessage = { sender: 'User', text: input };
    setMessages((prev) => [...prev, userMessage]);
    
    setInput('');
    setIsTyping(true); 

    const typingDuration = Math.random() * 1500 + 1000;

    setTimeout(() => {
      const aiResponseHTML = getAIResponse(userMessage.text);
      setIsTyping(false); 
      // La réponse est déjà en HTML grâce à marked.parse()
      setMessages((prev) => [...prev, { sender: 'AI', text: aiResponseHTML }]); 
    }, typingDuration);
  };

  return (
    <>
      <button className="ai-tutor-toggle" onClick={toggleChat}>
        {isOpen ? 'Fermer Tutor ✖️' : `IA Sophistiquée ${domain === 'Astronomie' ? '🌌' : domain === 'IA' ? '🤖' : '🏥'}`}
      </button>

      {isOpen && (
        <div className="ai-tutor-window">
          <div className="ai-tutor-header" style={{backgroundColor: '#00e5ff', color: 'var(--color-dark)'}}>
            Tuteur IA Sophistiquée : {domain}
          </div>
          <div className="ai-tutor-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`message-bubble ${msg.sender.toLowerCase()}`}>
                <span className="sender-tag">{msg.sender === 'AI' ? '🧠' : '👤'}</span>
                {/* On utilise dangerouslySetInnerHTML car marked.parse() retourne du HTML */}
                <span dangerouslySetInnerHTML={{ __html: msg.text }} /> 
              </div>
            ))}
            
            {isTyping && (
                <div className="message-bubble ai is-typing">
                    <span className="sender-tag">🧠</span>
                    <span>L'IA est en train de formater sa réponse (Markdown)...</span>
                </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          <form onSubmit={handleSubmit} className="ai-tutor-input-form">
            <input 
              type="text" 
              value={input} 
              onChange={(e) => setInput(e.target.value)} 
              placeholder="Tapez votre question (ex: 'deep learning')..."
              required
              disabled={isTyping}
            />
            <button type="submit" disabled={!input.trim() || isTyping}>Envoyer</button>
          </form>
        </div>
      )}
    </>
  );
};

export default AITutor;