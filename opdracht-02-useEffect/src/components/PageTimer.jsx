import React, { useEffect, useState } from 'react';

const Pagetimer = () => {

const [currentSeconds, setcurrentSeconds] = useState(0)

    useEffect(() => {
  const secondsInterval = setInterval(()=>{
    setcurrentSeconds((currentSeconds)=> currentSeconds + 1)
  },1000)
  return () => clearInterval(secondsInterval);
}, []);

    useEffect(() => {
  document.title = `Je bent er al ${currentSeconds} seconden!`;
}, [currentSeconds]);

    return (<p>Je bent al {currentSeconds} seconden op deze pagina.</p>);
}
 
export default Pagetimer;