import React from 'react';

import Guess from '../Guess';
import { range } from '../../utils';
import { NUM_OF_GUESSES_ALLOWED } from '../../constants';

function GuessResults({guesses}) {
  console.log("guesses", guesses);
  console.log("guesses.length", guesses.length);
  return (
    <div className="guess-results">
      { range(NUM_OF_GUESSES_ALLOWED).map((num) => {
        const guessedWord = guesses[num] ?? "";
        return (
          <Guess key={num} guessedWord={guessedWord} />
        )
      })}
    </div>
  );
}

export default GuessResults;
