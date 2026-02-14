import { useState, useEffect } from 'react';
import Confetti from 'react-confetti';
import { motion } from 'framer-motion';
import './App.css';

import askingBear from './assets/asking_bear.svg';
import celebratingBear from './assets/celebrating_bear.svg';

const ASKING_IMG = askingBear;
const CELEBRATING_IMG = celebratingBear;
// Backup placeholders just in case tenor fails or you prefer static
// const ASKING_IMG = "https://placehold.co/400x400/ffb6c1/ffffff?text=Will+You+Be+My+Valentine%3F&font=oswald";
// const CELEBRATING_IMG = "https://placehold.co/400x400/ff4081/ffffff?text=Yay!+I+Love+You!&font=oswald";

function App() {
  const [yesPressed, setYesPressed] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const yesButtonSize = noCount * 5 + 16; // Slower growth
  const noButtonSize = Math.max(16 - noCount * 1.5, 0); // Shrinks slower, disappears after ~10 clicks
  
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  };

  const handleYesClick = () => {
    setYesPressed(true);
  };

  const moveNoButton = () => {
    // Only move on non-mobile devices (width > 768px typically)
    // The user specifically mentioned "laptop" for hover move
    if (windowSize.width > 768) {
      // Calculate safe X and Y within viewport
      // Assume button could be up to 300px wide and 100px tall
      // Coordinates are for top-left corner
      
      const safeWidth = Math.max(0, windowSize.width - 350); // button width + padding
      const safeHeight = Math.max(0, windowSize.height - 100); // button height + padding
      
      const randomX = Math.random() * safeWidth; 
      const randomY = Math.random() * safeHeight;

      // Keep strictly within bounds
      // Add margin of 20px from left/top edges
      setNoButtonPosition({ x: Math.max(20, randomX), y: Math.max(20, randomY) });
      setIsHovered(true);
    }
  };
  
  const getNoButtonText = () => {
    // ... (keep usage of this function intact, just context)
    const phrases = [
      "No",
      "Are you sure?",
      "Really sure?",
      "Think again!",
      "Last chance!",
      "Surely not?",
      "You might regret this!",
      "Give it another thought!",
      "Are you absolutely certain?",
      "This could be a mistake!",
      "Have a heart!",
      "Don't be so cold!",
      "Change of heart?",
      "Wouldn't you reconsider?",
      "Is that your final answer?",
      "You're breaking my heart :(",
    ];
    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  return (
    <>
      {yesPressed && <Confetti width={windowSize.width} height={windowSize.height} />}
      
      {/* Background Hearts */}
      <div className="floating-hearts">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i} 
            className="heart"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              fontSize: `${Math.random() * 20 + 10}px`
            }}
          >
            ❤
          </div>
        ))}
      </div>

      <div className="valentine-container">
        <div className="card">
          {yesPressed ? (
            <div className="success-message">
              <div className="image-container">
                <img 
                  src={CELEBRATING_IMG} 
                  alt="Celebrating Bear" 
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.onerror = null; // prevent loop
                    target.src = "https://placehold.co/400x400/ff4081/ffffff?text=Yay!+Love+You!&font=oswald";
                  }}
                />
              </div>
              <h1>Yay! I love you! ❤️</h1>
              <p className="main-text" style={{color: '#ff4081', marginTop: '1rem'}}>
                Best Valentine's Day Ever!
              </p>
            </div>
          ) : (
            <>
              <div className="image-container">
                <img 
                  src={ASKING_IMG} 
                  alt="Bear asking question" 
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.onerror = null; // prevent loop
                    target.src = "https://placehold.co/400x400/ffb6c1/ffffff?text=Will+You+Be+My+Valentine%3F&font=oswald";
                  }}
                />
              </div>
              <h1>Will you be my Valentine?</h1>
              <p className="main-text">Can I be yours?</p>
              
              <div className="buttons-container">
                <button
                  className="btn-yes"
                  style={{ fontSize: yesButtonSize }}
                  onClick={handleYesClick}
                >
                  Yes
                </button>

                {noButtonSize > 0 && (
                  <motion.button
                    className="btn-no"
                    onClick={handleNoClick}
                    onMouseEnter={moveNoButton}
                    // Use initial position relative in flow, then fixed absolute on hover
                    animate={isHovered ? { left: noButtonPosition.x, top: noButtonPosition.y, position: 'fixed' } : {}}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }} // Snappy but smooth
                    style={{
                      // Start relative, switch to fixed in animation
                      position: isHovered ? 'fixed' : 'relative', 
                      zIndex: 100, // Very high z-index to stay on top
                      fontSize: noButtonSize,
                      padding: '0.8em 2em', 
                    }}
                  >
                    {getNoButtonText()}
                  </motion.button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
