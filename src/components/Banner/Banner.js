import React from 'react';

function Banner({gameEndResult}) {
  
  const cssClass = gameEndResult === "win" ? "happy banner" : "sad banner";
  
  return (
    <div className={cssClass}>
      <p>Banner!</p>
    </div>
  );
}

export default Banner;
