import React from 'react';

import { range } from '../../utils';

function Keyboard({incorrectLetters, misplacedLetters, correctLetters}) {
  
  const keyboardAlphabet = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "A", "S", "D", "F", "G", "H", "J", "K", "L", "Z", "X", "C", "V", "B", "N", "M"];

  const KeyCap = ({ letter }) => {
    
    let status = null;
    if (incorrectLetters.includes(letter)) {
      status = "incorrect";
    } else if (misplacedLetters.includes(letter)) {
      status = "misplaced";
    } else if (correctLetters.includes(letter)) {
      status = "correct";
    }

    const cssClasses = status ? `${status} game-keyboard__key` : "game-keyboard__key";
    
    return (
      <div className={cssClasses}>
        {letter}
      </div>
    );
  };

  const KeyRow = ({ from, to }) => (
    <div className="game-keyboard__row">
      {range(from, to).map((num) => {
        const letter = keyboardAlphabet[num];
        return (
          <KeyCap key={letter} letter={letter} />
        )
      })}
    </div>
  );

  return (
    <div className="game-keyboard">
      <KeyRow from={0} to={10} />
      <KeyRow from={10} to={19} />
      <KeyRow from={19} to={26} />
    </div>
  );
}

export default Keyboard;
