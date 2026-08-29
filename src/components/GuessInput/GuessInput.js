import React from 'react';

function GuessInput({handleGuess, gameStatus}) {
  const [guessedWord, setGuessedWord] = React.useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    handleGuess(guessedWord);
    setGuessedWord("");
  };

  return (
    <form className="guess-input-wrapper" onSubmit={handleSubmit}>
      <label htmlFor="guess-input">Guess!</label>
      <input 
        id="guess-input" 
        type="text" 
        value={guessedWord} 
        onChange={(event) => setGuessedWord(event.target.value.toUpperCase())}
        maxLength={5}
        minLength={5}
        pattern="[a-zA-Z]{5}"
        title="5 letter word"
        required
        disabled={gameStatus !== "running"}
      />
    </form>
  );
}

export default GuessInput;
