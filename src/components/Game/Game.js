import React from 'react';

import GuessInput from '../GuessInput';
import GuessResults from '../GuessResults';
import { sample } from '../../utils';
import { WORDS } from '../../data';


// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [guesses, setGuesses] = React.useState([]);

  const addGuess = (newGuess) => {
    const newGuessObj = {
      word: newGuess,
      id: crypto.getRandomUUID
    };
    const nextGuesses = [...guesses, newGuessObj];
    setGuesses(nextGuesses);
  };

  return (
    <div className="game-wrapper">
      <GuessResults guesses={guesses} />
      <GuessInput addGuess={addGuess} />
    </div>
  );
}

export default Game;
