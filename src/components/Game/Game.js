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
  const [answer, setAnswer] = React.useState(() => {return sample(WORDS)});
  const [guesses, setGuesses] = React.useState([]);
  const [gameStatus, setGameStatus] = React.useState("running"); // running | win | lose

  // After looking at the provided stretch goal solution, I can see how my solution is duplicating state.
  // These guessed letter groups can all be derived from the guesses state object, as part of Keyboard.
  // That is a better separation of concerns too, as only the keyboard should care about the guessed letter statuses.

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
  };

  const updateKeyboardLetters = (newGuessResults) => {
    // Group letters by status
    const thisGuessCorrectLetters = newGuessResults
      .filter(item => item.status === "correct")
      .map(item => item.letter);
    
    const thisGuessMisplacedLetters = newGuessResults
      .filter(item => item.status === "misplaced")
      .map(item => item.letter);
    
    const thisGuessIncorrectLetters = newGuessResults
      .filter(item => item.status === "incorrect")
      .map(item => item.letter);

    // Remove any repeat correct letters
    const nextCorrectLetters = [...new Set(thisGuessCorrectLetters)];
    
    // Add new incorrect letters to old, while removing any repeats
    const nextIncorrectLetters = [...new Set([...incorrectLetters, ...thisGuessIncorrectLetters])];

    // Add new misplaced letters to old
    // Then filter out any misplaced letters that moved to correct status
    const filteredMisplacedLetters = [...misplacedLetters, ...thisGuessMisplacedLetters]
      .filter(item => !nextCorrectLetters.includes(item));
    // Then remove any repeated misplaced letters
    const nextMisplacedLetters = [...new Set(filteredMisplacedLetters)];
    
    // Update guessed letter state
    setIncorrectLetters(nextIncorrectLetters);
    setMisplacedLetters(nextMisplacedLetters);
    setCorrectLetters(nextCorrectLetters);
  }
  
  const handleGuess = (newGuess) => {
    const nextGuesses = [...guesses, newGuess];
    setGuesses(nextGuesses);

    // Update keyboard with new guess results
    const newGuessResults = checkGuess(newGuess, answer);
    updateKeyboardLetters(newGuessResults);
    
    // Did this guess win or lose the game?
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
