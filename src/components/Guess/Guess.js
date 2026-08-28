import React from 'react';

import { range } from '../../utils';

function Guess({guessedWord}) {
  return (
    <p className="guess">
      {range(5).map((num) => {
        const letter = guessedWord.length > 0 ? guessedWord[num] : "";
        return (
          <span key={num}  className="cell">{letter}</span>
        )
      })}
    </p>
  );
}

export default Guess;
