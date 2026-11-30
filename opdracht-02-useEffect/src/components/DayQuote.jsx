import React, { useEffect, useState } from 'react';

const quotes = [
  'Zondag: Rust is ook productiviteit.',
  'Maandag: Een nieuwe week, een nieuwe kans.',
  'Dinsdag: Kleine stappen leiden tot grote resultaten.',
  'Woensdag: Halverwege, blijf doorgaan!',
  'Donderdag: Je bent verder dan je denkt.',
  'Vrijdag: Het weekend is bijna in zicht!',
  'Zaterdag: Geniet van je vrije tijd.',
];

const DayQuote = () => {
  const [quote, setQuote] = useState('');

  useEffect(() => {
    const updateQuote = () => {
      const currentDay = new Date().getDay();
      setQuote(quotes[currentDay]);
    };

    updateQuote();
    const quoteInterval = setInterval(updateQuote, 1000);

    return () => clearInterval(quoteInterval);
  }, []);

  return <p>{quote}</p>;
};
 
export default DayQuote;