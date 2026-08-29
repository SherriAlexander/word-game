import React from 'react';

function Button({status, handler, children}) {
  const cssClasses = status ? `${status} button` : "button";
  
  return (
    <button onClick={handler} className={cssClasses}>
      {children}
    </button>
  );
}

export default Button;
