import React from 'react';

import { range } from '../../utils';
import { checkGuess } from '../../game-helpers';

function Cell({letter, status}) {
  const cssClass = status ? `cell ${status}` : "cell";
  return (
    <span className={cssClass}>{letter}</span>
  )
}

function Guess({guessedWord, answer}) {
  
  const hasGuess = guessedWord.length > 0;
  const checkedGuess = hasGuess ? checkGuess(guessedWord, answer) : [];

  return (
    <p className="guess">
      {range(5).map((num) => {
        return (
          <Cell 
            key={num}
            letter={hasGuess ? checkedGuess[num].letter : undefined}
            status={hasGuess ? checkedGuess[num].status : undefined}
          />
        )
      })}
    </p>
  );
}

export default Guess;
