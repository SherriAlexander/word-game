import React from 'react';

import { range } from '../../utils';
import { checkGuess } from '../../game-helpers';

function Guess({guessedWord, answer}) {
  
  const hasGuess = guessedWord.length > 0;
  const checkedGuess = hasGuess ? checkGuess(guessedWord, answer) : [];

  return (
    <p className="guess">
      {range(5).map((num) => {
        
        const letter = hasGuess ? checkedGuess[num].letter : "";

        const cssClass = hasGuess ? `cell ${checkedGuess[num].status}` : "cell";
        
        return (
          <span key={num} className={cssClass}>{letter}</span>
        )
      })}
    </p>
  );
}

export default Guess;
