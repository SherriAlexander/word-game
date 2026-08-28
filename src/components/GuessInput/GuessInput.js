import React from 'react';

function GuessInput({addGuess}) {
  const [guessedWord, setGuessedWord] = React.useState("");

  return (
    <form className="guess-input-wrapper" onSubmit={(event) => {
      event.preventDefault();
      addGuess(guessedWord);
      setGuessedWord("");
    }}>
      <label htmlFor="guess-input">Guess!</label>
      <input 
        id="guess-input" 
        type="text" 
        value={guessedWord} 
        onChange={(event) => setGuessedWord(event.target.value.toUpperCase())}
        maxLength="5"
        minLength="5"
      />
    </form>
  );
}

export default GuessInput;
