import React from 'react';

import GuessInput from '../GuessInput';
import GuessResults from '../GuessResults';
import Keyboard from '../Keyboard';
import BannerWin from '../BannerWin';
import BannerLose from '../BannerLose';
import { sample } from '../../utils';
import { checkGuess } from '../../game-helpers';
import { WORDS } from '../../data';
import { NUM_OF_GUESSES_ALLOWED } from '../../constants';

function Game() {

  // Initialize state
  const [answer, setAnswer] = React.useState(() => {
    return sample(WORDS)
  });
  const [guesses, setGuesses] = React.useState([]);
  const [gameStatus, setGameStatus] = React.useState("running"); // running | win | lose

  // Keep track of guessed letters for keyboard
  const [incorrectLetters, setIncorrectLetters] = React.useState([]);
  const [misplacedLetters, setMisplacedLetters]  = React.useState([]);
  const [correctLetters, setCorrectLetters]  = React.useState([]);

  // To make debugging easier, we'll log the solution in the console.
  console.info({ answer });

  const handleReset = () => {
    setGuesses([]);
    setGameStatus("running");
    setAnswer(sample(WORDS));
    setIncorrectLetters([]);
    setMisplacedLetters([]);
    setCorrectLetters([]);
    console.log("Game reset!");
  };
  
  const handleGuess = (newGuess) => {
    const nextGuesses = [...guesses, newGuess];
    setGuesses(nextGuesses);

    // check current guess letters
    const newGuessResults = checkGuess(newGuess, answer);

    const nextCorrectLetters = newGuessResults
      .filter(item => item.status === "correct")
      .map(item => item.letter);
    
    const thisGuessMisplacedLetters = newGuessResults
      .filter(item => item.status === "misplaced")
      .map(item => item.letter)
      .filter(item => !misplacedLetters.includes(item));
    
    const thisGuessIncorrectLetters = newGuessResults
      .filter(item => item.status === "incorrect")
      .map(item => item.letter)
      .filter(item => !incorrectLetters.includes(item));
    
    
    const nextIncorrectLetters = [...incorrectLetters, ...thisGuessIncorrectLetters]
      .filter(item => !misplacedLetters.includes(item))
      .filter(item => !nextCorrectLetters.includes(item));

    const nextMisplacedLetters = [...misplacedLetters, ...thisGuessMisplacedLetters]
      .filter(item => !nextCorrectLetters.includes(item));
    

    setIncorrectLetters(nextIncorrectLetters);
    setMisplacedLetters(nextMisplacedLetters);
    setCorrectLetters(nextCorrectLetters);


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
      <Keyboard incorrectLetters={incorrectLetters} misplacedLetters={misplacedLetters} correctLetters={correctLetters} />
      {gameStatus === "win" && <BannerWin numOfGuesses={guesses.length} handleReset={handleReset} />}
      {gameStatus === "lose" && <BannerLose answer={answer} handleReset={handleReset} />}
    </div>
  );
}

export default Game;
