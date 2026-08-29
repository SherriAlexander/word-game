import React from 'react';

function Keyboard({incorrectLetters, misplacedLetters, correctLetters}) {
  
  const keyboardAlphabet = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "A", "S", "D", "F", "G", "H", "J", "K", "L", "Z", "X", "C", "V", "B", "N", "M"];

  const KeyCap = ({ letter, children, status }) => {
    const cssClasses = status ? `${status} game-keyboard__key` : "game-keyboard__key";
    
    return (
      <div className={cssClasses}>
        {children}
      </div>
    );
  };

  return (
    <div className="game-keyboard">
      {keyboardAlphabet.map((letter) => {
        
        let status = null;
        if (incorrectLetters.includes(letter)) {
          status = "incorrect";
        } else if (misplacedLetters.includes(letter)) {
          status = "misplaced";
        } else if (correctLetters.includes(letter)) {
          status = "correct";
        }
        
        return (
        <KeyCap key={letter} status={status}>
          {letter}
        </KeyCap>
      )})}
    </div>
  );
}

export default Keyboard;
