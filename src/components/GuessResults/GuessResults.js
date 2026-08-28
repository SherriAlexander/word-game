import React from 'react';

import Guess from '../Guess';
import { range } from '../../utils';
import { NUM_OF_GUESSES_ALLOWED } from '../../constants';

function GuessResults({guesses, answer}) {
  console.log("guesses", guesses);
  return (
    <div className="guess-results">
      { range(NUM_OF_GUESSES_ALLOWED).map((num) => {
        const guessedWord = guesses[num] ?? "";
        return (
          <Guess key={num} guessedWord={guessedWord} answer={answer} />
        )
      })}
    </div>
  );
}

export default GuessResults;
