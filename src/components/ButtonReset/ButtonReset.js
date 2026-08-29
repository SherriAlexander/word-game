import React from 'react';

import Button from '../Button';

function ButtonReset({handleReset}) {

  return (
    <Button status="reset" handler={handleReset}>
      Reset 
    </Button>
  );
}

export default ButtonReset;
