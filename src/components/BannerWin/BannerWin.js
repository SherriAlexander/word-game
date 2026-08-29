import React from 'react';

import Banner from '../Banner';
import ButtonReset from '../ButtonReset';

function BannerWin({numOfGuesses, handleReset}) {
  
  return (
    <Banner status="happy">
      <p>
        <strong>Congratulations!</strong> Got it in <strong>{numOfGuesses === 1 ? "1 guess" : `${numOfGuesses} guesses`}</strong>.
      </p>
      <ButtonReset handleReset={handleReset} />
    </Banner>
  );
}

export default BannerWin;
