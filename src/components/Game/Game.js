import React from 'react';

import GuessInput from '../GuessInput';
import GuessResults from '../GuessResults';
import BannerWin from '../BannerWin';
import BannerLose from '../BannerLose';
import { sample } from '../../utils';
import { WORDS } from '../../data';
import { NUM_OF_GUESSES_ALLOWED } from '../../constants';


// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [guesses, setGuesses] = React.useState([]);
  const [gameStatus, setGameStatus] = React.useState("running"); // running | win | lose

  const handleGuess = (newGuess) => {
    const nextGuesses = [...guesses, newGuess];
    setGuesses(nextGuesses);

    if (newGuess === answer) {
      setGameStatus("win");
    } else if (nextGuesses.length >= NUM_OF_GUESSES_ALLOWED) {
      setGameStatus("lose");
    }
  };

  return (
    <div className="game-wrapper">
      <GuessResults guesses={guesses} answer={answer} />
      <GuessInput handleGuess={handleGuess} gameStatus={gameStatus} />
      {gameStatus === "win" && <BannerWin numOfGuesses={guesses.length} />}
      {gameStatus === "lose" && <BannerLose answer={answer} />}
    </div>
  );
}

export default Game;
