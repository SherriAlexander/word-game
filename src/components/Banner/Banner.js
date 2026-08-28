import React from 'react';

function Banner({gameEndResult, numOfGuesses, answer}) {
  
  const isWin = gameEndResult === "win";
  
  const cssClass = isWin ? "happy banner" : "sad banner";

  return (
    <div className={cssClass}>
      {isWin && (
        <p>
          <strong>Congratulations!</strong> Got it in <strong>{numOfGuesses} guesses</strong>.
        </p>
      )}
      {!isWin && (
        <p>
          Sorry, the correct answer is <strong>{answer}</strong>.
        </p>
      )}
    </div>
  );
}

export default Banner;
