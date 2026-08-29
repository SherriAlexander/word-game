import React from 'react';

import Banner from '../Banner';
import ButtonReset from '../ButtonReset';

function BannerLose({answer, handleReset}) {
  return (
    <Banner status="sad">
      <p>
        Sorry, the correct answer is <strong>{answer}</strong>.
      </p>
      <ButtonReset handleReset={handleReset} />
    </Banner>
  );
}

export default BannerLose;
