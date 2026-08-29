import React from 'react';

import { range } from '../../utils';

function Keyboard({incorrectLetters, misplacedLetters, correctLetters}) {
  
  const keyboardAlphabet = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "A", "S", "D", "F", "G", "H", "J", "K", "L", "Z", "X", "C", "V", "B", "N", "M"];

  const KeyCap = ({ letter }) => {
    
    let status = null;
    if (incorrectLetters.includes(letter)) {
      status = "incorrect";
    } else if (misplacedLetters.includes(letter)) {
      status = "misplaced";
    } else if (correctLetters.includes(letter)) {
      status = "correct";
    }

    const cssClasses = status ? `${status} game-keyboard__key` : "game-keyboard__key";
    
    return (
      <div key={letter} className={cssClasses}>
        {letter}
      </div>
    );
  };

  return (
    <div className="game-keyboard">

      <div className="game-keyboard__row">
        {range(10).map((num) => (
          <KeyCap letter={keyboardAlphabet[num]} />
        ))}
      </div>
      
      <div className="game-keyboard__row">
        {range(10,19).map((num) => (
          <KeyCap letter={keyboardAlphabet[num]} />
        ))}
      </div>
      
      <div className="game-keyboard__row">
        {range(19,26).map((num) => (
          <KeyCap letter={keyboardAlphabet[num]} />
        ))}
      </div>
    </div>
  );
}

export default Keyboard;
