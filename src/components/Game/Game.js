import React from 'react';

import GuessInput from '../GuessInput';
import GuessResults from '../GuessResults';
import BannerWin from '../BannerWin';
import BannerLose from '../BannerLose';
import { sample } from '../../utils';
import { WORDS } from '../../data';
import { NUM_OF_GUESSES_ALLOWED } from '../../constants';

function Game() {

  // Initialize state
  const [answer, setAnswer] = React.useState(() => {
    return sample(WORDS)
  });
  const [guesses, setGuesses] = React.useState([]);
  const [gameStatus, setGameStatus] = React.useState("running"); // running | win | lose

  // To make debugging easier, we'll log the solution in the console.
  console.info({ answer });

  const handleReset = () => {
    setGuesses([]);
    setGameStatus("running");
    setAnswer(sample(WORDS));
    console.log("Game reset!");
  };
  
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
      {gameStatus === "win" && <BannerWin numOfGuesses={guesses.length} handleReset={handleReset} />}
      {gameStatus === "lose" && <BannerLose answer={answer} handleReset={handleReset} />}
    </div>
  );
}

export default Game;
