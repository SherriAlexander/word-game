import React from 'react';

function Banner({status, children}) {

  const cssClasses = status ? `${status} banner` : "banner";

  return (
    <div className={cssClasses}>
      {children}
    </div>
  );
}

export default Banner;
