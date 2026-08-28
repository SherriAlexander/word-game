import React from 'react';

import GuessInput from '../GuessInput';
import GuessResults from '../GuessResults';
import Banner from '../Banner';
import { sample } from '../../utils';
import { WORDS } from '../../data';
import { checkGuess } from '../../game-helpers';
import { NUM_OF_GUESSES_ALLOWED } from '../../constants';


// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [guesses, setGuesses] = React.useState([]);
  const [gameOver, setGameOver] = React.useState(false);
  const [gameEndResult, setGameEndResult] = React.useState(undefined); // win | lose | undefined
  
  console.log("gameOver", gameOver);
  

  const checkGameStatus = (newGuess, answer, numOfGuesses) => {
    const letterMatches = (currentValue) => currentValue.status === "correct";

    if (checkGuess(newGuess, answer).every(letterMatches)) {
      setGameOver(true);
      setGameEndResult("win");
    } else if (numOfGuesses === NUM_OF_GUESSES_ALLOWED) {
      setGameOver(true);
      setGameEndResult("lose");
    }
  }

  const addGuess = (newGuess) => {
    const nextGuesses = [...guesses, newGuess];
    setGuesses(nextGuesses);
    checkGameStatus(newGuess, answer, nextGuesses.length);
  };

  return (
    <div className="game-wrapper">
      <GuessResults guesses={guesses} answer={answer} />
      {!gameOver && <GuessInput addGuess={addGuess} />}
      {gameOver && <Banner gameEndResult={gameEndResult} numOfGuesses={guesses.length} answer={answer} />}
    </div>
  );
}

export default Game;
